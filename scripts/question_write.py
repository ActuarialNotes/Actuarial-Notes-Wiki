#!/usr/bin/env python3
"""
question_write.py — assemble question-bank markdown from extraction records.

Stage 3 of the pipeline in `docs/pdf-question-pipeline.md`. Given a record from
`pdf_extract.py` and a judgment from `question_classify.py`, this writes the
`questions/<bank>/<id>.md` file: frontmatter in the bank's canonical key order,
the prompt, the lettered options, and the explanation — every byte of it either
copied from the PDF or looked up, never retyped by a model.

The `verification:` block is deliberately *not* written. It is derived state
that `python3 scripts/verify_check.py --sync` owns (see `docs/verification.md`),
and it backfills a new file on the next run.

Two things may be supplied per question by dropping `<id>.md` into a directory:

* `--explanations` — a rewritten walkthrough, for a publisher solution too
  terse or too OCR-mangled to read as one. This is the one part of a question
  file genuinely worth a model's attention. For a multi-part question the file
  mirrors the question: `## Part a` headings, each followed by that part's
  explanation, and only the parts it names are replaced.
* `--prompts` — the prompt for a question whose booklet page is a scan with no
  text layer (`needs_vision` in the record). Transcribe the rendered page from
  `<out>/pages/`, save it here, and the file assembles like any other. For a
  multiple-choice question the transcription carries its options too, as
  `- A) …` lines, and they replace the extracted ones — on a scan the options
  are as likely to be misread as the stem.

A judgment may also carry `bank`: the bank the question is *filed* in when that
differs from the paper's. The CAS moved Time Series and Statistical Learning
from MAS-I to MAS-II, so a 2019 MAS-I question on either is filed under MAS-II
with `originally_exam: "Exam MAS-I"` — the paper it was sat on, which is what
`quiz/src/lib/questionSource.ts` reads to cite it.

Usage
-----
    python3 scripts/question_write.py --records /tmp/build/records.jsonl \\
        --judgments /tmp/build/judgments.jsonl --explanations /tmp/build/expl \\
        --only 1-25 --dry-run
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mdmath  # noqa: E402
from pdf_extract import (  # noqa: E402
    attach_part_prompts, parts_total, points_label, split_options, split_part_prompts,
)
from validate_content import EXAM_LABEL_BY_DIR  # noqa: E402

REPO_ROOT = Path(__file__).resolve().parent.parent

# Frontmatter key order, matching the files already in the bank.
KEY_ORDER = [
    "id", "exam", "originally_exam", "topic", "learning_objective", "off_syllabus",
    "difficulty", "type", "year", "session", "wiki_link", "answer", "points",
]
QUOTED_KEYS = {"id", "exam", "originally_exam", "topic", "learning_objective", "answer"}


def _num(value) -> str:
    """Render a point value the way the bank does: 2.5 stays, 2.0 becomes 2."""
    number = float(value)
    return str(int(number)) if number == int(number) else str(number)


def _scalar(key: str, value) -> str:
    if key in QUOTED_KEYS:
        escaped = str(value).replace("\\", "\\\\").replace('"', '\\"')
        return f'"{escaped}"'
    if key == "points":
        return _num(value)
    return str(value)


def frontmatter(record: dict, judgment: dict) -> str:
    """The YAML block, in canonical key order, omitting what does not apply."""
    paper_bank = record["bank"]
    bank = filed_bank(record, judgment)
    values: dict[str, object] = {
        "id": record["id"],
        "exam": EXAM_LABEL_BY_DIR.get(bank, bank),
        # A record may name the paper itself: an FSA course's curated item was
        # sat on an old exam (`Exam GIRR`) that has no bank of its own.
        "originally_exam": record.get("originally_exam") or (
            EXAM_LABEL_BY_DIR.get(paper_bank, paper_bank) if bank != paper_bank else None
        ),
        "topic": judgment.get("topic", ""),
        "learning_objective": judgment.get("learning_objective", ""),
        # On no current syllabus at all: kept for the record, out of quiz draws.
        "off_syllabus": "true" if judgment.get("off_syllabus") else None,
        "difficulty": judgment.get("difficulty", "medium"),
        "type": record["type"],
        "year": record.get("year"),
        "session": record.get("session"),
        "wiki_link": judgment.get("wiki_link") or [],
        "answer": record.get("answer"),
        "points": next(
            (v for v in (record.get("points"), parts_total(record.get("parts") or [])) if v is not None),
            1,
        ),
    }

    lines = ["---"]
    for key in KEY_ORDER:
        value = values.get(key)
        if value is None or value == "" or value == []:
            continue
        if key == "wiki_link":
            lines.append("wiki_link:")
            lines += [f"  - {link}" for link in value]
            continue
        lines.append(f"{key}: {_scalar(key, value)}")
    lines.append("---")
    return "\n".join(lines)


def filed_bank(record: dict, judgment: dict) -> str:
    """The bank a question is filed in: the paper's, unless the syllabus moved it."""
    return judgment.get("bank") or record["bank"]


def options_block(options: dict[str, str]) -> str:
    return "\n".join(f"- {letter}) {options[letter]}" for letter in sorted(options))


PART_OVERRIDE_RE = re.compile(r"(?mi)^#{1,3}\s*Part\s+([a-h])\b[^\n]*$")


def split_explanation_override(text: str) -> dict[str, str]:
    """Split an explanation override into per-part walkthroughs.

    A multi-part question needs a way to fix one part's solution without
    touching the others, so an override for such a question mirrors the
    question's own shape: `## Part a` headings, each followed by that part's
    explanation. Text with no such heading belongs to the whole question, and
    is returned under the empty key.
    """
    marks = list(PART_OVERRIDE_RE.finditer(text or ""))
    if not marks:
        return {"": (text or "").strip()}
    out: dict[str, str] = {}
    for i, m in enumerate(marks):
        stop = marks[i + 1].start() if i + 1 < len(marks) else len(text)
        out[m.group(1).lower()] = text[m.end() : stop].strip()
    return out


def with_overall_report(parts: list[dict], overall: str | None) -> list[dict]:
    """Seat the report's commentary on the question as a whole among its parts.

    The bank's format has no slot for it — every `### Examiner Report` in a
    question file is per-part — so it rides on one. Where parts carry their
    own commentary it opens the first of them, which is where the report
    prints it: the opening paragraph above `Part a` ("Candidates were expected
    to…"). Dropping it there was C13 (`docs/content-plan.md` §3.5). A report
    that comments on no part in particular — every pre-2014 report, and some
    later questions — goes under the last part instead: the point at which the
    whole question has been answered, so it gives nothing away. Either way it
    is the publisher's text unchanged.
    """
    overall = (overall or "").strip()
    if not parts or not overall:
        return parts
    first = next((i for i, p in enumerate(parts) if (p.get("report") or "").strip()), None)
    if first is None:
        return [*parts[:-1], dict(parts[-1], report=overall)]
    seated = dict(parts[first], report=f"{overall}\n\n{parts[first]['report'].strip()}")
    return [*parts[:first], seated, *parts[first + 1 :]]


# ─── Lines of working ─────────────────────────────────────────────────────────
#
# A sample answer is a column of steps, one to a report line, and the app
# renders markdown without remark-breaks: consecutive lines with no blank line
# between them run together into one paragraph. So a line of working is given
# a paragraph of its own. And a step the report wrapped in front of an
# operator (`… (net of ceding commissions)` / `+ Provision for reinsurance)`)
# reaches the file as a line opening `+ `, which markdown reads as a list item;
# such a line is put back on the line it continues. Lines are moved, never
# changed: every word and figure is still the report's.

LIST_ITEM_RE = re.compile(r"^\s*(?:[-*+]|\d+[.)]|\(?[a-z]\)|\(?[ivx]+\))\s")
OPERATOR_WRAP_RE = re.compile(r"^\s*(?:[+=\u00d7*/](?:\s|$)|[\u2013\u2212]\s+[\d($])")
DASH_WRAP_RE = re.compile(r"^\s*-\s")
OPEN_OPERATOR_RE = re.compile(r"[-+=\u2013\u00d7*/(]$")


def _plain_line(line: str) -> bool:
    """A line of running text: not a list item, table row, heading, quote,
    indented sub-item, fence or display-math line."""
    stripped = line.strip()
    return bool(stripped) and not (
        LIST_ITEM_RE.match(line) or line.startswith(("  ", "\t"))
        or stripped.startswith(("|", "#", ">", "```", "~~~", "$$"))
    )


def _working(line: str) -> bool:
    return "=" in line and _plain_line(line)


def _closed(line: str) -> bool:
    """A line whose brackets all close and which leaves no operator hanging:
    a finished step, not one the report wrapped mid-expression."""
    return all(line.count(a) <= line.count(b) for a, b in ("()", "[]", "{}")) \
        and not OPEN_OPERATOR_RE.search(line.rstrip())


def _continues_expression(prev: str, line: str) -> bool:
    """Whether `line`, opening on an operator, is the wrapped rest of `prev`."""
    if not prev.strip() or prev.lstrip().startswith(("|", "#", "$$")):
        return False
    if OPERATOR_WRAP_RE.match(line):
        return True
    if DASH_WRAP_RE.match(line):
        # `- ` is a bullet unless the line above is visibly unfinished: an
        # open bracket, or an operator left hanging at its end.
        return prev.count("(") > prev.count(")") or bool(OPEN_OPERATOR_RE.search(prev.rstrip()))
    return False


def tidy_working(text: str) -> str:
    """Give each line of working its own paragraph, and rejoin a step the
    report wrapped in front of an operator."""
    lines: list[str] = []
    in_math = False
    for line in (text or "").split("\n"):
        if line.strip().startswith("$$") and line.strip().count("$$") == 1:
            in_math = not in_math
        if not in_math and lines and _continues_expression(lines[-1], line):
            lines[-1] = f"{lines[-1].rstrip()} {line.strip()}"
            continue
        lines.append(line)
    out: list[str] = []
    in_math = False
    for line in lines:
        prev = out[-1] if out else ""
        if (not in_math and prev.strip() and line.strip()
                and _plain_line(prev) and _plain_line(line) and (_working(prev) or _working(line))
                and _closed(prev) and not line.lstrip()[:1].islower()):
            out.append("")
        if line.strip().startswith("$$") and line.strip().count("$$") == 1:
            in_math = not in_math
        out.append(line)
    return "\n".join(out)


def _samples_beyond(override: str, samples: list[str]) -> list[str]:
    """The publisher's samples an override for a part leaves unwritten.

    An override rewrites the part's first sample, and each `Alternatively:` it
    carries stands for one more; the samples past those are still the
    report's and ship after it. Spring 2019 Q13c lost the only sample with a
    different result when a rebuild of Sample 1 dropped Sample 2."""
    covered = 1 + len(re.findall(r"(?mi)^\s*Alternatively:?\s*$", override))
    return [s for s in samples[covered:] if s.strip()]


def part_sections(record: dict, explanation: str | None) -> str:
    """`## Part a (…)` sections for a CAS multi-part question."""
    overrides = split_explanation_override(explanation) if explanation else {}
    whole = overrides.get("", "")
    out: list[str] = []
    parts = record.get("parts") or []
    parts = with_overall_report(parts, record.get("examiner_report"))
    for part in parts:
        label = part["label"]
        header = f"## Part {label}"
        if part.get("points") is not None:
            header += f" ({points_label(part['points'])})"
        out.append(header)

        if part.get("prompt"):
            out.append(part["prompt"].strip())
        if part.get("answer"):
            out.append("### Answer\n" + str(part["answer"]).strip())

        samples = part.get("samples") or []
        override = overrides.get(label) or (
            whole if len(record.get("parts") or []) == 1 else ""
        )
        body = override or (tidy_working(samples[0].strip()) if samples else "")
        if body:
            out.append("### Explanation\n" + body)
            # Every sample the report prints ships, each under its own
            # `Alternatively:` — the Spring 2017 pilot kept two a part and
            # lost the rest, among them the samples a later part's table used.
            # A rewritten part keeps whatever samples it does not stand for.
            rest = _samples_beyond(override, samples) if override else \
                [s for s in samples[1:] if s.strip()]
            for sample in rest:
                out.append("Alternatively:\n\n" + tidy_working(sample.strip()))
        if part.get("report"):
            out.append("### Examiner Report\n" + tidy_working(part["report"].strip()))
    return "\n\n".join(out)


def render(record: dict, judgment: dict, explanation: str | None = None) -> str:
    """The complete markdown file for one question."""
    chunks = [frontmatter(record, judgment), ""]

    body = (record.get("body") or "").strip()
    if body:
        chunks.append(body)

    if record["type"] == "multi-part" and record.get("parts"):
        # The report's *overall* commentary rides on a part
        # (`with_overall_report`), since every `### Examiner Report` in a
        # question file is per-part.
        sections = part_sections(record, explanation)
        if sections:
            chunks.append(sections)
    else:
        # No lettered parts: a single-part question, whose answer sits under
        # one explanation heading like a multiple-choice question's.
        if record.get("options"):
            chunks.append(options_block(record["options"]))
        text = (explanation if explanation is not None
                else tidy_working(record.get("solution") or "")).strip()
        # Same rule the parts take: every approach the publisher printed rides
        # along under the first, and a rewrite keeps those it does not cover.
        samples = [record.get("solution") or "", *(record.get("alternatives") or [])]
        rest = _samples_beyond(explanation, samples) if explanation is not None else \
            [a for a in samples[1:] if a.strip()]
        if text:
            for alternative in rest:
                text = f"{text}\n\nAlternatively:\n\n{tidy_working(alternative.strip())}"
        if record["type"] == "multi-part":
            # A CAS question with no lettered parts. The app reads a
            # `multi-part` file with no `## Part` heading as one implicit part
            # made of `###` sections (`parseQuestion` in quiz/src/lib/parser.ts);
            # under `## Explanation` it finds no section at all and drops the
            # question. Its commentary has a slot here too, unlike a lettered
            # question's overall report, so it is written.
            chunks.append("### Explanation\n" + text if text else "### Explanation")
            report = tidy_working((record.get("examiner_report") or "").strip())
            if report:
                chunks.append("### Examiner Report\n" + report)
        else:
            chunks.append("## Explanation\n\n" + text if text else "## Explanation")

    return mdmath.normalize_markdown("\n\n".join(chunks))


def apply_report_override(record: dict, text: str) -> dict:
    """Replace examiner commentary the PDF's text layer garbled.

    Same shape as an explanation override: `## Part a` headings for the parts
    it re-transcribes, and text under no heading for the question as a whole.
    It is the publisher's commentary read off the rendered page — a fix to how
    it was extracted, never a rewrite of what it says.
    """
    overrides = split_explanation_override(text)
    parts = [
        dict(part, report=overrides[part["label"]]) if part["label"] in overrides else part
        for part in record.get("parts") or []
    ]
    record = dict(record, parts=parts)
    if overrides.get(""):
        record["examiner_report"] = overrides[""]
    return record


def missing_explanation(record: dict, explanation: str | None) -> bool:
    """True when the file would land with nothing under its explanation heading."""
    if explanation and explanation.strip():
        return False
    if record.get("parts"):
        return not any(part.get("samples") for part in record["parts"])
    return not (record.get("solution") or "").strip()


# ─── CLI ──────────────────────────────────────────────────────────────────────


def _load(path: str | None) -> list[dict]:
    if not path:
        return []
    with open(path, encoding="utf-8") as fh:
        return [json.loads(line) for line in fh if line.strip()]


def _parse_only(spec: str | None) -> set[int] | None:
    if not spec:
        return None
    wanted: set[int] = set()
    for piece in spec.split(","):
        piece = piece.strip()
        if "-" in piece:
            lo, hi = piece.split("-", 1)
            wanted |= set(range(int(lo), int(hi) + 1))
        elif piece:
            wanted.add(int(piece))
    return wanted


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[1])
    ap.add_argument("--records", required=True)
    ap.add_argument("--judgments", help="judgments.jsonl from question_classify.py")
    ap.add_argument("--explanations", help="directory of per-id explanation overrides")
    ap.add_argument("--prompts", help="directory of per-id prompt transcriptions "
                                      "(for needs_vision questions)")
    ap.add_argument("--reports", help="directory of per-id examiner-report re-transcriptions "
                                      "(`## Part a` headings; none for the whole question)")
    ap.add_argument("--root", default=str(REPO_ROOT), help="repo root to write into")
    ap.add_argument("--only", help="question numbers to write, e.g. 1-25,30")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--force", action="store_true", help="overwrite existing files")
    ap.add_argument("--accept-unreviewed", action="store_true",
                    help="write questions whose topic is still flagged needs_review "
                         "(the topic is then a guess — see docs/pdf-question-pipeline.md)")
    args = ap.parse_args(argv)

    records = _load(args.records)
    judgments = {j["id"]: j for j in _load(args.judgments)}
    wanted = _parse_only(args.only)
    overrides = Path(args.explanations) if args.explanations else None
    prompts = Path(args.prompts) if args.prompts else None
    reports = Path(args.reports) if args.reports else None
    root = Path(args.root)

    written = skipped = 0
    problems: list[str] = []
    for record in records:
        if wanted is not None and record["num"] not in wanted:
            continue
        judgment = judgments.get(record["id"], {})
        explanation = None
        if overrides and (overrides / f"{record['id']}.md").is_file():
            explanation = (overrides / f"{record['id']}.md").read_text(encoding="utf-8")

        if prompts and (prompts / f"{record['id']}.md").is_file():
            # A transcription is the page as printed, lettered sub-prompts and
            # all, so it is re-split the same way an extracted prompt is —
            # otherwise the stem would be corrected while each `## Part a`
            # kept the text the override was written to replace.
            transcribed = (prompts / f"{record['id']}.md").read_text(encoding="utf-8")
            if record.get("options"):
                # A multiple-choice transcription carries its own options;
                # without them the stem would be fixed and the choices not.
                stem_only, options = split_options(transcribed)
                if options:
                    transcribed = stem_only
                    record = dict(
                        record, options={k: mdmath.normalize_chars(v) for k, v in options.items()}
                    )
            transcribed = mdmath.normalize_markdown(transcribed)
            # The transcription is the page as printed, so a part it does not
            # print and the report never answers is the extraction's, not the
            # paper's: Exam 6C Fall 2015 Q19 is one 2-point question whose span
            # ran into Q20's a. (1.5) and b. (0.5), which priced it exactly.
            printed = set(split_part_prompts(transcribed)[1])
            parts = [
                dict(part) for part in record.get("parts") or []
                if part["label"] in printed or part.get("samples")
                or (part.get("report") or "").strip()
            ]
            surplus: list[str] = []
            stem = attach_part_prompts(
                transcribed,
                parts,
                record.get("points"),
                surplus,
            )
            problems += [f"{record['id']}: {note}" for note in surplus]
            record = dict(record, body=stem.strip(), parts=parts)
        if reports and (reports / f"{record['id']}.md").is_file():
            record = apply_report_override(
                record, (reports / f"{record['id']}.md").read_text(encoding="utf-8")
            )
        # A CAS question is sometimes nothing but its lettered sub-prompts —
        # Fall 2015 Q2 and Q15 open straight on `a. (0.75 point)` with no
        # narrative or exhibit above them. Such a question has all the prompt
        # text it was ever given, so an empty stem is only a gap when the
        # parts are empty too.
        if not (record.get("body") or "").strip() and not any(
            (part.get("prompt") or "").strip() for part in record.get("parts") or []
        ):
            hint = " (needs_vision — transcribe the rendered page into --prompts)" \
                if record.get("needs_vision") else ""
            problems.append(f"{record['id']}: no prompt text{hint}")
            continue
        if not judgment.get("topic"):
            problems.append(f"{record['id']}: no topic — classify or review it first")
            continue
        if judgment.get("needs_review") and not args.accept_unreviewed:
            problems.append(
                f"{record['id']}: topic '{judgment['topic']}' not settled "
                f"({'; '.join(judgment.get('review_reasons') or [])}) — "
                "answer it in the review sheet, or pass --accept-unreviewed"
            )
            continue
        if missing_explanation(record, explanation):
            problems.append(f"{record['id']}: no explanation available")
            continue

        target = (
            root / "questions" / filed_bank(record, judgment)
            / f"{record.get('file') or record['id']}.md"
        )
        if target.exists() and not args.force:
            skipped += 1
            continue

        text = render(record, judgment, explanation)
        if args.dry_run:
            print(f"--- {target} ---\n{text}")
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(text, encoding="utf-8")
        written += 1

    verb = "would write" if args.dry_run else "wrote"
    print(f"{verb} {written} file(s); skipped {skipped} already present")
    for problem in problems:
        print(f"  needs attention — {problem}")
    if not args.dry_run and written:
        print("next: python3 scripts/verify_check.py --sync && "
              "python3 scripts/validate_content.py")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
