"""Conservative CI scope classification for the exact checked-out revision."""
import json
import os
import re
import subprocess
from pathlib import Path

AUDIT_FILES = {
    "docs/compatibility-audit.md",
    "docs/compatibility/contract-ledger.json",
    "docs/compatibility/action-history.json",
    "tools/compatibility/inventory.py",
    "tools/compatibility/summarize_inventory.py",
    "tools/compatibility/capture_baseline.py",
    "tools/compatibility/test_inventory.py",
    "tools/compatibility/test_evidence.py",
}
AUDIT_PATTERNS = (
    re.compile(r"docs/compatibility/[a-z0-9-]+-review\.json"),
    re.compile(r"docs/compatibility/evidence/[a-z0-9.-]+\.json"),
)
SHA = re.compile(r"[0-9a-f]{40}")


def git(*args, cwd):
    # MSYS2's minimal PATH intentionally excludes the runner's native Git.
    executable = os.environ.get("QBT_REMOTE_GIT_EXECUTABLE") or "git"
    return subprocess.check_output([executable, *args], cwd=cwd, stderr=subprocess.DEVNULL)


def classify(event_name, event, cwd):
    """Return (audit_only, reason). Missing or ambiguous evidence means full CI."""
    try:
        if event_name == "pull_request":
            base = event["pull_request"]["base"]["sha"]
        elif event_name == "push" and not event.get("forced", False):
            base = event["before"]
        else:
            return False, "manual or unsupported event"
        if not isinstance(base, str) or not SHA.fullmatch(base) or base == "0" * 40:
            return False, "invalid base"
        head = git("rev-parse", "HEAD", cwd=cwd).decode("ascii").strip()
        # On PRs compare the actual tested merge tree to its exact base.
        # For shallow or multi-commit pushes, uncertain ancestry takes full CI.
        if event_name == "pull_request":
            if git("rev-parse", "HEAD^1", cwd=cwd).decode("ascii").strip() != base:
                return False, "checkout does not match PR base"
        else:
            if head != event.get("after"):
                return False, "checkout does not match push"
            git("merge-base", "--is-ancestor", base, head, cwd=cwd)
        diff = git("diff", "--raw", "-z", "--no-renames", base, head, "--", cwd=cwd)
        if not diff:
            return False, "empty diff"
        fields = diff.split(b"\0")
        if fields.pop() != b"" or len(fields) % 2:
            return False, "unexpected diff format"
        for header, raw_path in zip(fields[::2], fields[1::2]):
            old_mode, new_mode, _old, _new, status = header.decode("ascii").split()
            path = raw_path.decode("utf-8")
            if (status not in ("A", "M") or new_mode != "100644"
                    or old_mode not in (":000000", ":100644")):
                return False, "deletion, rename, type or mode change"
            if path not in AUDIT_FILES and not any(p.fullmatch(path) for p in AUDIT_PATTERNS):
                return False, "non-audit path: " + path
        return True, "only allowlisted audit evidence and tooling changed"
    except (OSError, subprocess.SubprocessError, ValueError, KeyError, TypeError):
        return False, "unable to verify revision or diff"


def main():
    try:
        event = json.loads(Path(os.environ["GITHUB_EVENT_PATH"]).read_text(encoding="utf-8"))
        audit_only, reason = classify(os.environ["GITHUB_EVENT_NAME"], event, Path.cwd())
    except (OSError, ValueError, KeyError):
        audit_only, reason = False, "event unavailable"
    print(f"CI scope: {'audit-only' if audit_only else 'full'} ({reason!r})")
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
        output.write(f"audit_only={'true' if audit_only else 'false'}\n")


if __name__ == "__main__":
    main()
