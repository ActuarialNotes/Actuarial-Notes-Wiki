#!/usr/bin/env python3
"""
weekly_update.py — the counting half of Updates, the weekly public post
(docs/updates.md).

    python3 scripts/weekly_update.py count [--week 2026-12-21]
        Count what changed in the study notes that week and write
        Updates/<Monday>.json. Writes the post's skeleton, Updates/<Monday>.md,
        when there isn't one; never touches a post that exists.
    python3 scripts/weekly_update.py facts [--week 2026-12-21]
        Print what the post is written from: each serious correction's finding
        and fix, and the week's merged commits that touched the app.
    python3 scripts/weekly_update.py check
        Hold every post to its shape (CI).

The week runs Monday to Sunday and is named by its Monday. Corrections and
checks are read from the `.verify/` logs by the date on each entry; additions
are the files main has at the end of the week and didn't have at its start, so
the clone must reach back that far. Nothing here is estimated: a clone too
shallow to say what was added is an error, not a smaller number.

Stdlib only. Tests: scripts/test_weekly_update.py.
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from collections import Counter
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from verify_lib import REPO_ROOT, VERIFY_DIR, VerificationLog, is_syllabus_page, parse_log, split_frontmatter  # noqa: E402

UPDATES_DIR = REPO_ROOT / "Updates"
SERIOUS = ("critical", "major")
#: A nit (a comma, a link's display text) is fixed and logged, but is no correction to tell a reader about.
COUNTED = (*SERIOUS, "minor")
RANK = {"critical": 0, "major": 1, "minor": 2}
KINDS = ("questions", "concepts", "readings", "syllabuses")
SECTIONS = ("Introduction", "Lead", "In the app", "Corrected")

SKELETON = """---
title: ""
summary: ""
---

## Introduction

<!-- Yours. The post isn't public until something is written here. -->

## Lead

## In the app

## Corrected
"""


def kind_of(path: str) -> str | None:
    """Which of the post's four kinds a vault path is, or None for anything else."""
    if not path.endswith(".md"):
        return None
    top = path.split("/")[0]
    if top == "questions":
        return "questions"
    if top == "Concepts":
        return "concepts"
    if top == "Resources":
        return "readings"
    return "syllabuses" if "/" not in path and is_syllabus_page(path) else None


def monday(day: date) -> date:
    return day - timedelta(days=day.weekday())


def bank_folder(page: str) -> str:
    """The question bank a syllabus page's questions are filed in: `Exam GI-101 (SOA)` → `exam-gi-101`."""
    code = re.sub(r" \((?:SOA|CAS|CIA)\)$", "", page).removeprefix("Exam ").lower()
    return "exam-" + {"p-1": "p", "fm-2": "fm"}.get(code, code)


def page_links(markdown: str) -> set[str]:
    """The names a page's wiki links point at, without heading or display text."""
    found = re.findall(r"\[\[([^\]]+)\]\]", markdown)
    return {re.split(r"\\?\||#", link)[0].strip().split("/")[-1] for link in found}


def exams_of(path: str, syllabuses: dict[str, set[str]]) -> list[str]:
    """The syllabus pages a file belongs to: its bank's, itself, or those that link it."""
    parts = path.split("/")
    name = parts[-1][:-3]
    if parts[0] == "questions":
        return [page for page in syllabuses if bank_folder(page) == parts[1]]
    if len(parts) == 1:
        return [name] if name in syllabuses else []
    return [page for page, links in syllabuses.items() if name in links]


def count_week(
    logs: list[VerificationLog],
    before: set[str],
    after: set[str],
    syllabuses: dict[str, set[str]],
    first: str,
    last: str,
    renamed: frozenset[str] = frozenset(),
) -> dict:
    """The week's figures. Pure: the logs, the files at each end and each syllabus's links."""
    corrected: dict[str, str] = {}
    checked: set[str] = set()
    for log in logs:
        if not kind_of(log.target) or log.target not in after:
            continue
        findings = {e.entry_id: e.fields.get("severity", "") for e in log.entries if e.fields.get("entry_type") == "finding"}
        for entry in log.entries:
            if not first <= entry.fields.get("date", "")[:10] <= last:
                continue
            if entry.fields.get("status_set") == "verified":
                checked.add(log.target)
            # Only a page readers already had can have been corrected for them.
            if entry.fields.get("entry_type") != "resolution" or entry.fields.get("status") != "resolved" or log.target not in before:
                continue
            severity = findings.get(entry.fields.get("resolves", ""), "")
            if severity in COUNTED and RANK[severity] < RANK.get(corrected.get(log.target, ""), 9):
                corrected[log.target] = severity

    added = {p for p in after - before - renamed if kind_of(p) and kind_of(p) != "syllabuses"}

    def tally(paths) -> dict[str, int]:
        counts = Counter(kind_of(p) for p in paths)
        return {k: counts[k] for k in KINDS if counts[k]}

    by_exam: dict[str, dict[str, set[str]]] = {}
    for label, paths in (("added", added), ("checked", checked)):
        for path in paths:
            for exam in exams_of(path, syllabuses):
                by_exam.setdefault(exam, {"added": set(), "checked": set()})[label].add(path)

    return {
        "week": first,
        "through": last,
        "corrected": [
            {"path": p, "severity": corrected[p], "exams": sorted(exams_of(p, syllabuses))}
            for p in sorted(corrected, key=lambda p: (RANK[corrected[p]], KINDS.index("concepts") if kind_of(p) == "concepts" else 9, p))
        ],
        "added": tally(added),
        "checked": tally(checked),
        "checkedNew": len(checked & added),
        "exams": {e: {"added": tally(v["added"]), "checked": tally(v["checked"])} for e, v in sorted(by_exam.items())},
    }


# ─── git ──────────────────────────────────────────────────────────────────────


def git(*args: str) -> str:
    run = subprocess.run(["git", "-C", str(REPO_ROOT), "-c", "core.quotePath=false", *args], capture_output=True, text=True)
    if run.returncode:
        raise SystemExit(f"git {' '.join(args[:2])}: {run.stderr.strip()}")
    return run.stdout


def commit_before(day: date, ref: str) -> str:
    """The last commit on `ref`'s own line before `day` began (UTC)."""
    found = git("rev-list", "-1", "--first-parent", f"--before={day.isoformat()}T00:00:00+00:00", ref).strip()
    if not found:
        raise SystemExit(
            f"This clone has no commit on {ref} before {day}. Run: git fetch --shallow-since={day - timedelta(days=7)} origin main"
        )
    return found


def files_at(ref: str) -> set[str]:
    return {f for f in git("ls-tree", "-r", "--name-only", ref).split("\n") if f}


def renamed_between(base: str, end: str) -> frozenset[str]:
    """New names of files that only moved: a move is no addition."""
    out = git("diff", "-M90%", "--diff-filter=R", "--name-only", base, end, "--", "Concepts", "Resources", "questions")
    return frozenset(f for f in out.split("\n") if f)


def week_range(week: date, ref: str) -> tuple[str, str]:
    base = commit_before(week, ref)
    end = commit_before(week + timedelta(days=7), ref)
    return base, end


def logs_at_head() -> list[VerificationLog]:
    return [
        parse_log(p.read_text(encoding="utf-8"), p)
        for p in sorted(VERIFY_DIR.rglob("*.md"))
        if "_runs" not in p.parts and p.name != "README.md"
    ]


def syllabus_links() -> dict[str, set[str]]:
    return {p.stem: page_links(p.read_text(encoding="utf-8")) for p in sorted(REPO_ROOT.glob("*.md")) if is_syllabus_page(p.name)}


# ─── commands ─────────────────────────────────────────────────────────────────


def cmd_count(week: date, ref: str, today: date) -> int:
    base, end = week_range(week, ref)
    last = min(week + timedelta(days=6), today)
    data = count_week(logs_at_head(), files_at(base), files_at(end), syllabus_links(), week.isoformat(), last.isoformat(), renamed_between(base, end))
    UPDATES_DIR.mkdir(exist_ok=True)
    (UPDATES_DIR / f"{week}.json").write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    post = UPDATES_DIR / f"{week}.md"
    if not post.exists():
        post.write_text(SKELETON, encoding="utf-8")
        print(f"wrote {post.relative_to(REPO_ROOT)}")
    serious = sum(c["severity"] in SERIOUS for c in data["corrected"])
    print(f"{week}: {len(data['corrected'])} corrected ({serious} serious), {sum(data['added'].values())} added, {sum(data['checked'].values())} fact checked")
    if last < week + timedelta(days=6):
        print(f"The week isn't over: counted through {last}. Count it again on {week + timedelta(days=7)}.")
    return 0


def cmd_facts(week: date, ref: str) -> int:
    path = UPDATES_DIR / f"{week}.json"
    if not path.exists():
        raise SystemExit(f"No {path.name}: run count first.")
    data = json.loads(path.read_text(encoding="utf-8"))
    base, end = week_range(week, ref)
    print(f"# Serious corrections ({data['week']} to {data['through']})\n")
    print(f"Read each page's change with: git diff {base[:10]} {end[:10]} -- <path>\n")
    logs = {log.target: log for log in logs_at_head()}
    for item in data["corrected"]:
        if item["severity"] not in SERIOUS:
            continue
        print(f"## {item['path']} ({item['severity']}; {', '.join(item['exams'][:4]) or 'on no syllabus'})")
        entries = logs[item["path"]].entries
        findings = {e.entry_id: e for e in entries if e.fields.get("entry_type") == "finding"}
        for entry in entries:
            if entry.fields.get("entry_type") != "resolution" or not data["week"] <= entry.fields.get("date", "")[:10] <= data["through"]:
                continue
            finding = findings.get(entry.fields.get("resolves", ""))
            if finding and finding.fields.get("severity") in SERIOUS:
                print(f"- finding: {finding.title}\n  claim: {finding.fields.get('claim', '')}\n  evidence: {finding.fields.get('evidence', '')}\n  fix: {entry.fields.get('note', '')}")
        print()
    print("# Commits that touched the app\n")
    print(git("log", "--no-merges", "--format=- %s", f"{base}..{end}", "--", "quiz/src/pages", "quiz/src/components", "quiz/src/lib", "quiz/api", "supabase/functions"))
    return 0


def post_problems(name: str, text: str, data: dict | None) -> list[str]:
    """What is wrong with one post. Pure."""
    problems: list[str] = []
    try:
        if date.fromisoformat(name).weekday() != 0:
            problems.append("a post is named by the week's Monday")
    except ValueError:
        problems.append("a post is named by a date, like 2026-12-21.md")
    front, body = split_frontmatter(text)
    if front is None:
        problems.append("no frontmatter")
        front = ""
    fields = dict(re.findall(r"(?m)^(\w+):[ \t]*(.*)$", front))
    sections = split_sections(body)
    for heading in sections:
        if heading not in SECTIONS:
            problems.append(f"unknown section “{heading}”")
    if data is None:
        problems.append("no counts beside it: run weekly_update.py count")
        data = {"corrected": []}
    counted = {c["path"] for c in data["corrected"]}
    for block in re.split(r"(?m)^### ", sections.get("Corrected", ""))[1:]:
        path = block.split("\n", 1)[0].strip()
        if path not in counted:
            problems.append(f"{path} isn’t among the week’s corrections")
        for label in ("Before", "Now"):
            if not re.search(rf"(?m)^- {label}: \S", block):
                problems.append(f"{path} has no “{label}” line")
    if is_live(text):
        for key in ("title", "summary"):
            if not fields.get(key, "").strip().strip('"'):
                problems.append(f"a public post needs a {key}")
        if data.get("through") and name and data["through"] < (date.fromisoformat(name) + timedelta(days=6)).isoformat():
            problems.append(f"counted only through {data['through']}: count the whole week before it goes up")
    return problems


def split_sections(body: str) -> dict[str, str]:
    parts = re.split(r"(?m)^## (.+)$", re.sub(r"(?s)<!--.*?-->", "", body))
    return {h.strip(): text.strip() for h, text in zip(parts[1::2], parts[2::2])}


def is_live(text: str) -> bool:
    """A post is public once the maintainer has written its introduction."""
    return bool(split_sections(split_frontmatter(text)[1]).get("Introduction"))


def cmd_check() -> int:
    failed = 0
    posts = sorted(UPDATES_DIR.glob("*.md"))
    for path in posts:
        counts = path.with_suffix(".json")
        text = path.read_text(encoding="utf-8")
        data = json.loads(counts.read_text(encoding="utf-8")) if counts.exists() else None
        for problem in post_problems(path.stem, text, data):
            failed += 1
            print(f"Updates/{path.name}: {problem}")
    if not failed:
        print(f"{len(posts)} posts, {sum(is_live(p.read_text(encoding='utf-8')) for p in posts)} public")
    return 1 if failed else 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Count and check the weekly Updates post (docs/updates.md)")
    parser.add_argument("command", choices=("count", "facts", "check"))
    parser.add_argument("--week", help="any day in the week (default: last week)")
    parser.add_argument("--ref", default="origin/main")
    args = parser.parse_args(argv)
    if args.command == "check":
        return cmd_check()
    today = datetime.now(timezone.utc).date()
    week = monday(date.fromisoformat(args.week) if args.week else today - timedelta(days=7))
    return cmd_count(week, args.ref, today) if args.command == "count" else cmd_facts(week, args.ref)


if __name__ == "__main__":
    raise SystemExit(main())
