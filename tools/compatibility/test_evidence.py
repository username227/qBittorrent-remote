"""Offline checks of the locked stable-release inventory and historical evidence."""
import copy
import hashlib
import json
import unittest
from pathlib import Path

from summarize_inventory import summarize, pins
from capture_baseline import decode_response_body, shape

ROOT = Path(__file__).resolve().parents[2] / "docs" / "compatibility"


class EvidenceTests(unittest.TestCase):
    def test_locked_action_history(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        history = json.loads((ROOT / "action-history.json").read_text(encoding="utf-8"))
        releases = lock["releases"]
        versions = [r["version"] for r in releases]
        self.assertEqual(versions, sorted(set(versions), key=lambda v: tuple(map(int, v.split(".")))))
        self.assertEqual((versions[0], versions[-1]), ("4.1.0", "5.3.1"))
        for row in releases:
            self.assertRegex(row["version"], r"^\d+\.\d+\.\d+(?:\.\d+)?$")
            self.assertEqual(row["tag"], "release-" + row["version"])
            self.assertRegex(row["commit"], r"^[0-9a-f]{40}$")
        self.assertEqual(len({r["commit"] for r in releases}), len(releases))
        pin_bytes = "".join(f"{tag} {sha}\n" for tag, sha in pins(releases)).encode("ascii")
        self.assertEqual(history["release_pins_sha256"], hashlib.sha256(pin_bytes).hexdigest())
        self.assertEqual(history["status"], "lexical-unreviewed")
        self.assertEqual([r["version"] for r in history["releases"]], versions)
        self.assertEqual(history["counts"]["releases"], len(releases))
        self.assertEqual(history["counts"]["adjacent_pairs"], len(releases) - 1)
        actions, all_actions = set(), set()
        changes = 0
        for i, row in enumerate(history["releases"]):
            added, removed = set(row["added"]), set(row["removed"])
            self.assertEqual(len(added), len(row["added"]))
            self.assertEqual(len(removed), len(row["removed"]))
            self.assertFalse(added & actions)
            self.assertTrue(removed <= actions)
            self.assertFalse(added & removed)
            actions = (actions - removed) | added
            all_actions.update(actions)
            self.assertEqual(len(actions), row["action_count"])
            if i:
                self.assertGreaterEqual(row["changed_tree_entries"], 0)
                changes += row["changed_tree_entries"]
            else:
                self.assertIsNone(row["changed_tree_entries"])
        self.assertEqual(len(all_actions), history["counts"]["distinct_actions"])
        self.assertEqual(changes, history["counts"]["changed_tree_entries"])
        self.assertEqual((history["releases"][0]["action_count"], len(actions)), (61, 132))

    def test_complete_release_action_matrix(self):
        from release_matrix import generate
        rows = generate()
        history = json.loads((ROOT / "action-history.json").read_text(encoding="utf-8"))
        self.assertEqual(len(rows), 68)
        self.assertEqual(len(rows[0]["actions"]), history["counts"]["distinct_actions"])
        for row, delta in zip(rows, history["releases"]):
            self.assertEqual(sum(a["source_presence"] for a in row["actions"].values()), delta["action_count"])
            self.assertEqual(set(row["actions"]), set(rows[0]["actions"]))
        by_version = {row["version"]: row["actions"] for row in rows}
        for action, before, at in (
            ("AppController::rotateAPIKey", "5.1.4", "5.2.0"),
            ("AppController::deleteAPIKey", "5.1.4", "5.2.0"),
            ("RSSController::markAsRead", "4.2.4", "4.2.5"),
            ("TorrentsController::start", "4.6.7", "5.0.0"),
        ):
            self.assertFalse(by_version[before][action]["source_presence"])
            self.assertTrue(by_version[at][action]["source_presence"])
        self.assertTrue(by_version["4.6.7"]["TorrentsController::resume"]["source_presence"])
        self.assertFalse(by_version["5.0.0"]["TorrentsController::resume"]["source_presence"])
        self.assertEqual(by_version["5.3.1"]["TorrentsController::downloadFile"]["client_scope"], "future-phase-5")
        self.assertEqual(by_version["5.3.1"]["AppController::shutdown"]["client_scope"], "excluded")
        self.assertEqual(by_version["5.3.1"]["AppController::rotateAPIKey"]["client_scope"], "client-route-identified")

    def test_route_equivalence_dispositions(self):
        def read(name):
            return json.loads((ROOT / name).read_text(encoding="utf-8"))
        lock = {r["version"]: r["commit"] for r in read("releases.lock.json")["releases"]}
        history = read("action-history.json")["releases"]
        scope = read("action-classification.json")["actions"]
        review = read("route-equivalence-review.json")
        self.assertEqual(review["release_count"], len(lock))
        self.assertEqual(len(review["entries"]), 18)
        actions = {r["action"]: r for r in review["entries"]}
        self.assertEqual(len(actions), 18)
        decisions = {"existing-workflow-alternative", "not-applicable-local-client-data", "client-gap-review"}
        self.assertEqual(set(actions), {a for a, k in scope.items() if k in decisions})
        self.assertNotIn("no-separate-route-equivalent-or-review", scope.values())
        self.assertEqual({a for a, r in actions.items() if r["decision"] == "client-gap-review"},
                         {"TorrentsController::pieceHashes", "TorrentsController::setTags"})
        self.assertEqual({a for a, r in actions.items() if r["decision"] == "not-applicable-local-client-data"},
                         {"ClientDataController::load", "ClientDataController::store"})
        first = {}
        for delta in history:
            for action in delta["added"]:
                first.setdefault(action, delta["version"])
        registration = (ROOT.parents[1] / "CMakeLists.txt").read_text(encoding="utf-8")
        for action, row in actions.items():
            self.assertEqual(row["decision"], scope[action])
            self.assertEqual(row["first_present"], first[action])
            for key in ("workflow", "rationale", "limitations", "verification"):
                self.assertTrue(row[key], (action, key))
            self.assertTrue(row["evidence"], action)
            for evidence in row["evidence"]:
                self.assertEqual(evidence["commit"], lock[evidence["version"]])
                self.assertTrue(evidence["path"] and evidence["lines"], action)
            if row["decision"] == "existing-workflow-alternative":
                self.assertTrue(row["regression_tests"], action)
            for name in row["regression_tests"]:
                self.assertIn(name, registration)
        # Every pinned serializer retains the selected rate-limit and path
        # fields in the lexical inventory. Presence does not imply validity.
        serializers = read("torrent-serializer-review.json")["releases"]
        fields = set()
        self.assertEqual([r["version"] for r in serializers], list(lock))
        for row in serializers:
            fields = (fields - set(row["removed"])) | set(row["added"])
            self.assertTrue({"dl_limit", "up_limit", "save_path"} <= fields, row["version"])

    def test_connection_controller_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "connection-controller-review.json").read_text(encoding="utf-8"))
        expected = [(r["version"], r["commit"]) for r in lock["releases"]]
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows], expected)
        self.assertEqual(len({r["sync_controller_blob"] for r in rows}), 26)
        self.assertEqual(len({r["auth_controller_blob"] for r in rows}), 9)
        self.assertEqual([r["version"] for r in rows if r["categories_wire_shape"] == "name-array"],
                         ["4.1.0", "4.1.1", "4.1.2"])
        self.assertEqual([r["version"] for r in rows if r["login_controller_contract"] == "APIStatus::Ok/Unauthorized"],
                         ["5.2.0", "5.2.1", "5.2.2", "5.2.3", "5.2.4", "5.3.0", "5.3.1"])
        for r in rows:
            self.assertRegex(r["sync_controller_blob"], r"^[0-9a-f]{40}$")
            self.assertRegex(r["auth_controller_blob"], r"^[0-9a-f]{40}$")
            self.assertIn(r["categories_wire_shape"], ("name-array", "definition-map"))
            self.assertIn(r["login_controller_contract"], ("Ok./Fails. text", "APIStatus::Ok/Unauthorized"))
            self.assertEqual(r["full_connection_contract"], "pending")

    def test_app_session_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "app-session-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(len({r["app_controller_blob"] for r in rows}), 33)
        self.assertEqual(len({r["web_application_blob"] for r in rows}), 28)
        for r in rows:
            v = tuple(map(int, r["version"].split(".")))
            self.assertEqual(r["build_info"], "absent" if v < (4, 2, 0) else
                             "object-without-platform" if v < (5, 0, 0) else "object-with-platform")
            self.assertEqual(r["process_info"], "absent" if v < (5, 2, 0) else "object-launch_time")
            self.assertEqual(r["protected_no_session_http"], 403)
            self.assertRegex(r["app_controller_blob"], r"^[0-9a-f]{40}$")
            self.assertRegex(r["web_application_blob"], r"^[0-9a-f]{40}$")
        self.assertEqual(rows[-1]["qt_version_source"], "runtime-helper")

    def test_main_sync_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "main-sync-review.json").read_text(encoding="utf-8"))
        controllers = json.loads((ROOT / "connection-controller-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual([r["sync_controller_blob"] for r in rows],
                         [r["sync_controller_blob"] for r in controllers["releases"]])
        self.assertEqual(len({r["sync_controller_blob"] for r in rows}), 26)
        for r in rows:
            v = tuple(map(int, r["version"].split(".")))
            for field, boundary in (("free_space_on_disk", (4, 1, 4)),
                                    ("tags", (4, 2, 0)),
                                    ("tracker_memberships", (4, 3, 0)),
                                    ("external_addresses", (5, 1, 0)),
                                    ("session_state", (5, 3, 0)),
                                    ("request_latency", (5, 3, 0)),
                                    ("queued_tracker_announces", (5, 3, 0))):
                self.assertEqual(r[field], v >= boundary, (r["version"], field))
            self.assertEqual(r["use_subcategories"], (4, 6, 0) <= v < (5, 2, 0))
            self.assertEqual(r["delta_engine"], "event-buffer" if v >= (4, 6, 0) else "snapshot-diff")
            self.assertEqual(r["response_id_cycle"], [1, 1000000])
            self.assertEqual(r["tracker_delta"], "replace-membership-per-url" if r["tracker_memberships"] else "absent")

    def test_peer_sync_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "peer-sync-review.json").read_text(encoding="utf-8"))
        controllers = json.loads((ROOT / "connection-controller-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual([r["sync_controller_blob"] for r in rows],
                         [r["sync_controller_blob"] for r in controllers["releases"]])
        self.assertEqual(len({r["sync_controller_blob"] for r in rows}), 26)
        for r in rows:
            v = tuple(map(int, r["version"].split(".")))
            self.assertEqual(r["peer_id_client"], v >= (4, 5, 0))
            self.assertEqual(r["host_name"], v >= (5, 2, 0))
            self.assertEqual(r["i2p_dest"], v >= (5, 2, 0))
            self.assertEqual(r["contribution"], v >= (5, 3, 0))
            self.assertEqual(r["country_disabled"], "explicit-empty-values" if v >= (5, 2, 0) else "omitted")
            self.assertTrue(r["show_flags"])

    def test_torrent_serializer_inventory_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-serializer-review.json").read_text(encoding="utf-8"))
        rows, revisions = review["releases"], review["revisions"]
        self.assertEqual(review["status"], "lexical-source-inventory")
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(len(revisions), 19)
        self.assertEqual(len({(r["cpp_blob"], r["header_blob"]) for r in revisions}), len(revisions))
        previous, union, visited, first_seen = set(), set(), set(), {}
        for row in rows:
            i = row["revision"]
            self.assertTrue(0 <= i < len(revisions))
            rev = revisions[i]
            if i not in visited:
                self.assertEqual(rev["first_release"], row["version"])
            visited.add(i)
            for name in ("cpp_blob", "header_blob"):
                self.assertRegex(rev[name], r"^[0-9a-f]{40}$")
            fields = rev["fields"]
            keys = {f["key"] for f in fields}
            self.assertEqual(len(keys), len(fields))
            for field in fields:
                self.assertTrue(field["assignments"])
                self.assertTrue(all("KEY_TORRENT_" in a for a in field["assignments"]))
            self.assertEqual(row["added"], sorted(keys - previous))
            self.assertEqual(row["removed"], sorted(previous - keys))
            for key in keys:
                first_seen.setdefault(key, row["version"])
            previous = keys
            union.update(keys)
        self.assertEqual(visited, set(range(len(revisions))))
        self.assertEqual(review["counts"], {"releases": len(rows),
                         "adjacent_pairs": len(rows) - 1, "revisions": len(revisions),
                         "distinct_fields": len(union)})
        self.assertEqual((len(revisions[0]["fields"]), len(revisions[-1]["fields"])), (42, 67))
        for key, boundary in (("availability", "4.2.0"), ("trackers_count", "4.3.0"),
                              ("content_path", "4.3.1"), ("seeding_time", "4.3.4"),
                              ("infohash_v1", "4.4.0"), ("infohash_v2", "4.4.0"),
                              ("download_path", "4.4.0"), ("inactive_seeding_time_limit", "4.6.0"),
                              ("private", "5.0.0"), ("reannounce", "5.0.0"),
                              ("creation_date", "5.2.0"), ("share_limit_action", "5.2.0"),
                              ("share_limits_mode", "5.3.0")):
            self.assertEqual(first_seen[key], boundary, key)

    def test_torrent_metric_backend_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        report = json.loads((ROOT / "torrent-metric-backend-review.json").read_text(encoding="utf-8"))
        rows, methods = report["releases"], report["methods"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(len({r["blob"] for r in rows}), 44)
        self.assertEqual(report["counts"]["methods"], len(methods))
        self.assertEqual(report["counts"]["method_variants"], sum(map(len, methods.values())))
        visited = {name: set() for name in methods}
        for row in rows:
            self.assertRegex(row["blob"], r"^[0-9a-f]{40}$")
            self.assertEqual(set(row["methods"]), set(methods))
            for name, i in row["methods"].items():
                if i is None:
                    continue
                self.assertTrue(0 <= i < len(methods[name]))
                if i not in visited[name]:
                    self.assertEqual(methods[name][i]["first_release"], row["version"])
                visited[name].add(i)
        for name, variants in methods.items():
            self.assertEqual(visited[name], set(range(len(variants))))
        for name in ("wantedSize", "totalSize", "completedSize", "totalDownload",
                     "totalUpload", "totalPayloadDownload", "totalPayloadUpload"):
            self.assertEqual(len(methods[name]), 1, name)
        self.assertEqual(methods["progress"][1]["first_release"], "4.1.1")
        self.assertEqual(methods["totalSeedsCount"][1]["first_release"], "4.5.0")
        self.assertEqual(methods["activeTime"][1]["first_release"], "4.2.0")

    def test_magnet_parser_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "magnet-parser-review.json").read_text(encoding="utf-8"))
        rows, variants = review["releases"], review["variants"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(review["counts"], {"releases": 68, "wrapper_blobs": 18})
        self.assertEqual(len(variants), 18)
        self.assertEqual(len({r["blob"] for r in rows}), 18)
        self.assertEqual([v for group in variants for v in group["releases"]],
                         [r["version"] for r in rows])
        for r in rows:
            v = variants[r["variant"]]
            self.assertIn(r["version"], v["releases"])
            self.assertEqual((r["path"], r["blob"]), (v["path"], v["blob"]))
            self.assertRegex(r["blob"], r"^[0-9a-f]{40}$")
            version = tuple(map(int, r["version"].split(".")))
            self.assertEqual(v["bc_link_conversion"], version < (4, 2, 0))
            self.assertTrue(v["bare_v1"])
            self.assertEqual(v["bare_v2_conversion"], version >= (4, 4, 0))
            self.assertEqual(v["hash_storage"], "v1-only" if version < (4, 3, 4)
                             else "libtorrent-build-dependent")
            self.assertEqual(v["path"], "src/base/bittorrent/" +
                             ("magneturi.cpp" if version < (5, 0, 0) else "torrentdescriptor.cpp"))
            self.assertEqual(v["tracker_tiers"], "not-explicitly-preserved" if version < (4, 5, 0)
                             else "unchecked-index" if (5, 0, 0) <= version < (5, 2, 3)
                             else "guarded-last-tier")
            self.assertEqual(v["tracker_filter"], "scheme-host-with-rtc-build-option"
                             if version >= (5, 3, 0) else "not-in-parser-wrapper")
        for v in variants:
            first = next(r for r in rows if r["version"] == v["first_release"])
            self.assertEqual(first["commit"], v["first_commit"])
        self.assertEqual(len(review["libtorrent_evidence"]), 3)
        for item in review["libtorrent_evidence"]:
            self.assertRegex(item["blob"], r"^[0-9a-f]{40}$")
        self.assertEqual(review["status"], "source-reviewed-partial")

    def test_torrent_identity_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-identity-review.json").read_text(encoding="utf-8"))
        rows, variants = review["releases"], review["variants"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(len(variants), 11)
        self.assertEqual(len({v["blob"] for v in variants}), 11)
        for row in rows:
            i = row["header_revision"]
            self.assertTrue(0 <= i < len(variants))
            self.assertRegex(variants[i]["blob"], r"^[0-9a-f]{40}$")
        self.assertEqual([r["version"] for r in rows if r["identity"] == "legacy-v1-id"][-1], "4.3.3")
        self.assertEqual([r["version"] for r in rows if r["identity"] == "build-dependent-id"],
                         ["4.3.4", "4.3.4.1", "4.3.5", "4.3.6", "4.3.7", "4.3.8", "4.3.9"])
        self.assertEqual([r["version"] for r in rows if r["identity"] == "explicit-protocol-fields"][0], "4.4.0")

    def test_metadata_share_getter_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-metadata-share-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(len({r["backend_blob"] for r in rows}), 44)
        self.assertEqual(len({r["properties_blob"] for r in rows}), 31)
        properties, methods = review["properties_variants"], review["methods"]
        self.assertEqual(len(properties), 7)
        seen = set()
        for row in rows:
            for key in ("backend_blob", "properties_blob"):
                self.assertRegex(row[key], r"^[0-9a-f]{40}$")
            i = row["properties_revision"]
            self.assertTrue(0 <= i < len(properties))
            if i not in seen:
                self.assertEqual(properties[i]["first_release"], row["version"])
            seen.add(i)
            self.assertEqual(set(row["methods"]), set(methods))
            for name, index in row["methods"].items():
                if index is not None:
                    self.assertTrue(0 <= index < len(methods[name]))
        self.assertEqual(seen, set(range(len(properties))))
        self.assertEqual(methods["hasMetadata"][1]["first_release"], "4.3.2")
        self.assertEqual(methods["effectiveRatioLimit"][0]["first_release"], "5.2.0")
        self.assertEqual(methods["effectiveShareLimits"][0]["first_release"], "5.3.0")
        self.assertEqual(properties[4]["first_release"], "4.5.1")
        self.assertEqual(properties[5]["first_release"], "5.0.0")

    def test_torrent_add_parameter_review_covers_release_lock(self):
        prior = json.loads((ROOT / "torrent-share-write-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-add-parameter-review.json").read_text(encoding="utf-8"))
        rows, variants = review["releases"], review["variants"]
        self.assertEqual([(r["version"], r["commit"], r["controller_blob"]) for r in rows],
                         [(r["version"], r["commit"], r["controller_blob"]) for r in prior["releases"]])
        self.assertEqual(review["counts"], {"releases": 68, "controller_blobs": 31, "parameter_sets": 11})
        self.assertEqual(len(variants), 11)
        self.assertEqual([v for g in variants for v in g["releases"]], [r["version"] for r in rows])
        keys = set()
        for g in variants:
            keys.difference_update(g["removed"])
            keys.update(g["added"])
            self.assertEqual(set(g["keys"]), keys)
        for r in rows:
            g = variants[r["variant"]]
            self.assertIn(r["version"], g["releases"])
            self.assertIn(r["controller_blob"], g["controller_blobs"])
            v = tuple(map(int, r["version"].split(".")))
            keys = set(g["keys"])
            self.assertEqual("paused" in keys, v < (5, 0, 0))
            self.assertEqual("stopped" in keys, v >= (5, 0, 0))
            self.assertEqual("skip_checking" in keys, v < (5, 3, 0))
            self.assertEqual("seedMode" in keys, v >= (5, 3, 0))
            self.assertEqual("root_folder" in keys, v < (4, 3, 2))
            self.assertEqual("contentLayout" in keys, v >= (4, 3, 2))
            for key, first in [("autoTMM", (4, 1, 5)), ("tags", (4, 3, 2)),
                               ("downloadPath", (4, 4, 0)), ("stopCondition", (4, 5, 0)),
                               ("addToTopOfQueue", (4, 6, 0))]:
                self.assertEqual(key in keys, v >= first)

    def test_torrent_add_defaults_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        app = json.loads((ROOT / "app-session-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-add-defaults-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(rows, [{k: r[k] for k in ("version", "commit", "app_controller_blob")}
                                for r in app["releases"]])
        self.assertEqual(review["counts"], {"releases": 68, "app_controller_blobs": 33, "fields": 11})
        blobs = {r["blob"]: r for r in review["blobs"]}
        self.assertEqual(len(blobs), 33)
        self.assertEqual(set(blobs), {r["app_controller_blob"] for r in rows})
        for r in review["blobs"]:
            self.assertIn((r["representative_version"], r["commit"], r["blob"]),
                          [(x["version"], x["commit"], x["app_controller_blob"]) for x in rows])
            self.assertEqual(set(r["field_lines"]), set(review["fields"]))
            self.assertTrue(all(n is None or isinstance(n, int) and n > 0
                                for n in r["field_lines"].values()))
        for r in rows:
            v = tuple(map(int, r["version"].split(".")))
            present = {k for k, line in blobs[r["app_controller_blob"]]["field_lines"].items()
                       if line is not None}
            expected = {"save_path", "temp_path", "temp_path_enabled"}
            if v >= (4, 1, 5):
                expected.add("auto_tmm_enabled")
                expected.add("start_paused_enabled" if v < (5, 0, 0) else "add_stopped_enabled")
                expected.add("create_subfolder_enabled" if v < (4, 3, 2) else "torrent_content_layout")
            if v >= (4, 5, 0):
                expected.add("torrent_stop_condition")
            if v >= (4, 6, 0):
                expected.update({"add_to_top_of_queue", "merge_trackers"})
            self.assertEqual(present, expected, r["version"])

    def test_torrent_add_path_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        session = json.loads((ROOT / "share-limit-session-review.json").read_text(encoding="utf-8"))
        backend = json.loads((ROOT / "torrent-metadata-share-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-add-path-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(review["counts"], {"releases": 68, "source_blobs": 48,
                                            "legacy_constructor_blobs": 13, "session_blobs": 35})
        sources = {r["blob"]: r for r in review["sources"]}
        self.assertEqual(len(sources), 48)
        self.assertEqual(set(sources), {r["source_blob"] for r in rows})
        for row, ses, back in zip(rows, session["releases"], backend["releases"]):
            v = tuple(map(int, row["version"].split(".")))
            self.assertEqual(row["version"], ses["version"])
            self.assertEqual(row["version"], back["version"])
            src = sources[row["source_blob"]]
            if v < (4, 3, 0):
                expected_blob, expected_path, group = back["backend_blob"], back["backend_path"], "legacy-constructor"
            else:
                expected_blob, expected_path = ses["blob"], ses["path"]
                group = ("legacy-session" if v < (4, 3, 6) else
                         "relative-savepath" if v < (4, 4, 0) else
                         "global-manual-paths" if v < (4, 5, 0) else
                         "category-manual-paths" if v < (4, 6, 0) else "suggested-paths")
            self.assertEqual((row["source_blob"], src["path"], src["group"]),
                             (expected_blob, expected_path, group))
            self.assertGreater(src["auto_tmm_line"], 0)
            self.assertEqual(src["download_path_line"] is not None, v >= (4, 4, 0))
            if src["download_path_line"] is not None:
                self.assertGreater(src["download_path_line"], src["auto_tmm_line"])
        for src in sources.values():
            self.assertIn((src["representative_version"], src["commit"], src["blob"]),
                          [(r["version"], r["commit"], r["source_blob"]) for r in rows])

    def test_torrent_add_category_path_review_covers_applicable_releases(self):
        session = json.loads((ROOT / "share-limit-session-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-add-category-path-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        expected = [r for r in session["releases"] if tuple(map(int, r["version"].split("."))) >= (4, 5, 0)]
        self.assertEqual(rows, [{"version": r["version"], "commit": r["commit"], "session_blob": r["blob"]}
                                for r in expected])
        self.assertEqual(review["counts"], {"releases": 32, "session_blobs": 21, "helper_body_groups": 5})
        sources = {r["blob"]: r for r in review["sources"]}
        self.assertEqual(len(sources), 21)
        self.assertEqual(set(sources), {r["session_blob"] for r in rows})
        self.assertEqual({r["group"] for r in sources.values()}, {0, 1, 2, 3, 4})
        for row in rows:
            v = tuple(map(int, row["version"].split(".")))
            group = (0 if v < (4, 6, 0) else 1 if v < (5, 0, 0) else
                     2 if v < (5, 2, 0) else 3 if v < (5, 3, 0) else 4)
            src = sources[row["session_blob"]]
            self.assertEqual(src["group"], group)
            self.assertEqual(src["path"], "src/base/bittorrent/sessionimpl.cpp")
            self.assertEqual(len(src["method_lines"]), (2, 4, 7, 7, 7)[group])
            self.assertEqual(src["method_lines"], sorted(set(src["method_lines"])))
            self.assertTrue(all(line > 0 for line in src["method_lines"]))
        for src in sources.values():
            self.assertIn((src["representative_version"], src["commit"], src["blob"]),
                          [(r["version"], r["commit"], r["session_blob"]) for r in rows])

    def test_historical_category_path_helpers_complete_release_inventory(self):
        session = json.loads((ROOT / "share-limit-session-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-add-category-path-review.json").read_text(encoding="utf-8"))
        historical = review["historical_helpers"]
        expected = [r for r in session["releases"] if tuple(map(int, r["version"].split("."))) < (4, 5, 0)]
        rows = historical["releases"]
        self.assertEqual(rows, [{"version": r["version"], "commit": r["commit"], "session_blob": r["blob"]}
                                for r in expected])
        self.assertEqual(historical["counts"], {"releases": 36, "session_blobs": 29, "helper_body_groups": 3})
        self.assertEqual(review["total_coverage"], {"releases": 68, "session_blobs": 50, "helper_body_groups": 8})
        sources = {r["blob"]: r for r in historical["sources"]}
        self.assertEqual(len(sources), 29)
        self.assertEqual(set(sources), {r["session_blob"] for r in rows})
        self.assertEqual({r["group"] for r in sources.values()}, {0, 1, 2})
        for row in rows:
            v = tuple(map(int, row["version"].split(".")))
            group = 0 if v < (4, 2, 0) else 1 if v < (4, 4, 0) else 2
            src = sources[row["session_blob"]]
            self.assertEqual(src["group"], group)
            self.assertEqual(src["path"], "src/base/bittorrent/session.cpp")
            self.assertEqual(len(src["method_lines"]), (3, 3, 4)[group])
            self.assertEqual(src["method_lines"], sorted(set(src["method_lines"])))
            self.assertTrue(all(line > 0 for line in src["method_lines"]))
        for src in sources.values():
            self.assertIn((src["representative_version"], src["commit"], src["blob"]),
                          [(r["version"], r["commit"], r["session_blob"]) for r in rows])
        self.assertEqual(len(set(sources) | {r["blob"] for r in review["sources"]}), 50)
        self.assertEqual(rows + review["releases"],
                         [{"version": r["version"], "commit": r["commit"], "session_blob": r["blob"]}
                          for r in session["releases"]])

    def test_torrent_add_response_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        prior = json.loads((ROOT / "torrent-share-write-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-add-response-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual([r["controller_blob"] for r in rows],
                         [r["controller_blob"] for r in prior["releases"]])
        self.assertEqual(review["counts"], {"releases": 68, "controller_blobs": 31,
                                            "response_contracts": 2})
        self.assertEqual(len({r["controller_blob"] for r in rows}), 31)
        for r in rows:
            version = tuple(map(int, r["version"].split(".")))
            self.assertEqual(r["contract"], "legacy" if version < (5, 2, 0) else "structured")
        self.assertEqual(review["status"], "source-reviewed-partial")

    def test_metadata_attachment_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        backend = json.loads((ROOT / "torrent-metadata-share-review.json").read_text(encoding="utf-8"))
        session = json.loads((ROOT / "share-limit-session-review.json").read_text(encoding="utf-8"))
        serializer = json.loads((ROOT / "torrent-serializer-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "metadata-attachment-review.json").read_text(encoding="utf-8"))
        rows, groups = review["releases"], review["groups"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual([(r["backend_path"], r["backend_blob"]) for r in rows],
                         [(r["backend_path"], r["backend_blob"]) for r in backend["releases"]])
        self.assertEqual([(r["session_path"], r["session_blob"]) for r in rows],
                         [(r["path"], r["blob"]) for r in session["releases"]])
        self.assertEqual(review["counts"], {"releases": 68, "backend_blobs": 44,
                                            "attachment_groups": 7, "alternate_id_session_blobs": 21})
        self.assertEqual(len({r["backend_blob"] for r in rows}), 44)
        self.assertEqual([v for g in groups for v in g["releases"]],
                         [r["version"] for r in rows])
        first_field = next(r["version"] for r in serializer["releases"]
                           if "has_metadata" in r["added"])
        self.assertEqual(first_field, "5.0.0")
        for r in rows:
            g = groups[r["group"]]
            self.assertIn(r["version"], g["releases"])
            self.assertIn(r["backend_blob"], g["backend_blobs"])
            version = tuple(map(int, r["version"].split(".")))
            self.assertEqual(g["attachment"], "absent" if version < (4, 5, 0)
                             else "synchronous-bool" if version < (4, 6, 0)
                             else "asynchronous-void")
            self.assertEqual(r["has_metadata_field"], version >= (5, 0, 0))
        alt = [r for r in rows if tuple(map(int, r["version"].split("."))) >= (4, 5, 0)]
        self.assertEqual(len({r["session_blob"] for r in alt}), 21)
        self.assertEqual([v for g in review["alternate_id_groups"] for v in g["releases"]],
                         [r["version"] for r in alt])
        self.assertEqual(review["status"], "source-reviewed-partial")

    def test_session_duplicate_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        prior = json.loads((ROOT / "share-limit-session-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "session-duplicate-review.json").read_text(encoding="utf-8"))
        rows, groups = review["releases"], review["groups"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual([(r["path"], r["blob"]) for r in rows],
                         [(r["path"], r["blob"]) for r in prior["releases"]])
        self.assertEqual(review["counts"], {"releases": 68, "session_blobs": 50,
                                             "semantic_groups": 11})
        self.assertEqual(len({r["blob"] for r in rows}), 50)
        self.assertEqual(len(groups), 11)
        self.assertEqual([v for g in groups for v in g["releases"]],
                         [r["version"] for r in rows])
        for r in rows:
            g = groups[r["group"]]
            self.assertIn(r["version"], g["releases"])
            self.assertIn(r["blob"], g["session_blobs"])
            version = tuple(map(int, r["version"].split(".")))
            self.assertEqual(g["lookup"], "v1-map" if version < (4, 3, 4)
                             else "canonical-id-map" if version < (4, 5, 0)
                             else "best-id-then-alternate")
            self.assertEqual(g["merge"], "automatic-public" if version < (4, 5, 0)
                             else "no-session-merge" if version < (4, 6, 0)
                             else "preference-public")
            self.assertEqual(g["metadata_attempt"], version >= (4, 5, 0))
            self.assertEqual(g["result"], "success-on-merge" if version < (4, 5, 0)
                             else "false-on-duplicate")
            self.assertEqual(g["notification"], "none" if version < (4, 6, 0)
                             else "log" if version < (5, 1, 1)
                             else "addTorrentFailed" if version < (5, 3, 0)
                             else "duplicateTorrentDetected")
        for g in groups:
            self.assertEqual(g["first_release"], g["releases"][0])
            subset = [r for r in rows if r["version"] in g["releases"]]
            self.assertEqual(g["first_commit"], subset[0]["commit"])
            self.assertEqual(set(g["session_blobs"]), {r["blob"] for r in subset})
        self.assertEqual([x["release"] for x in review["native_dialog_boundary_evidence"]],
                         ["4.4.5", "4.5.0", "4.6.0"])
        self.assertEqual(review["status"], "source-reviewed-partial")

    def test_share_limit_session_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "share-limit-session-review.json").read_text(encoding="utf-8"))
        categories = json.loads((ROOT / "category-share-edit-review.json").read_text(encoding="utf-8"))
        rows, groups = review["releases"], review["groups"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(len(rows), 68)
        self.assertEqual(len({r["blob"] for r in rows}), 50)
        self.assertEqual(len(groups), 8)
        self.assertEqual([g["first"] for g in groups],
                         ["4.1.0", "4.2.0", "4.5.0", "4.6.0", "5.0.0",
                          "5.1.1", "5.2.0", "5.3.0"])
        for index, row in enumerate(rows):
            self.assertRegex(row["blob"], r"^[0-9a-f]{40}$")
            self.assertEqual(row["path"], "src/base/bittorrent/" +
                             ("session.cpp" if index < 36 else "sessionimpl.cpp"))
            group = next(i for i, g in enumerate(groups) if index < g["end"])
            self.assertEqual(row["semantic_group"], group)
        setters = review["global_setter_timer_groups"]
        self.assertEqual([g["first_release"] for g in setters],
                         ["4.1.0", "4.2.0", "4.5.0", "4.6.0", "5.0.0",
                          "5.1.1", "5.2.0", "5.3.0"])
        self.assertEqual({b for g in setters for b in g["session_blobs"]},
                         {r["blob"] for r in rows})
        for row in rows:
            group = setters[row["global_setter_timer_group"]]
            self.assertIn(row["blob"], group["session_blobs"])
            self.assertEqual(group["interval_ms"], 10000)
            self.assertEqual(group["completion_processing"],
                             tuple(map(int, row["version"].split("."))) >= (5, 0, 0))
        self.assertEqual([e["actions"] for e in review["global_action_boundary_evidence"]],
                         [[0, 1], [0, 1], [0, 1, 3, 2]])
        for row, category in zip(rows[-7:], categories["releases"]):
            self.assertEqual(row["version"], category["version"])
            self.assertEqual(row["blob"], category["session_blob"])

    def test_torrent_share_setter_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-share-setter-review.json").read_text(encoding="utf-8"))
        previous = json.loads((ROOT / "torrent-metadata-share-review.json").read_text(encoding="utf-8"))
        rows, variants = review["releases"], review["variants"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(len(rows), 68)
        blobs = [blob for variant in variants for blob in variant["blobs"]]
        self.assertEqual(len(blobs), 44)
        self.assertEqual(len(set(blobs)), 44)
        for row, prior in zip(rows, previous["releases"]):
            self.assertEqual(row["backend_blob"], prior["backend_blob"])
            self.assertEqual(row["backend_path"], prior["backend_path"])
            self.assertIn(row["backend_blob"], variants[row["variant"]]["blobs"])
            self.assertRegex(row["constant_blob"], r"^[0-9a-f]{40}$")
            version = tuple(map(int, row["version"].split(".")))
            legacy = version < (5, 1, 1)
            self.assertEqual(row["ratio_max"], 9999 if legacy else None)
            self.assertEqual(row["seeding_minutes_max"], 525600 if legacy else None)
            self.assertEqual(row["inactive_minutes_max"],
                             525600 if (4, 6, 0) <= version < (5, 1, 1) else None)

    def test_torrent_share_write_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-share-write-review.json").read_text(encoding="utf-8"))
        previous = json.loads((ROOT / "torrent-metadata-share-review.json").read_text(encoding="utf-8"))
        serializer = json.loads((ROOT / "torrent-serializer-review.json").read_text(encoding="utf-8"))
        rows, variants = review["releases"], review["variants"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(len(rows), 68)
        blobs = [blob for variant in variants for blob in variant["blobs"]]
        self.assertEqual(len(blobs), 31)
        self.assertEqual(len(set(blobs)), 31)
        self.assertEqual(len(variants), 8)
        self.assertEqual(len({tuple(v["required_params"]) for v in variants}), 4)
        for row, prior, serialized in zip(rows, previous["releases"], serializer["releases"]):
            self.assertEqual(row["controller_blob"], prior["properties_blob"])
            self.assertEqual(row["serializer_revision"], serialized["revision"])
            self.assertIn(row["controller_blob"], variants[row["variant"]]["blobs"])
        boundaries = {v["first_release"]: v["configured_fields"] for v in variants}
        self.assertEqual(boundaries["4.1.0"], ["ratio_limit", "seeding_time_limit"])
        self.assertEqual(boundaries["4.6.0"][-1], "inactive_seeding_time_limit")
        self.assertEqual(boundaries["5.2.0"][-1], "share_limit_action")
        self.assertEqual(boundaries["5.3.0"][-1], "share_limits_mode")

    def test_category_share_edit_review_covers_modern_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "category-share-edit-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        expected = [r for r in lock["releases"] if r["version"].startswith(("5.2.", "5.3."))]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in expected])
        self.assertEqual(len(rows), 7)
        for row in rows:
            for key in ("controller_blob", "session_blob", "category_options_blob"):
                self.assertRegex(row[key], r"^[0-9a-f]{40}$")
            self.assertEqual(row["semantics"], "replace-with-default-share-limits"
                             if row["version"].startswith("5.2.") else "patch-existing-options")
        self.assertEqual(len({r["category_options_blob"] for r in rows[:5]}), 1)
        self.assertEqual(len({r["category_options_blob"] for r in rows[5:]}), 1)
        self.assertNotEqual(rows[0]["category_options_blob"], rows[-1]["category_options_blob"])
        self.assertEqual(review["status"], "source-reviewed-partial")

    def test_add_numeric_contract_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        prior = json.loads((ROOT / "torrent-add-parameter-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-add-numeric-review.json").read_text(encoding="utf-8"))
        rows, variants = review["releases"], review["variants"]
        self.assertEqual(review["status"], "source-reviewed-partial")
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(len(rows), 68)
        self.assertEqual([r["controller_blob"] for r in rows],
                         [r["controller_blob"] for r in prior["releases"]])
        blobs = [b for v in variants for b in v["blobs"]]
        self.assertEqual(len(blobs), 31)
        self.assertEqual(len(set(blobs)), 31)
        self.assertEqual([v["first_release"] for v in variants],
                         ["4.1.0", "4.3.4", "4.6.0", "5.0.0", "5.2.0", "5.3.0"])
        self.assertEqual(review["counts"], {"releases": 68, "controller_blobs": 31, "profiles": 6})
        self.assertEqual(set(blobs), {r["controller_blob"] for r in rows})
        citations = {r["blob"]: r["lines"] for r in review["source_lines"]}
        self.assertEqual(len(review["source_lines"]), 31)
        self.assertEqual(set(citations), set(blobs))
        for row in rows:
            version = tuple(map(int, row["version"].split(".")))
            variant = variants[row["variant"]]
            self.assertIn(row["controller_blob"], variant["blobs"])
            self.assertEqual(variant["ratio_default"] is not None, version >= (4, 3, 4))
            self.assertEqual(variant["inactive_time_default"] is not None, version >= (4, 6, 0))
            self.assertEqual(variant["share_limit_action_default"] is not None, version >= (5, 0, 0))
            self.assertEqual(variant["share_limits_mode_default"] is not None, version >= (5, 3, 0))
            lines = citations[row["controller_blob"]]
            self.assertEqual(lines, sorted(set(lines)))
            self.assertTrue(all(isinstance(n, int) and n > 0 for n in lines))

    def test_add_numeric_backend_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        paths = json.loads((ROOT / "torrent-add-category-path-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-add-numeric-backend-review.json").read_text(encoding="utf-8"))
        prior = paths["historical_helpers"]["releases"] + paths["releases"]
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual([r["session_blob"] for r in rows], [r["session_blob"] for r in prior])
        self.assertEqual(review["counts"], {"releases": 68, "session_blobs": 50, "forwarding_profiles": 7})
        blobs = [b for v in review["variants"] for b in v["blobs"]]
        self.assertEqual(len(blobs), 50)
        self.assertEqual(len(set(blobs)), 50)
        self.assertEqual(set(blobs), {r["session_blob"] for r in rows})
        sources = {r["blob"]: r for r in review["sources"]}
        self.assertEqual(len(review["sources"]), 50)
        self.assertEqual(set(sources), set(blobs))
        for row in rows:
            version = tuple(map(int, row["version"].split(".")))
            variant = review["variants"][row["variant"]]
            self.assertIn(row["session_blob"], variant["blobs"])
            self.assertEqual(row["variant"] >= 4, version >= (4, 6, 3))
            self.assertEqual(row["variant"] >= 5, version >= (5, 0, 0))
            self.assertEqual(row["variant"] == 6, version >= (5, 3, 0))
            lines = sources[row["session_blob"]]["lines"]
            self.assertEqual(lines, sorted(set(lines)))
            self.assertTrue(all(isinstance(n, int) and n > 0 for n in lines))
        for sample in review["constant_samples"]:
            self.assertEqual((sample["default"], sample["unlimited"]), (-2, -1))
            self.assertRegex(sample["blob"], r"^[0-9a-f]{40}$")

    def test_add_numeric_parser_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        prior = json.loads((ROOT / "torrent-add-numeric-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-add-numeric-parser-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual([r["controller_blob"] for r in rows],
                         [r["controller_blob"] for r in prior["releases"]])
        self.assertEqual(review["counts"], {"releases": 68, "direct_legacy_releases": 22,
                                           "helper_releases": 46, "helper_blobs": 7,
                                           "helper_body_profiles": 1})
        sources = {s["blob"]: s for s in review["helper_sources"]}
        self.assertEqual(len(review["helper_sources"]), 7)
        self.assertEqual(len(sources), 7)
        self.assertEqual(set(sources), {r["helper_blob"] for r in rows if r["helper_blob"]})
        for row in rows:
            version = tuple(map(int, row["version"].split(".")))
            if version < (4, 3, 4):
                self.assertEqual(row["parser"], "direct-QString-toInt")
                self.assertIsNone(row["helper_blob"])
            else:
                self.assertEqual(row["parser"], "optional-Qt-conversion")
                source = sources[row["helper_blob"]]
                self.assertIn(row["version"], source["releases"])
                self.assertRegex(source["blob"], r"^[0-9a-f]{40}$")
                for key in ("parse_int_lines", "parse_double_lines"):
                    start, end = source[key]
                    self.assertGreater(start, 0)
                    self.assertEqual(end - start, 8)
        self.assertEqual([v for source in review["helper_sources"] for v in source["releases"]],
                         [r["version"] for r in rows if r["helper_blob"]])

    def test_share_limit_inheritance_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        paths = json.loads((ROOT / "torrent-add-category-path-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-share-inheritance-review.json").read_text(encoding="utf-8"))
        prior = paths["historical_helpers"]["releases"] + paths["releases"]
        rows, variants = review["releases"], review["variants"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual([r["session_blob"] for r in rows], [r["session_blob"] for r in prior])
        self.assertEqual(review["counts"], {"releases": 68, "session_blobs": 50, "profiles": 5})
        self.assertEqual([v["first_release"] for v in variants],
                         ["4.1.0", "4.6.0", "5.0.0", "5.2.0", "5.3.0"])
        blobs = [b for v in variants for b in v["blobs"]]
        self.assertEqual(len(blobs), 50)
        self.assertEqual(len(set(blobs)), 50)
        sources = {s["blob"]: s for s in review["sources"]}
        self.assertEqual(len(review["sources"]), 50)
        self.assertEqual(set(sources), set(blobs))
        self.assertEqual(set(sources), {r["session_blob"] for r in rows})
        for row in rows:
            version = tuple(map(int, row["version"].split(".")))
            index = sum(version >= v for v in ((4, 6, 0), (5, 0, 0), (5, 2, 0), (5, 3, 0)))
            self.assertEqual(row["variant"], index)
            variant = variants[index]
            self.assertIn(row["session_blob"], variant["blobs"])
            methods = sources[row["session_blob"]]["methods"]
            self.assertEqual(set(methods), set(variant["methods"]))
            self.assertTrue(all(isinstance(n, int) and n > 0 for n in methods.values()))
            self.assertEqual(len(set(methods.values())), len(methods))

    def test_share_limit_enforcement_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        paths = json.loads((ROOT / "torrent-add-category-path-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-share-enforcement-review.json").read_text(encoding="utf-8"))
        prior = paths["historical_helpers"]["releases"] + paths["releases"]
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual([r["session_blob"] for r in rows], [r["session_blob"] for r in prior])
        self.assertEqual(review["counts"], {"releases": 68, "session_blobs": 50, "body_fingerprints": 16})
        sources = {s["blob"]: s for s in review["sources"]}
        self.assertEqual(len(review["sources"]), 50)
        self.assertEqual(len(sources), 50)
        self.assertEqual(set(sources), {r["session_blob"] for r in rows})
        profiles = {p["fingerprint"]: p["blobs"] for p in review["profiles"]}
        self.assertEqual(len(profiles), 16)
        blobs = [b for group in profiles.values() for b in group]
        self.assertEqual(len(blobs), 50)
        self.assertEqual(set(blobs), set(sources))
        for row in rows:
            source = sources[row["session_blob"]]
            self.assertEqual(row["body_fingerprint"], source["body_fingerprint"])
            self.assertIn(source["blob"], profiles[source["body_fingerprint"]])
            self.assertRegex(source["body_fingerprint"], r"^[0-9a-f]{1,8}$")
            start, end = source["lines"]
            self.assertGreater(start, 0)
            self.assertGreater(end, start)
            method = "processTorrentShareLimits" if tuple(map(int, row["version"].split("."))) >= (5, 0, 0) else "processShareLimits"
            self.assertEqual(source["method"], method)

    def test_share_counters_and_timers_cover_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        paths = json.loads((ROOT / "torrent-add-category-path-review.json").read_text(encoding="utf-8"))
        prior = json.loads((ROOT / "torrent-metadata-share-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-share-counters-timers-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual([r["session_blob"] for r in rows],
                         [r["session_blob"] for r in paths["historical_helpers"]["releases"] + paths["releases"]])
        self.assertEqual([r["backend_blob"] for r in rows],
                         [r["backend_blob"] for r in prior["releases"]])
        self.assertEqual(review["counts"], {"releases": 68, "session_blobs": 50, "backend_blobs": 44})
        counters = {s["blob"]: s for s in review["counter_sources"]}
        timers = {s["blob"]: s for s in review["timer_sources"]}
        self.assertEqual(len(review["counter_sources"]), 44)
        self.assertEqual(len(review["timer_sources"]), 50)
        self.assertEqual(set(counters), {r["backend_blob"] for r in rows})
        self.assertEqual(set(timers), {r["session_blob"] for r in rows})
        groups = {g["id"]: g["blobs"] for g in review["counter_profiles"]}
        blobs = [b for group in groups.values() for b in group]
        self.assertEqual(len(blobs), 44)
        self.assertEqual(set(blobs), set(counters))
        for row in rows:
            version = tuple(map(int, row["version"].split(".")))
            counter = counters[row["backend_blob"]]
            self.assertIn(counter["blob"], groups[counter["profile"]])
            methods = counter["methods"]
            self.assertTrue({"realRatio", "finishedTime", "timeSinceActivity",
                             "timeSinceUpload", "timeSinceDownload", "isForced"} <= set(methods))
            self.assertEqual("seedingTime" in methods, version < (4, 5, 0))
            self.assertEqual("isFinished" in methods, version >= (4, 6, 0))
            self.assertEqual("isSeed" in methods, version < (4, 6, 0))
            for method in methods.values():
                self.assertGreater(method["line"], 0)
                self.assertRegex(method["fingerprint"], r"^[0-9a-f]{8}$")
            timer = timers[row["session_blob"]]
            self.assertEqual(timer["interval_seconds"], 10)
            self.assertGreater(timer["interval_line"], 0)
            self.assertIn("handleTorrentShareLimitChanged", timer["methods"])
            self.assertEqual("updateShareLimitsTimer" in timer["methods"], version >= (5, 3, 0))
            self.assertEqual("hasPerTorrentInactiveSeedingTimeLimit" in timer["methods"],
                             (4, 6, 0) <= version < (5, 3, 0))
            self.assertEqual(len(timer["processing_call_lines"]), 2 if version >= (5, 0, 0) else 0)
            self.assertTrue(all(n > 0 for n in timer["methods"].values()))

    def test_metadata_add_lifecycle_review_covers_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        paths = json.loads((ROOT / "torrent-add-category-path-review.json").read_text(encoding="utf-8"))
        prior = json.loads((ROOT / "torrent-add-parameter-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-metadata-add-lifecycle-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual([r["session_blob"] for r in rows],
                         [r["session_blob"] for r in paths["historical_helpers"]["releases"] + paths["releases"]])
        self.assertEqual([r["controller_blob"] for r in rows],
                         [r["controller_blob"] for r in prior["releases"]])
        self.assertEqual(review["counts"], {"releases": 68, "session_blobs": 50,
                                           "controller_blobs": 31, "metadata_controller_blobs": 4,
                                           "manager_blobs": 3})
        sessions = {s["blob"]: s for s in review["session_sources"]}
        controllers = {s["blob"]: s for s in review["controller_sources"]}
        managers = {s["blob"]: s for s in review["manager_sources"]}
        self.assertEqual(len(review["session_sources"]), 50)
        self.assertEqual(len(review["controller_sources"]), 31)
        self.assertEqual(len(review["manager_sources"]), 3)
        self.assertEqual(set(sessions), {r["session_blob"] for r in rows})
        self.assertEqual(set(controllers), {r["controller_blob"] for r in rows})
        self.assertEqual(set(managers), {r["manager_blob"] for r in rows if r["manager_blob"]})
        self.assertEqual(sum(s["metadata_endpoints"] for s in controllers.values()), 4)
        for row in rows:
            version = tuple(map(int, row["version"].split(".")))
            modern = version >= (5, 2, 0)
            source = sessions[row["session_blob"]]
            self.assertEqual(len(source["methods"]), 5)
            self.assertTrue(all(n > 0 for n in source["methods"].values()))
            self.assertGreater(source["metadata_tracking_insert_line"], source["methods"][
                "loadMetadata" if version < (4, 3, 2) else "downloadMetadata"])
            self.assertGreater(source["metadata_signal_line"], 0)
            controller = controllers[row["controller_blob"]]
            self.assertEqual(controller["metadata_endpoints"], modern)
            if modern:
                self.assertEqual(len(controller["methods"]), 8)
                self.assertEqual(len(controller["add_cache_lines"]), 4)
                self.assertEqual(controller["invalid_source_cache"], version >= (5, 3, 0))
                self.assertEqual(controller["source_decoding"], "already-decoded" if version >= (5, 3, 1)
                                 else "explicit-percent-decode")
                for start, end, fingerprint in controller["methods"].values():
                    self.assertGreater(start, 0)
                    self.assertGreater(end, start)
                    self.assertRegex(fingerprint, r"^[0-9a-f]{8}$")
                self.assertIn(row["version"], managers[row["manager_blob"]]["versions"])
            else:
                self.assertFalse(controller["methods"])
                self.assertIsNone(row["manager_blob"])

    def test_add_metadata_ssl_downloader_contracts_cover_release_lock(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        prior = json.loads((ROOT / "torrent-add-parameter-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-add-api-contracts-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual([r["controller_blob"] for r in rows],
                         [r["controller_blob"] for r in prior["releases"]])
        self.assertEqual(review["counts"], {"releases": 68, "controller_blobs": 31,
                                           "ssl_controller_blobs": 8, "metadata_controller_blobs": 4,
                                           "webapplication_blobs": 3})
        sources = {s["blob"]: s for s in review["controller_sources"]}
        web = {s["blob"]: s for s in review["webapplication_sources"]}
        self.assertEqual(len(review["controller_sources"]), 31)
        self.assertEqual(len(review["webapplication_sources"]), 3)
        self.assertEqual(set(sources), {r["controller_blob"] for r in rows})
        self.assertEqual(set(web), {r["webapplication_blob"] for r in rows if r["webapplication_blob"]})
        self.assertEqual(sum(s["ssl"] is not None for s in sources.values()), 8)
        self.assertEqual(sum(s["metadata"] is not None for s in sources.values()), 4)
        contract = review["metadata_contract"]
        self.assertEqual(contract["priority_parser_values"], [-1, 0, 1, 6, 7])
        self.assertEqual(contract["client_selection_values"], [0, 1, 6, 7])
        self.assertEqual(contract["http_status"], {"async": 202, "ok": 200})
        for row in rows:
            version = tuple(map(int, row["version"].split(".")))
            source = sources[row["controller_blob"]]
            self.assertEqual(source["ssl"] is not None, version >= (5, 0, 0))
            self.assertEqual(source["metadata"] is not None, version >= (5, 2, 0))
            if source["ssl"]:
                for lines in source["ssl"].values():
                    self.assertEqual(len(lines), 3)
                    self.assertTrue(all(n > 0 for n in lines))
            if source["metadata"]:
                metadata = source["metadata"]
                self.assertEqual(metadata["filter_priority"], version >= (5, 3, 0))
                self.assertEqual(metadata["downloader_add_condition"],
                                 "nonempty-plugin" if version == (5, 2, 0)
                                 else "nonempty-plugin-and-unknown-identity")
                self.assertEqual(len(metadata["methods"]), 5)
                for start, end in metadata["methods"].values():
                    self.assertGreater(start, 0)
                    self.assertGreater(end, start)
                self.assertIn(row["version"], web[row["webapplication_blob"]]["versions"])
            else:
                self.assertIsNone(row["webapplication_blob"])
        for sample in review["helper_samples"]:
            self.assertRegex(sample["blob"], r"^[0-9a-f]{40}$")
            start, end = sample["range"]
            self.assertGreater(start, 0)
            self.assertGreater(end, start)

    def test_metadata_cache_session_lifetime_matches_locked_modern_releases(self):
        prior = json.loads((ROOT / "torrent-add-api-contracts-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-metadata-cache-lifetime-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        expected = [r for r in prior["releases"] if r["webapplication_blob"]]
        self.assertEqual([{k: r[k] for k in e} for r, e in zip(rows, expected)], expected)
        self.assertEqual(len(rows), len(expected))
        self.assertEqual(review["counts"], {"releases": 7, "controller_blobs": 4,
                                            "controller_header_blobs": 2, "webapplication_blobs": 3,
                                            "websession_blobs": 1})
        controllers = {s["blob"]: s for s in review["controller_sources"]}
        headers = {s["blob"]: s for s in review["controller_headers"]}
        web = {s["blob"]: s for s in review["webapplication_sources"]}
        self.assertEqual(set(controllers), {r["controller_blob"] for r in rows})
        self.assertEqual(set(headers), {r["controller_header_blob"] for r in rows})
        self.assertEqual(set(web), {r["webapplication_blob"] for r in rows})
        for row in rows:
            modern = tuple(map(int, row["version"].split("."))) >= (5, 3, 0)
            source = controllers[row["controller_blob"]]
            header = headers[row["controller_header_blob"]]
            session = web[row["webapplication_blob"]]
            self.assertEqual(len(source["requested_source_refs"]), 4)
            self.assertEqual(len(source["add_removal"]), 2)
            self.assertEqual(len(source["metadata_cache_removals"]), 1)
            self.assertFalse(source["explicit_metadata_cancel"])
            self.assertEqual(bool(source["invalid_source_refs"]), modern)
            self.assertEqual(header["invalid_source_line"] is not None, modern)
            self.assertEqual(session["controller_creation"], "lazy" if modern else "eager")
            self.assertEqual(session["api_key_cleanup_expiry"], not modern)
            self.assertEqual(session["count_eviction"] is not None, modern)
            self.assertEqual(row["websession_blob"],
                             review["websession_source"]["blob"] if modern else None)
            for name in ("cookie_lookup", "api_key_lookup", "session_create", "session_end"):
                start, end = session[name]
                self.assertGreater(start, 0)
                self.assertGreater(end, start)

    def test_metadata_downloader_ownership_matches_locked_modern_releases(self):
        prior = json.loads((ROOT / "torrent-metadata-cache-lifetime-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-metadata-downloader-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        expected = prior["releases"]
        self.assertEqual(len(rows), len(expected))
        self.assertEqual([{k: r[k] for k in e} for r, e in zip(rows, expected)], expected)
        counts = review["counts"]
        self.assertEqual(counts, {"releases": 7, "controller_blobs": 4,
                                  "manager_blobs": 3, "manager_header_blobs": 3,
                                  "handler_blobs": 3, "search_manager_blobs": 3,
                                  "search_handler_blobs": 1})
        for kind, entries in review["sources"].items():
            self.assertEqual(len(entries), counts[kind + "_blobs"])
            self.assertEqual({s["blob"] for s in entries},
                             {r[kind + "_blob"] for r in rows})
            for source in entries:
                self.assertRegex(source["blob"], r"^[0-9a-f]{40}$")
        for source in review["sources"]["manager_header"]:
            self.assertFalse(source["returns_handler"])
            self.assertLess(source["context_overload"][0], source["context_connect"])
            self.assertLess(source["context_connect"], source["context_overload"][1])
        for source in review["sources"]["handler"]:
            self.assertLess(source["constructor"][0], source["manager_parent"])
            self.assertLess(source["manager_parent"], source["constructor"][1])
            self.assertLess(source["cancel_start"], source["finish"][0])
        for source in review["sources"]["controller"]:
            self.assertFalse(source["explicit_metadata_cancel"])
            for name in ("search_add", "search_metadata", "http_metadata"):
                start, end = source[name]
                self.assertGreater(start, 0)
                self.assertGreater(end, start)
            self.assertLess(source["http_metadata"][1], source["http_completion"])
            self.assertLess(source["search_metadata"][1], source["search_completion"])

    def test_metadata_concurrency_matches_locked_modern_releases(self):
        prior = json.loads((ROOT / "torrent-metadata-add-lifecycle-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-metadata-concurrency-review.json").read_text(encoding="utf-8"))
        expected = [r for r in prior["releases"] if r["manager_blob"]]
        self.assertEqual(review["releases"], expected)
        self.assertEqual(review["counts"], {"releases": 7, "session_blobs": 4, "controller_blobs": 4})
        sessions = {s["blob"]: s for s in review["session_sources"]}
        controllers = {s["blob"]: s for s in review["controller_sources"]}
        self.assertEqual(len(review["session_sources"]), 4)
        self.assertEqual(len(review["controller_sources"]), 4)
        self.assertEqual(set(sessions), {r["session_blob"] for r in expected})
        self.assertEqual(set(controllers), {r["controller_blob"] for r in expected})
        prior_sessions = {s["blob"]: s for s in prior["session_sources"]}
        prior_controllers = {s["blob"]: s for s in prior["controller_sources"]}
        shared = {"cancelDownloadMetadata", "downloadMetadata", "handleAddTorrentAlert",
                  "handleMetadataReceivedAlert", "isKnownTorrent", "handleTorrentConflictAlert"}
        for row in expected:
            session = sessions[row["session_blob"]]
            controller = controllers[row["controller_blob"]]
            self.assertEqual(set(session["methods"]), shared | {"addTorrent_impl"})
            for name, (start, end, fingerprint) in session["methods"].items():
                self.assertGreater(start, 0)
                self.assertGreater(end, start)
                self.assertRegex(fingerprint, r"^[0-9a-f]{8}$")
                if name in prior_sessions[session["blob"]]["methods"]:
                    self.assertEqual(start, prior_sessions[session["blob"]]["methods"][name])
            start, end, _ = session["methods"]["addTorrent_impl"]
            first, last = session["add_cancel"]
            self.assertTrue(start < first < last < end)
            self.assertEqual(session["duplicate_signal"], "duplicateTorrentDetected"
                             if row["version"].startswith("5.3.") else "addTorrentFailed")
            for key, name in (("fetch", "fetchMetadataAction"),
                              ("completion", "onMetadataDownloaded"), ("cache", "cacheMagnetURI")):
                self.assertEqual(controller[key], prior_controllers[controller["blob"]]["methods"][name][:2])
        for name in shared:
            self.assertEqual(len({s["methods"][name][2] for s in sessions.values()}), 1)
        self.assertEqual(len({s["methods"]["addTorrent_impl"][2] for s in sessions.values()}), 3)

    def test_metadata_download_failures_match_locked_modern_releases(self):
        prior = json.loads((ROOT / "torrent-metadata-downloader-review.json").read_text(encoding="utf-8"))
        lifecycle = json.loads((ROOT / "torrent-metadata-add-lifecycle-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-metadata-download-failure-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        expected = prior["releases"]
        self.assertEqual(len(rows), 7)
        self.assertEqual([{k: r[k] for k in e} for r, e in zip(rows, expected)], expected)
        self.assertEqual([r["add_manager_blob"] for r in rows],
                         [r["manager_blob"] for r in lifecycle["releases"] if r["manager_blob"]])
        self.assertEqual(review["counts"], {"releases": 7, "handler_blobs": 3,
                         "manager_blobs": 3, "manager_header_blobs": 3, "search_handler_blobs": 1,
                         "search_header_blobs": 1, "python_script_blobs": 2, "python_helper_blobs": 2,
                         "io_blobs": 2, "controller_blobs": 4, "add_manager_blobs": 3})
        sources = {}
        for kind, entries in review["sources"].items():
            self.assertEqual(len(entries), review["counts"][kind + "_blobs"])
            sources[kind] = {s["blob"]: s for s in entries}
            self.assertEqual(set(sources[kind]), {r[kind + "_blob"] for r in rows})
            for source in entries:
                self.assertRegex(source["blob"], r"^[0-9a-f]{40}$")
        previous = {s["blob"]: s for s in prior["sources"]["controller"]}
        for row in rows:
            version = tuple(map(int, row["version"].split(".")))
            handler = sources["handler"][row["handler_blob"]]
            controller = sources["controller"][row["controller_blob"]]
            header = sources["manager_header"][row["manager_header_blob"]]
            python = sources["python_helper"][row["python_helper_blob"]]
            add = sources["add_manager"][row["add_manager_blob"]]
            self.assertEqual(handler["max_redirects"], 20)
            self.assertEqual(bool(handler["scheme_guard"]), version >= (5, 2, 1))
            self.assertEqual(bool(handler["downgrade_guard"]), version >= (5, 3, 0))
            self.assertEqual(bool(header["insecure_redirect_default_line"]), version >= (5, 3, 0))
            self.assertEqual(controller["invalid_file_cache"], version >= (5, 3, 0))
            self.assertEqual(python["context_managed_response"], version >= (5, 3, 0))
            self.assertEqual(add["pending_source_guard"], version >= (5, 2, 4))
            self.assertFalse(sources["search_handler"][row["search_handler_blob"]]["error_occurred_connection"])
            for key in ("http_completion", "search_completion"):
                start, end = controller[key]
                self.assertEqual(start, previous[controller["blob"]][key])
                self.assertGreater(end, start)
            self.assertEqual(controller["search_add"], previous[controller["blob"]]["search_add"])

    def test_torrent_file_ownership_matches_locked_modern_releases(self):
        prior = json.loads((ROOT / "torrent-metadata-download-failure-review.json").read_text(encoding="utf-8"))
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-file-ownership-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        expected = prior["releases"]
        keys = ("version", "commit", "add_manager_blob", "search_manager_blob")
        self.assertEqual([{k: r[k] for k in keys} for r in rows],
                         [{k: r[k] for k in keys} for r in expected])
        self.assertEqual(review["counts"], {"releases": 7, "guard_blobs": 2,
                         "guard_header_blobs": 1, "fs_blobs": 2, "application_blobs": 3,
                         "search_manager_blobs": 3, "add_manager_blobs": 3, "historical_samples": 3})
        sources = {}
        for kind, entries in review["sources"].items():
            self.assertEqual(len(entries), review["counts"][kind + "_blobs"])
            sources[kind] = {s["blob"]: s for s in entries}
            self.assertEqual(set(sources[kind]), {r[kind + "_blob"] for r in rows})
            for source in entries:
                self.assertRegex(source["blob"], r"^[0-9a-f]{40}$")
        for row in rows:
            guard = sources["guard"][row["guard_blob"]]
            self.assertEqual(guard["default"], "Never")
            self.assertEqual(sources["guard_header"][row["guard_header_blob"]]["modes"],
                             ["Never", "IfAdded", "Always"])
            add = sources["add_manager"][row["add_manager_blob"]]
            self.assertEqual(bool(add["duplicate_callback"]), row["version"].startswith("5.3."))
            for key in ("local_guard", "session_submit", "added", "failed",
                        "direct_duplicate", "guard_set", "guard_release", "process"):
                start, end = add[key]
                self.assertTrue(0 < start < end)
            app = sources["application"][row["application_blob"]]
            order = [app[k] for k in ("cleanup", "webui_delete", "nox_add_manager_delete",
                                     "session_free", "http_manager_free", "search_manager_free", "temp_cleanup")]
            self.assertEqual(order, sorted(set(order)))
        pins = {r["version"]: r["commit"] for r in lock["releases"]}
        self.assertEqual([r["version"] for r in review["historical_samples"]],
                         ["4.1.0", "4.6.7", "5.1.4"])
        for sample in review["historical_samples"]:
            self.assertEqual(sample["commit"], pins[sample["version"]])
            for key in ("manager_blob", "guard_blob", "handler_blob", "add_manager_blob"):
                if sample[key] is not None:
                    self.assertRegex(sample[key], r"^[0-9a-f]{40}$")

    def test_historical_downloaders_match_locked_releases(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-historical-downloader-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        expected = [r for r in lock["releases"] if tuple(map(int, r["version"].split("."))) < (5, 2, 0)]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in expected])
        self.assertEqual(review["counts"], {"releases": 61, "manager_blobs": 19,
                         "handler_blobs": 12, "add_manager_blobs": 4})
        sources = {}
        for kind, entries in review["sources"].items():
            self.assertEqual(len(entries), review["counts"][kind + "_blobs"])
            sources[kind] = {s["blob"]: s for s in entries}
            self.assertEqual(set(sources[kind]), {r[kind + "_blob"] for r in rows if r[kind + "_blob"]})
            for source in entries:
                self.assertRegex(source["blob"], r"^[0-9a-f]{40}$")
        for row in rows:
            v = tuple(map(int, row["version"].split(".")))
            manager = sources["manager"][row["manager_blob"]]
            handler = sources["handler"][row["handler_blob"]]
            self.assertEqual(bool(manager["ssl_preference"]), v >= (5, 0, 1))
            self.assertEqual(bool(manager["transfer_timeout"]), v >= (5, 0, 0))
            self.assertEqual(bool(row["add_manager_blob"]), v >= (5, 0, 0))
            self.assertEqual(bool(handler["redirect_limit_line"]), v >= (4, 2, 2))
            self.assertTrue(0 < handler["completion"] < handler["size_check"] < handler["redirect"])
            self.assertEqual(row["handler_path"], "src/base/net/downloadhandler.cpp" if v < (4, 2, 0)
                             else "src/base/net/private/downloadhandlerimpl.cpp" if v < (4, 3, 0)
                             else "src/base/net/downloadhandlerimpl.cpp")
            self.assertEqual(handler["profile"], "legacy-reply-replacement" if v < (4, 1, 2)
                             else "legacy-signal-forwarding" if v < (4, 2, 0)
                             else "qt-managed" if v < (4, 2, 2) else "manual-result-forwarding")
        prior = json.loads((ROOT / "torrent-file-ownership-review.json").read_text(encoding="utf-8"))
        by_version = {r["version"]: r for r in rows}
        for sample in prior["historical_samples"]:
            row = by_version[sample["version"]]
            self.assertEqual(row["manager_blob"], sample["manager_blob"])
            self.assertEqual(row["add_manager_blob"], sample["add_manager_blob"])
            if sample["handler_blob"] is not None:
                self.assertEqual(row["handler_blob"], sample["handler_blob"])

    def test_historical_url_add_routing_matches_locked_releases(self):
        prior = json.loads((ROOT / "torrent-metadata-add-lifecycle-review.json").read_text(encoding="utf-8"))
        downloader = json.loads((ROOT / "torrent-historical-downloader-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-historical-url-routing-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        keys = ("version", "commit", "controller_blob", "session_blob")
        self.assertEqual([{k: r[k] for k in keys} for r in rows],
                         [{k: r[k] for k in keys} for r in prior["releases"][:61]])
        self.assertEqual([r["add_manager_blob"] for r in rows],
                         [r["add_manager_blob"] for r in downloader["releases"]])
        self.assertEqual(review["counts"], {"releases": 61, "controller_blobs": 27,
                         "legacy_session_blobs": 39, "add_manager_blobs": 4, "application_samples": 4})
        controllers = {s["blob"]: s for s in review["sources"]["controller"]}
        sessions = {s["blob"]: s for s in review["sources"]["session"]}
        self.assertEqual(len(review["sources"]["controller"]), 27)
        self.assertEqual(len(review["sources"]["session"]), 39)
        self.assertEqual(set(controllers), {r["controller_blob"] for r in rows})
        self.assertEqual(set(sessions), {r["session_blob"] for r in rows[:50]})
        for row in rows:
            v = tuple(map(int, row["version"].split(".")))
            controller = controllers[row["controller_blob"]]
            start, end = controller["add_action"]
            self.assertTrue(0 < start < controller["url_submit"] < controller["upload_submit"] < end)
            self.assertEqual(controller["url_target"], "session" if v < (5, 0, 0)
                             else "application-add-manager")
            if v < (5, 0, 0):
                session = sessions[row["session_blob"]]
                self.assertTrue(0 < session["completion"] < session["download"] < session["store_params"])
                self.assertEqual(session["early_url_false"], v < (4, 1, 4))
                self.assertEqual(bool(session["separate_failure"]), v < (4, 2, 0))
        self.assertEqual([r["version"] for r in rows[:50]
                          if sessions[r["session_blob"]]["early_url_false"]],
                         ["4.1.0", "4.1.1", "4.1.2", "4.1.3"])
        self.assertEqual([s["version"] for s in review["application_samples"]],
                         ["4.1.0", "4.6.7", "5.0.0", "5.1.4"])

    def test_native_add_manager_routing_matches_locked_releases(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        historical = json.loads((ROOT / "torrent-historical-downloader-review.json").read_text(encoding="utf-8"))
        modern = json.loads((ROOT / "torrent-metadata-add-lifecycle-review.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-native-add-routing-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"][50:]])
        self.assertEqual([r["controller_blob"] for r in rows],
                         [r["controller_blob"] for r in modern["releases"][50:]])
        self.assertEqual([r["add_manager_blob"] for r in rows],
                         [r["add_manager_blob"] for r in historical["releases"][50:]]
                         + [r["manager_blob"] for r in modern["releases"][61:]])
        self.assertEqual(review["counts"], {"releases": 18, "gui_blobs": 7,
                         "application_blobs": 7, "gui_header_blobs": 3, "application_header_blobs": 3,
                         "base_header_blobs": 6, "interface_blobs": 3,
                         "api_header_blobs": 5, "api_controller_blobs": 5})
        sources = {}
        for kind, entries in review["sources"].items():
            self.assertEqual(len(entries), review["counts"][kind + "_blobs"])
            sources[kind] = {s["blob"]: s for s in entries}
            self.assertEqual(set(sources[kind]), {r[kind + "_blob"] for r in rows})
            for source in entries:
                self.assertRegex(source["blob"], r"^[0-9a-f]{40}$")
        for row in rows:
            v = tuple(map(int, row["version"].split(".")))
            gui = sources["gui"][row["gui_blob"]]
            base = sources["base_header"][row["base_header_blob"]]
            interface = sources["interface"][row["interface_blob"]]
            self.assertFalse(base["virtual_add"])
            self.assertEqual(interface["return_type"], "AddTorrentManager *")
            self.assertEqual(base["release_returns_guard"], v >= (5, 0, 2))
            self.assertEqual(bool(gui["rejected"]), v >= (5, 0, 2))
            self.assertEqual(bool(gui["destructor"]), v >= (5, 1, 0))
            self.assertEqual(bool(gui["pending"]), v >= (5, 2, 4))
            self.assertEqual(bool(gui["dialog_reuse"]), v >= (5, 2, 4))
            self.assertTrue(0 < gui["entry"] < gui["completion"] < gui["metadata"] < gui["process"] < gui["submit"])
            app = sources["application"][row["application_blob"]]
            self.assertTrue(0 < app["gui_submit"] < app["nox_submit"] < app["create"] < app["accessor"])


    def test_consolidated_addition_source_review(self):
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        review = json.loads((ROOT / "torrent-addition-consolidated-review.json").read_text(encoding="utf-8"))
        historical = json.loads((ROOT / "torrent-historical-url-routing-review.json").read_text(encoding="utf-8"))
        native = json.loads((ROOT / "torrent-native-add-routing-review.json").read_text(encoding="utf-8"))
        rows, modern = review["legacy_releases"], review["modern_releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows + modern],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(len(rows), 50)
        self.assertEqual(len(modern), 18)
        self.assertEqual([(r["controller_blob"], r["session_blob"]) for r in rows],
                         [(r["controller_blob"], r["session_blob"]) for r in historical["releases"][:50]])
        keys = ("version", "commit", "controller_blob", "add_manager_blob", "gui_blob")
        self.assertEqual(modern, [{k: r[k] for k in keys} for r in native["releases"]])
        for kind in ("dialog", "application", "mainwindow", "guard", "guard_header"):
            blobs = {r[kind + "_blob"] for r in rows}
            self.assertEqual(len(blobs), review["counts"][kind + "_blobs"])
            for blob in blobs:
                self.assertRegex(blob, r"^[0-9a-f]{40}$")
        dialogs = {s["blob"]: s for s in review["dialog_sources"]}
        guards = {s["blob"]: s for s in review["guard_sources"]}
        managers = {s["blob"]: s for s in review["manager_sources"]}
        self.assertEqual(len(dialogs), 25)
        self.assertEqual(set(dialogs), {r["dialog_blob"] for r in rows})
        self.assertEqual(set(guards), {r["guard_blob"] for r in rows})
        self.assertEqual(len(guards), 5)
        self.assertEqual(set(managers), {r["add_manager_blob"] for r in modern})
        self.assertEqual(len(managers), 7)
        for r in rows:
            v = tuple(map(int, r["version"].split(".")))
            d = dialogs[r["dialog_blob"]]
            self.assertTrue(0 < d["destructor"] < d["show"] < d["accept"] < d["mark_added"] < d["reject"] < d["auto_remove"])
            self.assertEqual(bool(d["cancel_load"]), v < (4, 3, 2))
            self.assertEqual(bool(d["cancel_download"]), v >= (4, 3, 2))
            self.assertTrue(d["reject"] < (d["cancel_load"] or d["cancel_download"]))
            if d["download_finished"] is not None:
                self.assertTrue(d["reject"] < d["download_finished"] < d["auto_remove"])
            guard = guards[r["guard_blob"]]
            self.assertTrue(0 < guard["file_destructor"] < guard["remove_call"] < guard["torrent_destructor"] < guard["mark_added"])
            self.assertTrue(guard["never_default"])
            self.assertEqual(guard["remove_helper"], "forceRemove" if v < (4, 5, 0) else "removeFile")
        for r in modern:
            v = tuple(map(int, r["version"].split(".")))
            m = managers[r["add_manager_blob"]]
            self.assertTrue(0 < m["create_guard"] < m["added_take"] < m["failure_take"] < m["emplace"] < m["release"] < m["release_body"])
            self.assertEqual(m["release_disables_removal"], v < (5, 0, 2))
            self.assertEqual(bool(m["duplicate_take"]), v >= (5, 3, 0))
            if m["duplicate_take"]:
                self.assertTrue(m["added_take"] < m["duplicate_take"] < m["failure_take"])
        by_version = {r["version"]: r for r in rows}
        self.assertEqual(len(review["application_samples"]), 6)
        for sample in review["application_samples"]:
            row = by_version[sample["version"]]
            for key in ("application_blob", "mainwindow_blob"):
                self.assertEqual(sample[key], row[key])
            self.assertTrue(0 < sample["process_params"] < sample["gui_submit"] < sample["nox_submit"])
            self.assertTrue(0 < sample["file_dialog"] < sample["file_direct"] < sample["url_dialog"] < sample["url_direct"])
        for files in review["existing_evidence"].values():
            for filename in files:
                self.assertTrue((ROOT / filename).is_file(), filename)
        self.assertTrue(review["disposition"]["live_verification"])
        self.assertTrue(review["disposition"]["phase4_requirements"])
        self.assertNotEqual(review["status"], "live-verified")

    def test_torrent_controls_release_matrix(self):
        review = json.loads((ROOT / "torrent-controls-categories-tags-review.json").read_text(encoding="utf-8"))
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        history = json.loads((ROOT / "action-history.json").read_text(encoding="utf-8"))
        lifecycle = json.loads((ROOT / "torrent-metadata-add-lifecycle-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual([r["controller_blob"] for r in rows],
                         [r["controller_blob"] for r in lifecycle["releases"]])
        self.assertEqual(review["counts"], {"releases": 68, "adjacent_pairs": 67,
                         "controller_blobs": 31, "actions": len(review["actions"])})
        self.assertEqual(len(review["adjacent"]), 67)
        self.assertEqual(len(review["sources"]), 31)
        self.assertEqual({s["blob"] for s in review["sources"]}, {r["controller_blob"] for r in rows})
        actions = set(review["actions"])
        known = set()
        for i, (row, historical) in enumerate(zip(rows, history["releases"])):
            self.assertEqual(row["version"], historical["version"])
            known.difference_update(historical["removed"])
            known.update(historical["added"])
            present = {n.split("::", 1)[1] for n in known if n.startswith("TorrentsController::")}
            self.assertEqual(set(row["actions"]), present & actions)
            v = tuple(map(int, row["version"].split(".")))
            self.assertEqual({"start", "stop"} <= present, v >= (5, 0, 0))
            self.assertEqual({"resume", "pause"} <= present, v < (5, 0, 0))
            self.assertEqual("reannounce" in present, v >= (4, 1, 2))
            self.assertEqual("editCategory" in present, v >= (4, 1, 3))
            self.assertEqual("categories" in present, v >= (4, 1, 4))
            self.assertEqual({"tags", "createTags", "deleteTags", "addTags", "removeTags"} <= present, v >= (4, 2, 0))
            self.assertEqual({"setSavePath", "setDownloadPath"} <= present, v >= (4, 4, 0))
            self.assertEqual("export" in present, v >= (4, 5, 0))
            self.assertEqual("setTags" in present, v >= (5, 1, 0))
            if i:
                previous = rows[i-1]
                delta = review["adjacent"][i-1]
                self.assertEqual(delta, {"from": previous["version"], "to": row["version"],
                    "controller_changed": previous["controller_blob"] != row["controller_blob"],
                    "added": sorted(set(row["actions"]) - set(previous["actions"])),
                    "removed": sorted(set(previous["actions"]) - set(row["actions"]))})
        by_version = {r["version"]: r for r in rows}
        for source in review["sources"]:
            row = by_version[source["representative"]]
            self.assertEqual((source["blob"], source["commit"], source["actions"]),
                             (row["controller_blob"], row["commit"], row["actions"]))
        for anchor in review["anchors"]:
            self.assertEqual(anchor["commit"], by_version[anchor["version"]]["commit"])
        for filename in review["existing_evidence"]:
            self.assertTrue((ROOT / filename).is_file(), filename)

    def test_torrent_details_release_matrix(self):
        review = json.loads((ROOT / "torrent-details-consolidated-review.json").read_text(encoding="utf-8"))
        lock = json.loads((ROOT / "releases.lock.json").read_text(encoding="utf-8"))
        history = json.loads((ROOT / "action-history.json").read_text(encoding="utf-8"))
        lifecycle = json.loads((ROOT / "torrent-metadata-add-lifecycle-review.json").read_text(encoding="utf-8"))
        peer = json.loads((ROOT / "peer-sync-review.json").read_text(encoding="utf-8"))
        props = json.loads((ROOT / "torrent-metadata-share-review.json").read_text(encoding="utf-8"))
        rows = review["releases"]
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in lock["releases"]])
        self.assertEqual(len(rows), 68)
        self.assertEqual(len(review["adjacent"]), 67)
        self.assertEqual([r["controller_blob"] for r in rows], [r["controller_blob"] for r in lifecycle["releases"]])
        self.assertEqual([r["sync_controller_blob"] for r in rows], [r["sync_controller_blob"] for r in peer["releases"]])
        self.assertEqual([r["backend_blob"] for r in rows], [r["backend_blob"] for r in props["releases"]])
        self.assertEqual(len(review["sources"]), 31)
        self.assertEqual(len(review["actions"]), 21)
        self.assertEqual({s["blob"] for s in review["sources"]}, {r["controller_blob"] for r in rows})
        known = set()
        for i, (row, historical) in enumerate(zip(rows, history["releases"])):
            self.assertEqual(row["version"], historical["version"])
            known.difference_update(historical["removed"])
            known.update(historical["added"])
            self.assertEqual(set(row["actions"]), known & set(review["actions"]))
            v = tuple(map(int, row["version"].split(".")))
            for action, boundary in {
                "TorrentsController::reannounce": (4, 1, 2),
                "TorrentsController::removeTrackers": (4, 1, 5),
                "TorrentsController::editTracker": (4, 1, 5),
                "TorrentsController::addPeers": (4, 2, 0),
                "TransferController::banPeers": (4, 2, 0),
                "TorrentsController::renameFile": (4, 2, 1),
                "TorrentsController::renameFolder": (4, 3, 3),
                "TorrentsController::addWebSeeds": (5, 1, 0),
                "TorrentsController::editWebSeed": (5, 1, 0),
                "TorrentsController::removeWebSeeds": (5, 1, 0),
                "TorrentsController::pieceAvailability": (5, 2, 0),
                "TorrentsController::setComment": (5, 2, 0),
            }.items():
                self.assertEqual(action in known, v >= boundary)
            if i:
                prev = rows[i-1]
                self.assertEqual(review["adjacent"][i-1], {
                    "from": prev["version"], "to": row["version"],
                    "controller_changed": prev["controller_blob"] != row["controller_blob"],
                    "peer_sync_changed": prev["sync_controller_blob"] != row["sync_controller_blob"],
                    "added": sorted(set(row["actions"]) - set(prev["actions"])),
                    "removed": sorted(set(prev["actions"]) - set(row["actions"]))})
        by_version = {r["version"]: r for r in rows}
        for source in review["sources"]:
            row = by_version[source["version"]]
            self.assertEqual((source["blob"], source["commit"]), (row["controller_blob"], row["commit"]))
            self.assertEqual(source["actions"], [n for n in row["actions"] if n.startswith("TorrentsController::")])
        for anchor in review["anchors"]:
            self.assertEqual(anchor["commit"], by_version[anchor["version"]]["commit"])
        for filename in review["existing_evidence"]:
            self.assertTrue((ROOT / filename).is_file(), filename)

    def test_preferences_filesystem_status_release_matrix(self):
        root = ROOT
        read = lambda name: json.loads((root / name).read_text(encoding="utf-8"))
        review = read("preferences-filesystem-status-review.json")
        locked = read("releases.lock.json")["releases"]
        app = read("app-session-review.json")["releases"]
        sync = read("main-sync-review.json")["releases"]
        history = read("action-history.json")["releases"]
        rows = review["releases"]
        self.assertEqual(len(rows), 68)
        self.assertEqual(len(review["adjacent"]), 67)
        self.assertEqual([(r["version"], r["commit"]) for r in rows],
                         [(r["version"], r["commit"]) for r in locked])
        sources = {}
        for name in review["inventories"]:
            for source in read(name)["sources"]:
                blob = source["blob"]
                self.assertNotIn(blob, sources)
                sources[blob] = source
                for key in ("read_literal_keys", "write_literal_keys"):
                    self.assertEqual(source[key], sorted(set(source[key])))
                for key in ("preferences_lines", "set_preferences_lines"):
                    self.assertLess(source[key][0], source[key][1])
        self.assertEqual(len(sources), 33)
        self.assertEqual(set(sources), {r["app_controller_blob"] for r in rows})
        self.assertEqual(len({r["sync_controller_blob"] for r in rows}), 26)
        actions = set()
        selected = set(review["actions"])
        self.assertEqual(len(selected), 25)
        def delta(before, after):
            return {"added": sorted(set(after) - set(before)),
                    "removed": sorted(set(before) - set(after))}
        for i, row in enumerate(rows):
            self.assertEqual(row["app_controller_blob"], app[i]["app_controller_blob"])
            self.assertEqual(row["sync_controller_blob"], sync[i]["sync_controller_blob"])
            self.assertEqual(row["version"], history[i]["version"])
            actions.update(history[i]["added"])
            actions.difference_update(history[i]["removed"])
            self.assertEqual(row["actions"], sorted(actions & selected))
            if not i:
                continue
            previous = rows[i - 1]
            before = sources[previous["app_controller_blob"]]
            after = sources[row["app_controller_blob"]]
            self.assertEqual(review["adjacent"][i - 1], {
                "from": previous["version"], "to": row["version"],
                "app_changed": previous["app_controller_blob"] != row["app_controller_blob"],
                "sync_changed": previous["sync_controller_blob"] != row["sync_controller_blob"],
                "actions": delta(previous["actions"], row["actions"]),
                "getter_literals": delta(before["read_literal_keys"], after["read_literal_keys"]),
                "setter_guard_literals": delta(before["write_literal_keys"], after["write_literal_keys"]),
            })
        for action in selected:
            self.assertEqual(review["first_present"][action],
                             next(r["version"] for r in rows if action in r["actions"]))
        for action, version in {
            "AppController::networkInterfaceList": "4.2.0",
            "AppController::networkInterfaceAddressList": "4.2.0",
            "TransferController::setSpeedLimitsMode": "4.5.0",
            "AppController::getDirectoryContent": "5.0.0",
            "AppController::sendTestEmail": "5.0.0",
            "AppController::getFreeSpaceAtPath": "5.3.0",
            "TransferController::pauseSession": "5.3.0",
            "TransferController::resumeSession": "5.3.0",
        }.items():
            self.assertEqual(review["first_present"][action], version)

    def test_rss_logs_cookies_creator_release_matrix(self):
        read = lambda name: json.loads((ROOT / name).read_text(encoding="utf-8"))
        review = read("rss-logs-cookies-creator-review.json")
        locked = read("releases.lock.json")["releases"]
        history = read("action-history.json")["releases"]
        rows = review["releases"]
        self.assertEqual(len(rows), 68)
        self.assertEqual(review["counts"]["adjacent_pairs"], 67)
        self.assertEqual(review["counts"]["releases"], len(rows))
        self.assertEqual([(r["version"], r["commit"], r["declared_api_version"]) for r in rows],
                         [(r["version"], r["commit"], r["declared_api_version"]) for r in locked])
        def selected(action):
            controller, name = action.split("::", 1)
            return (controller in ("RSSController", "LogController", "SearchController", "TorrentCreatorController")
                    or (controller == "AppController" and name in ("cookies", "setCookies"))
                    or (controller == "TorrentsController" and name in
                        ("fetchMetadata", "parseMetadata", "saveMetadata", "downloadFile")))
        actions = set()
        keys = set(rows[0]["sources"])
        for i, row in enumerate(rows):
            self.assertEqual(row["version"], history[i]["version"])
            self.assertEqual(set(row["sources"]), keys)
            for key, blob in row["sources"].items():
                if blob is None:
                    self.assertIn(key, ("search_controller", "creator_controller"))
                else:
                    self.assertRegex(blob, r"^[0-9a-f]{40}$")
            self.assertEqual(row["added_actions"], [a for a in history[i]["added"] if selected(a)])
            self.assertEqual(row["removed_actions"], [a for a in history[i]["removed"] if selected(a)])
            actions.update(row["added_actions"])
            actions.difference_update(row["removed_actions"])
            self.assertEqual(row["available_actions"], sorted(actions))
            if i:
                self.assertEqual(set(row["changed_sources"]),
                                 {k for k in keys if row["sources"][k] != rows[i - 1]["sources"][k]})
            else:
                self.assertIsNone(row["changed_sources"])
        self.assertEqual(review["counts"]["distinct_sources"],
                         {k: len({r["sources"][k] for r in rows if r["sources"][k]}) for k in keys})
        for action, version in {
            "RSSController::refreshItem": "4.1.8",
            "RSSController::markAsRead": "4.2.5",
            "RSSController::matchingArticles": "4.2.5",
            "RSSController::setFeedURL": "4.6.0",
            "RSSController::setFeedRefreshInterval": "5.2.0",
            "RSSController::cloneRule": "5.3.0",
            "AppController::cookies": "5.1.0",
            "AppController::setCookies": "5.1.0",
            "TorrentCreatorController::addTask": "5.0.0",
            "SearchController::start": "4.1.4",
        }.items():
            self.assertEqual(next(r["version"] for r in rows if action in r["available_actions"]), version)

    def test_empty_4_1_0_live_evidence(self):
        evidence = json.loads((ROOT / "evidence/qbt-4.1.0-baseline.json").read_text(encoding="utf-8"))
        self.assertEqual(evidence["expected_daemon"], "4.1.0")
        self.assertEqual(evidence["login"]["status"], 200)
        responses = evidence["responses"]
        self.assertEqual(len(responses), 10)
        self.assertEqual(responses["app/version"]["body"], "v4.1.0")
        # Original capture decoded the text/plain wire response as a JSON number.
        self.assertEqual(responses["app/webapiVersion"]["body"], 2.0)
        self.assertEqual(responses["app/webapiVersion"]["content_type"], "text/plain")
        for endpoint in ("app/buildInfo", "torrents/categories", "torrents/tags"):
            self.assertEqual(responses[endpoint], {"status": 404})
        self.assertEqual(responses["torrents/info"]["body"], [])
        sync = responses["sync/maindata?rid=0"]["body"]
        self.assertTrue(sync["full_update"])
        self.assertEqual(sync["categories"], [])
        self.assertEqual(sync["torrents"], {})
        self.assertNotIn("tags", sync)
        self.assertEqual(sync["server_state"]["global_ratio"], "str")
        self.assertEqual(len(responses["app/preferences"]["shape"]), 89)
        self.assertEqual(responses["app/preferences"]["shape"]["RSSProcessingEnabled"], "bool")

    def test_capture_preserves_wire_text_and_redacts_nested_keys(self):
        self.assertEqual(decode_response_body("text/plain; charset=utf-8", b"2.0"), "2.0")
        self.assertEqual(decode_response_body("text/plain", b"0"), "0")
        self.assertEqual(decode_response_body("application/json", b"[]"), [])
        self.assertEqual(shape({"scan_dirs": {"/private/path": 1}, "rss": True}),
                         {"scan_dirs": {"redacted_type": "dict", "count": 1}, "rss": "bool"})

    def test_summarizer_validates_source_and_adjacent_deltas(self):
        a = {"tag": "release-4.1.0", "version": "4.1.0", "commit": "a" * 40}
        b = {"tag": "release-4.1.1", "version": "4.1.1", "commit": "b" * 40}
        header = {"schema": 1, "upstream": "https://github.com/qbittorrent/qBittorrent", "direction": "ascending"}
        lock = {**header, "releases": [a, b]}
        source = {"src/webui/api/appcontroller.cpp": {"oid": "c" * 40}}
        candidate = {"path": next(iter(source)), "blob": "c" * 40,
                     "controller": "AppController", "action": "version", "line": 42}
        report = {**header, "releases": [
            {**a, "web_sources": source, "action_candidates": [candidate]},
            {**b, "web_sources": source, "action_candidates": []}],
            "adjacent_deltas": [{"from": a["version"], "to": b["version"],
                                 "from_commit": a["commit"], "to_commit": b["commit"],
                                 "added_action_candidates": [], "removed_action_candidates": [["AppController", "version"]],
                                 "changed_tree_entries": []}]}
        def run(data):
            return summarize(json.dumps(data).encode(), lock)
        result = run(report)
        self.assertEqual(result["releases"][1]["removed"], ["AppController::version"])
        self.assertEqual(result["counts"]["distinct_actions"], 1)
        for mutate in (
                lambda r: r["releases"][0].update(commit="d" * 40),
                lambda r: r["releases"][0]["action_candidates"][0].update(blob="d" * 40),
                lambda r: r["adjacent_deltas"][0].update(removed_action_candidates=[]),
                lambda r: r["adjacent_deltas"].clear()):
            invalid = copy.deepcopy(report)
            mutate(invalid)
            with self.assertRaises(ValueError):
                run(invalid)


if __name__ == "__main__":
    unittest.main()
