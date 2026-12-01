# Phase 3A checkpoint 6 — release/action matrix and corrections

The pinned inventory covers 68 stable releases and 135 distinct historical actions, including removed actions. Generate the complete action-level matrix with `python tools/compatibility/release_matrix.py` or query a single release with `--release 4.1.0`. The matrix is checked under the existing CTest evidence target. It joins the release lock, adjacent action deltas and explicit route classifications; it is not a second manually maintained release list.

Source presence is lexical controller inventory evidence, not proof of valid parameters, response semantics, platform restrictions or native workflow interoperability. Route identification is likewise not certification. The existing subsystem reviews and contract ledger remain authoritative for specific source findings; the release matrix explicitly leaves semantic certification open. Unrouted, future-phase and excluded actions are distinguished from server absence. The no-separate-route-equivalent-or-review classification requires checking whether a separate workflow is needed rather than assuming parity.

Corrections in this checkpoint:
- 4.1.0 uses four historical RSS keys and unconditionally writes all four. Normalize reads to canonical keys and preserve them together with legacy automatic-tracker settings on sparse writes; reject malformed or incomplete snapshots. This preservation is non-atomic against concurrent external writers.
- API-key rotation/deletion is introduced in 5.2.0. Both native controls and alternate dispatch enforce the per-session capability; persistent controls remain visible.
- Extend the all-release capability policy test to the RSS, cookie, creator, Add Torrent and historical response boundaries added during previous checkpoints. Test adjacent 4.1.0/4.1.1 RSS wire contracts and API-key dispatch on old and supported servers.

Remaining before sign-off: resolve outstanding route equivalence and any existing GUI/alternate dispatch gaps; complete field and backend semantic review, verify the full Linux/Windows CTest results, run representative actual daemons including 4.1.0 and 5.3.1, and document verified support rather than promoting the inventory to a compatibility guarantee.
