# Phase 3A.8 — Final GUI and dispatch audit, initial pass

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
| Raw piece hashes and complete tag-set replacement | route-equivalence-review.json | explicit API-only client gaps; final scope decision still open |

The existing adjacent action comparison covers all 67 pairs; the contract-ledger's adjacent semantic status remains partial/unreviewed as recorded. Do not mark all pairs semantically complete based on this pass.

## Planned live-daemon acceptance session (separate from CTest)

Use disposable profiles and isolated loopback/storage, never production torrents or credentials. Record daemon version and immutable release, Web API, Qt/libtorrent build, platform, test case, sanitized request/response, observed state, cleanup, pass/fail/blocker. Start with 4.1.0 and 5.3.1, include 5.1.4, 5.2.x, 4.3.9 and 4.6.7 where feasible. Exercise authenticated connect/logout/reconnect, populated sync and deltas, selected-torrent operations with synthetic data, categories, tags, historical preferences preservation (4.1.0 RSS and tracker fields), supported/disabled controls, session/alternative speed modes, and two simultaneous servers. Check the exact pre/post state before any mutation; never treat an HTTP success alone as verified state. Confirm unsupported commands are not sent and document build-dependent restrictions. Capture any blockers explicitly; do not promote 4.1.0 to official support before verification and user acceptance.
