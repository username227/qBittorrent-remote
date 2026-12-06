# Phase 3A — Compatibility acceptance and final GUI/dispatch audit

## Acceptance checkpoint — 2026-12-05

The maintainer accepted the representative live-testing scope and the supported server floor of **qBittorrent 4.1.0 (Web API v2)**. The reference and upper bound of the audited stable-release inventory is 5.3.1. This is acceptance of the current development checkpoint, not a beta release or a claim that every operation on every release has been live-tested. Older server support is not a recommendation to install obsolete software. Unknown, contradictory and incompatible API identities continue to receive the existing conservative treatment.

### Evidence

- The pinned inventory (`releases.lock.json`), action history/classification and release matrix cover 68 stable releases and 135 distinct historical actions, including all 67 adjacent release pairs at the action-inventory level.
- The contract ledger and subsystem reviews retain source evidence, partial semantic reviews, unresolved backend/build differences and separate future-feature dispositions. Action presence does not prove identical semantics.
- Functional CTest coverage includes release-specific capability decisions, historical request contracts, native controls, state readback, unsupported-command guards and mixed-server isolation using simulated authenticated endpoints. It does not certify real daemon behavior by itself.
- The tested application baseline is [e6acb2f](https://github.com/username227/qBittorrent-remote/commit/e6acb2fde81b02eda00859e83f92881ec697b0d6), including PR #187. [Linux run 842](https://github.com/username227/qBittorrent-remote/actions/runs/47594133113) and [Windows run 748](https://github.com/username227/qBittorrent-remote/actions/runs/47594133093) passed on that master commit.

### Representative actual-daemon testing

| Daemon | Retained live evidence and scope |
|---|---|
| 4.1.0 | Isolated daemon; successful authenticated baseline and empty full sync recorded in the contract ledger. Live Add Torrent category selector and status-bar geometry defects led to PR #177. Targeted historical session accepted; complete per-operation readbacks not retained here. |
| 4.3.9 | Isolated daemon; live tag membership, tracker editor sizing and RSS tiling defects led to PRs #181–183. Targeted historical session accepted; detailed per-operation and build records incomplete. |
| 4.6.7 | Isolated daemon; incomplete-path rejection exposed HTTP 409 misclassification, fixed by PR #186. Historical target accepted; do not infer complete write/readback verification from the fix's simulated regression. |
| 5.1.4 | Live filesystem browsing; add/edit/remove/copy HTTP sources; improved input widths (PR #187); add/edit tracker on a stopped dummy torrent; selected-tracker reannounce and tier editing correctly unavailable. |
| 5.2.4 | Isolated daemon (reported API 2.15.1); login, synthetic torrent addition, multiple trackers, modern tracker URL editing, tier changes, selected reannounce control availability, start and tracker-error display, persisted comment and share-limit edits; newer share-limit mode correctly unavailable. No populated piece-data test; selected reannounce request acceptance was not separately captured. |
| 5.3.0 | Existing live server; populated piece graphs user-confirmed, and large-collection tracker-error coloring defect fixed by PR #185. No blanket claim of all workflow readbacks. |
| 5.3.1 | Existing live reference server; populated piece graphs user-confirmed. Earlier live sessions informed the comparison; detailed per-operation records incomplete. |

The maintainer concluded targeted live testing on these seven versions. Exact Qt/libtorrent versions, full sanitized request captures, mixed-version live isolation and every negative case are not retained for all sessions. Retain these as evidence limitations, not automatically passing tests. No production identifiers, tracker passkeys, credentials or private paths belong in the published records.

### Supported feature boundaries and follow-up

- 4.x uses pause/resume, 5.x uses start/stop. Legacy and modern tracker-edit parameters differ; selected-tracker reannounce, tier editing, comment editing and piece availability are gated at their respective audited boundaries. Remote directory browsing starts at 5.0.0; web-seed writes at 5.1.0. Older and newer share-limit fields remain gated independently.
- Support means practical use of implemented capabilities on recognized releases, not identical UI functionality across versions or automatic support of future releases. Web API v1 is out of scope. Keep persistent unsupported controls disabled with explanations and do not silently widen remote actions.
- Raw piece-hash export and complete tag-set replacement remain explicit client gaps deferred by the maintainer to Phase 9.
- The historical semantic/backend and fixture-fidelity gaps listed below remain open for Phase 9; this acceptance supersedes the earlier provisional floor but does not erase those evidence gaps. Repeat the expanded compatibility matrix, including actual-daemon mixed-version scenarios and release/build-dependent limitations, before beta.
- Phase 4 is next: enhanced Add Torrent metadata retrieval and pre-download file selection. Each new feature must extend the existing evidence, capability routing, UI gating and CTest workflows.
- Phase 10 release screenshots: create an on-demand disposable demonstration setup (not a maintained always-running server), with generated synthetic torrents/files, fictional metadata, isolated storage and a simple connection procedure. Capture only the real application window and inspect the output for sensitive information before publication.

---

## Historical checkpoint 3A.8 — initial GUI and dispatch audit

Base: `0bf216f06d3c89bef91d9c6a2a82acfbe3b74b84` (checkpoint 7). This is an open audit, not phase acceptance. The approved provisional minimum is 4.1.0, the reference is 5.3.1, and neither the inventory nor simulated CTest implies comprehensive real-daemon certification.

## Findings and corrections in this checkpoint

| Surface | Finding | Correction / evidence |
|---|---|---|
| Authentication → version discovery → synchronization | A syntactically valid non-v2 API response could establish a connected session and begin v2 polling. | Reject after authenticated version discovery, before connected/sync; explicit generation error. Unknown or malformed versions are distinct from a known non-v2 major. Existing V2 unknown-version synthetic fixtures remain usable for read tests. Older servers that lack the v2 login route entirely cannot reach version discovery; their login/routing error is not evidence of a compatible API. |
| Known historical daemon | Recognizing a stable tag suppressed warning even though live compatibility remains provisional. | Warn for all pinned releases before reference 5.3.1, in selected-server status and tab tooltip; do not disable known supported operations solely for age. Unknown and contradictory capability warnings remain distinct. Reference has no older-version warning; this is not certification of 5.3.1. |
| Edit menu/shortcut session control | A supported server without `session_state` had disabled commands with no explanation; start/stop actions also lacked capability tooltips. | Add explanation for missing state and propagate existing capability reasons for Start/Stop. Session action handler already checks observed state; backend checks feature. |
| Category creation / editing | Creation inferred share-limit support from existing definitions, so an empty modern category list disabled valid options. Alternate direct creation could submit unsupported share parameters to 5.2.x, which ignores them. | Independent CategoryShareLimits capability at 5.3.0 with API boundary, use supported defaults on creation, require observed configured fields on edit, gate writes at dispatch. Pinned 5.2.4 and 5.3.0 controller boundary is in contract-ledger.json. |

New tests: `incompatibleApiAndProvisionalLegacyWarning`, `categoryShareLimitsAtCreationBoundary`, plus all 68 rows of `lockedReleaseCapabilityPolicy`. The category test checks native controls, exact request form and no prohibited request; it does not emulate actual daemon storage enforcement. No real-server tests in this checkpoint.

## Audit checklist, with explicit remaining work

| Area | Evidence already available | Remaining final review |
|---|---|---|
| Connection, authentication, version discovery, warnings | Connection/app/session reviews, new generation and warning tests | malformed/contradictory identities, old server login routing and real session lifecycle |
| Main sync, table, status bar and statistics | main-sync, torrent serializer and metric reviews; registered full/delta and state tests | missing/null data, real populated snapshots, RID recovery and every telemetry unit/build condition |
| Transfer/session commands and torrent management | torrent-controls matrix; baseline inventory confirms force start, recheck, delete, priority, location, category, auto management, super seeding, toggles and rate setters exist in all 68 locked releases | exact backend semantics, every alternate GUI dispatch and queue-state/selection restrictions; presence alone does not certify writes |
| Sidebar and categories/tags | category/identity/share reviews, new share-create boundary | all category inheritance and tag operations, full replacement scope |
| General, trackers, peers, HTTP sources, content | detail matrix and simulated GUI tests | each read/mutation, metadata absence, private restrictions, stale selection, alternate dispatch, backend/build conditions |
| Add Torrent and metadata | consolidated addition and metadata reviews | actual old URL/magnet/file behavior, defaults, duplicate handling and cancellation; new Phase 4 workflow stays deferred |
| Preferences and filesystem | preference inventory, path and filesystem/status review | per-field semantics, unsupported UI controls, build-dependent settings, unsafe sparse writes, permission failures |
| RSS/log/cookies/creator | RSS/log/cookie/creator review | field validation, unavailable controls, real task lifecycle, cancellation/readback |
| Future Search, metadata and retrieval | lexical release/action inventory | complete source contract review and implement during designated phases; do not claim these are client-supported |
| Raw piece hashes and complete tag-set replacement | route-equivalence-review.json | explicit API-only client gaps; user-approved deferral to final parity review |

The existing adjacent action comparison covers all 67 pairs; the contract-ledger's adjacent semantic status remains partial/unreviewed as recorded. Do not mark all pairs semantically complete based on this pass.

## Final audit continuation — context-menu flag dispatch

The existing Torrent Options dialog guards unavailable flags, but the transfer-list menu independently interpreted missing or malformed `auto_tmm`, `super_seeding`, `seq_dl` and `f_l_piece_prio` as false. On mixed selections it could also toggle only the known subset. Keep the actions visible in their normal contexts, disable them with an explanation whenever any selected value is not a JSON boolean, and revalidate the entire selection at dispatch (including after the Auto TMM relocation warning). Explicit false remains editable. The real context-menu workflow `missingRemoteFlagsDisableContextActionsForWholeSelection` covers missing, null and malformed flags and ensures disabled actions do not emit commands. Existing positive/mixed-state workflows remain registered. The authenticated `automaticTorrentManagementRequiresUserConsent` workflow also rejects missing Auto TMM state before testing explicit false, cancel, consent and disable. Both Linux and Windows CI passed on PR #174. This is simulated GUI evidence, not live daemon certification; other mode dispatch paths still need authenticated coverage.

Scope decision (user-approved 2026-12-02): defer raw piece-hash export and complete tag-set replacement to the final parity review. Neither blocks this compatibility checkpoint or daemon testing. Existing piece graphs and ordinary native tag editing are not equivalent to these endpoints; retain both as explicit client gaps, not server limitations or implemented features. No claim of atomicity for tag replacement.

## Final audit continuation — double-click dispatch

The toolbar, menu and queue context routes share selected-server QAction handlers; queue visibility/enabling requires observed queueing and at least one incomplete selection. Sidebar group operations use their owning active, full-sync server. The double-click shortcut was a separate path that treated missing progress as an incomplete torrent and unrecognized state as running. Require valid reported progress, the clicked row's current selected identity, and a recognized paused/stopped or active state before dispatching the configured toggle. Do not send a command when these prerequisites are absent. The authenticated `doubleClickRequiresKnownTorrentProgressAndState` workflow covers missing/malformed progress, unknown state, valid stop/start and exact legacy versus modern endpoint choice. Both Linux and Windows CI passed on PR #175.

Reviewed paths are not a substitute for the remaining historical parameter/response and real-daemon checks in the table above.

## Historical controller parameter review — common torrent operations

Reopened all 31 distinct torrent controller blobs identified by `torrent-share-write-review.json`, verified each returned blob SHA against that file, and compared 16 existing action bodies across all 68 pinned releases. The exact release-to-controller mapping is retained in that machine-readable review. The common request parameters for sequential/first-last toggles, super seeding, force start, deletion, the four queue operations, Auto TMM, recheck, category assign/create/remove, and both rate setters are unchanged (category creation gains options as already documented). The queue methods all reject disabled queueing; the rate controllers all convert zero to the unlimited sentinel -1. Both force-start and deletion retain their explicit boolean parameter despite changes in backend enum and identity types. Modern controllers explicitly set an empty result beginning at 5.2.0; this is not by itself proof of identical HTTP status across dispatcher versions. Existing authenticated workflows cover route dispatch, rate writes, category handling and selection; backend/readback and intermediate dispatch behavior still need validation.

A concrete category-name contract difference was confirmed at 4.2.1 (commit `118af03534e5ded6d3c8323b5dbeeff57b177193`, torrentscontroller.cpp 1023–1068) versus 4.2.2 (`3c17ad566c94a92b6beefae119db3da5cb26456e`, same lines). Assignment, creation and editing trim names before 4.2.2. Addition also trims the category at both the 4.1.0 and 4.2.1 boundaries, and preserves it at 4.2.2 (line 547); guard the addition override conservatively using the same release capability. Do not silently select or create a different category, especially not an empty/reset category. Reject names that would be altered, including on unknown contracts; allow internal spaces, intentional reset and exact names on newer known releases. Add dialog validation and direct dispatch checks, with an authenticated adjacent-boundary request test and the 68-release capability matrix. CI pending. This is controller-level evidence, not a complete transitive backend audit.

## Planned live-daemon acceptance session (separate from CTest)

Use disposable profiles and isolated loopback/storage, never production torrents or credentials. Record daemon version and immutable release, Web API, Qt/libtorrent build, platform, test case, sanitized request/response, observed state, cleanup, pass/fail/blocker. Start with 4.1.0 and 5.3.1, include 5.1.4, 5.2.x, 4.3.9 and 4.6.7 where feasible. Exercise authenticated connect/logout/reconnect, populated sync and deltas, selected-torrent operations with synthetic data, categories, tags, historical preferences preservation (4.1.0 RSS and tracker fields), supported/disabled controls, session/alternative speed modes, and two simultaneous servers. Check the exact pre/post state before any mutation; never treat an HTTP success alone as verified state. Confirm unsupported commands are not sent and document build-dependent restrictions. Capture any blockers explicitly; do not promote 4.1.0 to official support before verification and user acceptance.
