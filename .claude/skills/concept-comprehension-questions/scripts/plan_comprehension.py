#!/usr/bin/env python3
"""Plan an exam's comprehension questions: one row per syllabus concept.

    python3 .claude/skills/concept-comprehension-questions/scripts/plan_comprehension.py \
        "Exam FM-2 (SOA).md" questions/exam-fm fm [--json]

For each concept the exam page links (in syllabus order, under the first
learning objective that names it) it prints the objective, how many
comprehension questions the bank already holds on it (`kind: comprehension`
whose `topic` is the concept), the three ids to write the missing ones under,
and the parked comprehension check to start from where one exists.
Standard library only.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))
PER_CONCEPT = 3


def objectives(exam_page):
    """[(objective title, [concept names in order])] from the page's `[!example]` callouts."""
    out = []
    for line in open(exam_page, encoding="utf-8"):
        m = re.match(r">\s*\[!example\][-+]?\s*(.+?)\s*(\{[^}]*\})?\s*$", line)
        if m:
            out.append((m.group(1).strip(), []))
        elif line.startswith(">") and out:
            out[-1][1].extend(n.strip() for n in re.findall(r"\[\[([^\]|#]+)", line))
    return out


def frontmatter(path):
    text = open(path, encoding="utf-8").read()
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    return m.group(1) if m else ""


def field(fm, key):
    m = re.search(rf'^{key}:\s*"?([^"\n]*)"?\s*$', fm, re.M)
    return m.group(1).strip() if m else ""


def main(argv):
    as_json = "--json" in argv
    args = [a for a in argv if not a.startswith("--")]
    if len(args) != 3:
        print(__doc__)
        return 2
    exam_page, bank, prefix = args
    exam_page = os.path.join(ROOT, exam_page)
    bank_dir = os.path.join(ROOT, bank)

    have = {}
    used = [0]
    for name in os.listdir(bank_dir):
        m = re.match(rf"{re.escape(prefix)}-an-(\d+)\.md$", name)
        if not m:
            continue
        used.append(int(m.group(1)))
        fm = frontmatter(os.path.join(bank_dir, name))
        if field(fm, "kind") == "comprehension":
            have.setdefault(field(fm, "topic"), []).append(name[:-3])

    rows, seen, next_id = [], set(), max(used) + 1
    for title, names in objectives(exam_page):
        for concept in names:
            if concept in seen or not os.path.exists(os.path.join(ROOT, "Concepts", concept + ".md")):
                continue
            seen.add(concept)
            existing = sorted(have.get(concept, []))
            missing = max(0, PER_CONCEPT - len(existing))
            ids = [f"{prefix}-an-{next_id + k:03d}" for k in range(missing)]
            next_id += missing
            check = os.path.join("comprehension-checks", os.path.basename(bank), concept + ".md")
            rows.append({
                "concept": concept,
                "learning_objective": title,
                "existing": existing,
                "ids": ids,
                "parked_check": check if os.path.exists(os.path.join(ROOT, check)) else None,
            })

    if as_json:
        json.dump(rows, sys.stdout, indent=1)
        print()
        return 0
    for r in rows:
        ids = ", ".join(r["ids"]) or "complete"
        print(f'{r["concept"]}  |  {r["learning_objective"]}  |  has {len(r["existing"])}  |  {ids}'
              + ("  |  parked check" if r["parked_check"] else ""))
    todo = sum(len(r["ids"]) for r in rows)
    print(f"\n{len(rows)} concepts, {todo} questions to write")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
