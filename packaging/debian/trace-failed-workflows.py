#!/usr/bin/env python3
"""On a failing CI build, collect representative native CTest backtraces."""
import json
import os
import pathlib
import subprocess
import sys

build = pathlib.Path(sys.argv[1]).resolve()
failed = {
    line.split(":", 1)[1].strip()
    for line in (build / "Testing/Temporary/LastTestsFailed.log").read_text().splitlines()
    if ":" in line
}
listing = json.loads(subprocess.check_output(
    ["ctest", "--test-dir", str(build), "--show-only=json-v1"], text=True
))
# All failing workflows remain fatal. Limit diagnostics to three representative
# native executable invocations rather than running the entire suite again.
count = 0
for test in listing["tests"]:
    cmd = test.get("command", [])
    if test["name"] not in failed or not cmd or pathlib.Path(cmd[0]).name != "qbittorrent_remote_tests":
        continue
    props = {p["name"]: p["value"] for p in test.get("properties", [])}
    env = dict(os.environ, QT_QPA_PLATFORM="offscreen", LC_ALL="C.UTF-8")
    for item in props.get("ENVIRONMENT", []):
        key, _, value = item.partition("=")
        env[key] = value
    print(f"\n=== Native failure backtrace: {test['name']} ===", flush=True)
    try:
        subprocess.run(
            ["gdb", "--batch", "--nx", "-ex", "set pagination off",
             "-ex", "set disable-randomization off",
             "-ex", "handle SIGSEGV stop print nopass",
             "-ex", "run", "-ex", "thread apply all bt 20", "--args", *cmd],
            cwd=props.get("WORKING_DIRECTORY", str(build)), env=env, timeout=100,
            check=False,
        )
    except subprocess.TimeoutExpired:
        print("Backtrace timed out", flush=True)
    count += 1
    if count == 3:
        break
