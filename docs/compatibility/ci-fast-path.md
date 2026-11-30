# Compatibility audit CI fast path

Both existing CI jobs always configure and run the offline CTest suite
with the audit preset (no C++ compiler, Qt or installer needed).
Only an exact, verified checkout diff containing exclusively allowlisted
audit evidence/tooling additions or regular-file modifications can skip
the native build. The compiled releases.lock.json, build scripts,
workflow changes, application source, packaging, native tests, deletions,
renames and unfamiliar paths require full native CI. A manual Windows
workflow dispatch always builds and tests the installer. Shallow history
or ambiguous comparisons conservatively fall back to full CI.

PRs compare the actual checked-out merge tree with its recorded base;
pushes compare the checked-out revision with the event's before SHA.
Normal single squash merges can use the fast path, while unverifiable
multi-commit pushes use full CI.

Local offline validation:
```sh
cmake --preset audit
ctest --preset audit --no-tests=error
```

This validates the evidence and CI classification, not GUI or remote
protocol behavior. Full builds retain their previous native workflow
and installer tests. Existing CI job names are unchanged.
