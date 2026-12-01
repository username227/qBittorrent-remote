"""Generate release/action availability from pinned source inventory, never infer certification."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2] / "docs" / "compatibility"


def generate(root=ROOT):
    def read(name):
        return json.loads((root / name).read_text(encoding="utf-8"))
    releases = read("releases.lock.json")["releases"]
    history = read("action-history.json")["releases"]
    scope = read("action-classification.json")["actions"]
    if [r["version"] for r in releases] != [r["version"] for r in history]:
        raise ValueError("Release history does not match lock")
    actions = set()
    seen = set()
    matrix = []
    for pin, delta in zip(releases, history):
        added, removed = set(delta["added"]), set(delta["removed"])
        if added & actions or not removed <= actions or added & removed:
            raise ValueError("Invalid adjacent action delta: " + pin["version"])
        actions = (actions - removed) | added
        if len(actions) != delta["action_count"]:
            raise ValueError("Wrong action count: " + pin["version"])
        seen.update(actions)
        matrix.append({
            "version": pin["version"], "commit": pin["commit"],
            "declared_api_version": pin["declared_api_version"],
            "actions": {a: {"source_presence": a in actions, "client_scope": s}
                        for a, s in sorted(scope.items())},
            "semantic_certification": "not established by this matrix",
        })
    if seen != set(scope):
        raise ValueError("Unclassified or obsolete actions: " + str(sorted(seen ^ set(scope))))
    return matrix


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--release", help="Return one pinned stable release")
    args = parser.parse_args()
    matrix = generate()
    if args.release:
        matches = [r for r in matrix if r["version"] == args.release]
        if not matches:
            parser.error("release is not in the stable release lock")
        matrix = matches
    print(json.dumps(matrix, indent=2))


if __name__ == "__main__":
    main()
