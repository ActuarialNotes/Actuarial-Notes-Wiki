"""CLAUDE.md stays a short index, and every .claude/rules file can load.

A rule whose `paths:` match nothing never loads, and nothing says so.
"""
import glob
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RULES = sorted((ROOT / ".claude" / "rules").glob("*.md"))
INDEX = (ROOT / "CLAUDE.md").read_text(encoding="utf-8")
MAX_LINES = 200


def expand(pattern):
    m = re.search(r"\{([^{}]*)\}", pattern)
    if not m:
        return [pattern]
    return [p for o in m[1].split(",") for p in expand(pattern[:m.start()] + o + pattern[m.end():])]


def rule_paths(text):
    head = re.match(r"---\npaths:\n((?:  - \"[^\"\n]+\"\n)+)---\n", text)
    return re.findall(r'"([^"]+)"', head[1]) if head else []


def matches(pattern):
    return any(True for _ in glob.iglob(str(ROOT / pattern), recursive=True))


class ClaudeRules(unittest.TestCase):
    def test_index_is_short(self):
        self.assertLess(len(INDEX.splitlines()), MAX_LINES,
                        "CLAUDE.md loads in every session: put this in the area's .claude/rules file")

    def test_every_rule_can_load(self):
        for rule in RULES:
            paths = rule_paths(rule.read_text(encoding="utf-8"))
            with self.subTest(rule=rule.name):
                self.assertTrue(paths, "no paths: list, so it would load in every session")
                self.assertEqual([p for p in paths if not any(matches(x) for x in expand(p))], [])

    def test_index_names_every_rule_and_doc(self):
        table = INDEX.split("## Where each area is written down")[1].split("\n## ")[0]
        rows = [r.split("|") for r in table.splitlines() if r.startswith("| ")][1:]
        named = {n for r in rows for n in re.findall(r"`([a-z-]+)`", r[2])}
        self.assertEqual(named, {r.stem for r in RULES})
        docs = {n for r in rows for n in re.findall(r"[a-z][a-z0-9-]{2,}", r[3])}
        self.assertEqual([d for d in sorted(docs) if not (ROOT / "docs" / f"{d}.md").exists()], [])


if __name__ == "__main__":
    unittest.main()
