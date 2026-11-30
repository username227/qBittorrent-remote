"""Exercise CI scope using real Git trees, not a synthetic changed-file list."""
import os
import shutil
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from ci_scope import classify, git


class ScopeTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.git("init", "-q")
        self.git("config", "user.email", "ci@example.invalid")
        self.git("config", "user.name", "CI fixture")
        self.write("src/main.cpp")
        self.write("docs/compatibility/old-review.json")
        self.base = self.commit()

    def git(self, *args):
        return git(*args, cwd=self.root).decode().strip()

    def write(self, path, contents="fixture"):
        file = self.root / path
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(contents, encoding="utf-8")

    def commit(self):
        self.git("add", "-A")
        self.git("commit", "-qm", "fixture")
        return self.git("rev-parse", "HEAD")

    def check_pr(self, expected):
        self.assertEqual(classify("pull_request", {"pull_request": {"base": {"sha": self.base}}},
                                  self.root)[0], expected)

    def test_audit_only_pr_and_push(self):
        self.write("docs/compatibility/new-review.json")
        self.write("tools/compatibility/test_evidence.py")
        head = self.commit()
        self.check_pr(True)
        self.assertTrue(classify("push", {"before": self.base, "after": head}, self.root)[0])
        self.assertFalse(classify("push", {"before": self.base, "after": head, "forced": True},
                                  self.root)[0])

    def test_explicit_git_path_without_path_lookup(self):
        executable = os.environ.get("QBT_REMOTE_GIT_EXECUTABLE") or shutil.which("git")
        self.assertTrue(executable, "Git executable is required")
        with patch.dict(os.environ, {"QBT_REMOTE_GIT_EXECUTABLE": str(Path(executable).resolve()),
                                     "PATH": ""}):
            self.assertEqual(self.git("rev-parse", "HEAD"), self.base)

    def test_mixed_source_and_evidence(self):
        self.write("docs/compatibility/new-review.json")
        self.write("src/main.cpp", "changed")
        self.commit()
        self.check_pr(False)

    def test_release_lock_requires_full_ci(self):
        self.write("docs/compatibility/releases.lock.json")
        self.commit()
        self.check_pr(False)

    def test_build_and_packaging_require_full_ci(self):
        for path in ("CMakeLists.txt", "packaging/windows/build-installer.sh",
                     ".github/workflows/windows-installer.yml", "tests/test_connection_workflow.cpp"):
            with self.subTest(path=path):
                self.write(path)
                self.commit()
                self.check_pr(False)
                self.git("reset", "--hard", self.base)

    def test_delete_or_rename_requires_full_ci(self):
        self.git("mv", "docs/compatibility/old-review.json", "docs/compatibility/new-review.json")
        self.commit()
        self.check_pr(False)

    def test_unverified_events_require_full_ci(self):
        self.write("docs/compatibility/new-review.json")
        self.commit()
        for event_name, event in (("workflow_dispatch", {}), ("push", {}),
                                  ("push", {"before": "0" * 40}),
                                  ("pull_request", {"pull_request": {"base": {"sha": "a" * 40}}})):
            self.assertFalse(classify(event_name, event, self.root)[0])


if __name__ == "__main__":
    unittest.main()
