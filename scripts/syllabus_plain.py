#!/usr/bin/env python3
"""syllabus_plain.py — the phrases an exam page leaves plain, on purpose.

The syllabus linker (`syllabus_write.Linker`) links every noun phrase its
chunker finds, and the lint asks for a note on any it finds unlinked. A chunker
can't tell "first portion" or "module introduces" from a concept, so a person
reads the page, links what names a concept (to the page that should exist if
none does) and leaves the rest plain. `scripts/syllabus_plain.json` records
those plain phrases per exam, so the lint stops asking and a re-render leaves
them alone (docs/syllabus-pipeline.md, "Curating the links").

Usage:
    python3 scripts/syllabus_plain.py list "Exam ACIA-M1 (CIA).md"    # what the lint would ask about
    python3 scripts/syllabus_plain.py record "Exam ACIA-M1 (CIA).md"  # record them as read and plain

`record` replaces the exam's entry with what the page leaves plain now, so a
phrase a person later links drops out of the list. Stdlib only.
"""

from __future__ import annotations

import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import syllabus_lib as sl  # noqa: E402
import syllabus_lint  # noqa: E402
import syllabus_write  # noqa: E402
import vault_links as vl  # noqa: E402


def unlinked(rel: str, vault: vl.Vault, exam: dict) -> list[tuple[int, str]]:
    """(line, phrase) for every noun phrase the lint would ask for a note on,
    ignoring the exam's current entry in syllabus_plain.json."""
    page = sl.parse_exam_page(os.path.join(vl.REPO_ROOT, rel))
    report = syllabus_lint.Report()
    syllabus_write._PLAIN = {}       # the lint's linker reads the table through this
    try:
        syllabus_lint._lint_links(rel, page, vault, report, report.warn, exam)
    finally:
        syllabus_write._PLAIN = None
    out = []
    for _, _, line, code, msg in report.items:
        if code == "unlinked-noun":
            out += [(line, p) for p in msg.split(": ", 1)[1].strip("`").split("`, `")]
    return out


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("command", choices=("list", "record"))
    ap.add_argument("pages", nargs="+")
    args = ap.parse_args(argv)
    vault = vl.Vault(vl.REPO_ROOT)
    catalog = vl.load_catalog()
    with open(sl.PLAIN_PATH, encoding="utf-8") as fh:
        data = json.load(fh)
    for p in args.pages:
        rel = os.path.basename(p)
        exam = vl.exam_for_page(rel, catalog)
        if exam is None:
            print(f"{rel}: not in scripts/exam_catalog.json", file=sys.stderr)
            return 1
        found = unlinked(rel, vault, exam)
        if args.command == "list":
            for line, phrase in found:
                print(f"{rel}:{line}: {phrase}")
            continue
        phrases = sorted({vl.normalize_term(ph) for _, ph in found})
        if phrases:
            data["exams"][exam["wiki_id"]] = phrases
        else:
            data["exams"].pop(exam["wiki_id"], None)
        print(f"{rel}: {len(phrases)} plain phrase(s) recorded")
    if args.command == "record":
        data["exams"] = dict(sorted(data["exams"].items()))
        with open(sl.PLAIN_PATH, "w", encoding="utf-8") as fh:
            json.dump(data, fh, indent=2, ensure_ascii=False)
            fh.write("\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
