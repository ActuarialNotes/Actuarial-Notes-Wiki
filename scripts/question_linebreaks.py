"""question_linebreaks.py — text broken at the report's line ends, before a paper ships.

The Exam 6U Fall 2019 and Fall 2018 fact checks found no wrong figure in what
the converter wrote; nearly every fault left was the examiner's report's text
layer broken where its lines end, or a hand rebuild adding words of its own.
Each check below prints a candidate for a person to read against the report
page. It changes nothing, and a candidate is not always a fault.

  merged word    a hyphen lost at a line end ("direct-toconsumer"): a token the
                 vault never uses that splits into two words it does.
  run-on         two lines of working on one line ("…incurred U/W income = …").
  merged lines   (with --records) two short report lines joined on one line.
  split list     (with --records) a blank line where the report's text runs on,
                 which ends a list or a sentence early.
  added words    (with --records) words in an explanation or examiner's report
                 that the report never prints: a rebuild's own lead-in or
                 connective ("Sample answers include…", "where", "so").

Usage:
  python3 scripts/question_linebreaks.py questions/exam-6u/cas6u-2018f-*.md \
      [--records <build>/records.jsonl]

Stdlib only. Tests: scripts/test_question_linebreaks.py.
"""
from __future__ import annotations

import argparse
import collections
import json
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
WORD = re.compile(r"[A-Za-z]+")
RUNON = re.compile(r"=[^=]*?\s(?:[A-Z][A-Za-z/]*)(?:\s[A-Za-z/&']+){0,4}\s?=")
SECTION = re.compile(r"(?m)^(#{2,3}) (Part ([a-h])\b.*|Explanation|Examiner Report)\s*$")
# Words the converter and the bank's format write themselves.
FORMAT_WORDS = {"alternatively", "part", "points", "point", "explanation", "examiner", "report",
                "sample", "displaystyle", "text", "frac", "times", "quad", "sqrt", "rightarrow",
                "cdot", "left", "right", "approx", "le", "ge", "times", "begin", "end", "aligned"}


def vocabulary(root: Path = REPO_ROOT) -> collections.Counter:
    vocab: collections.Counter = collections.Counter()
    for folder in ("Concepts", "questions", "Resources"):
        for path in (root / folder).rglob("*.md"):
            vocab.update(w.lower() for w in WORD.findall(path.read_text(encoding="utf-8", errors="ignore")))
    return vocab


def merged_word(token: str, vocab: collections.Counter) -> str | None:
    """`toconsumer` → `to-consumer?`, when the vault never writes the token
    and writes both halves often."""
    w = token.lower()
    if len(w) < 7 or vocab[w] >= 3:
        return None
    for i in range(2, len(w) - 2):
        a, b = w[:i], w[i:]
        if vocab[a] >= 20 and vocab[b] >= 20:
            return f"{a}-{b}?"
    return None


def body_of(text: str) -> str:
    return text.split("\n---\n", 1)[-1]


def line_checks(text: str, vocab: collections.Counter) -> list[str]:
    out = []
    for line in body_of(text).splitlines():
        if line.startswith("|") or "$$" in line:
            continue
        for tok in WORD.findall(line):
            guess = merged_word(tok, vocab)
            if guess:
                out.append(f"merged word '{tok}' ({guess}): {line.strip()[:100]}")
        if RUNON.search(line):
            out.append(f"run-on: {line.strip()[:100]}")
    return out


def sections(text: str) -> dict[tuple[str, str], str]:
    """(part label or "", "Explanation" | "Examiner Report") → that section's text."""
    body = body_of(text)
    out: dict[tuple[str, str], str] = {}
    part = ""
    marks = list(SECTION.finditer(body))
    for i, m in enumerate(marks):
        stop = marks[i + 1].start() if i + 1 < len(marks) else len(body)
        if m.group(3):
            part = m.group(3)
            continue
        out[(part, m.group(2))] = body[m.end():stop].strip()
    return out


def _plain(line: str) -> str:
    """A vault line as the report's text: no list marker, emphasis or escapes."""
    line = re.sub(r"^\s*(?:[-*]|\d+\.)\s+", "", line)
    line = line.replace("**", "").replace("\\$", "$")
    line = re.sub(r"(?<!\w)\*(?=\S)|(?<=\S)\*(?!\w)", "", line)
    return re.sub(r"\s+", " ", line).strip()


def _source_lines(record: dict, part: str) -> list[str]:
    # The question-wide commentary is written under the first part's heading.
    texts: list[str] = [record.get("examiner_report") or ""]
    for p in record.get("parts") or []:
        if p["label"] == part or not part:
            texts += list(p.get("samples") or []) + [p.get("report") or ""]
    if not part:
        texts += [record.get("solution") or "", *(record.get("alternatives") or [])]
    return [_plain(l) for t in texts for l in t.splitlines() if l.strip()]


def record_checks(text: str, record: dict) -> list[str]:
    out = []
    for (part, kind), section in sections(text).items():
        src = _source_lines(record, part)
        if not src:
            continue
        where = f"part {part} {kind}" if part else kind
        joined = " ".join(src)
        # Two short report lines on one vault line.
        pairs = {f"{a} {b}" for a, b in zip(src, src[1:]) if len(a) < 70 and len(b) < 70}
        for line in section.splitlines():
            plain = _plain(line)
            for pair in pairs:
                if pair in plain and not line.lstrip().startswith("|"):
                    out.append(f"merged lines ({where}): {plain[:100]}")
                    break
        # A blank line where the report runs on mid-sentence.
        paras = [p for p in re.split(r"\n\s*\n", section) if p.strip()]
        for a, b in zip(paras, paras[1:]):
            last, first = _plain(a.splitlines()[-1]), _plain(b.splitlines()[0])
            if last and first and not re.search(r"[.:;!?)]$", last) and first[:1].islower() \
                    and f"{last} {first}" in joined:
                out.append(f"split ({where}): '{last[-40:]}' | '{first[:40]}'")
        # Words the report never prints.
        source_words = {w.lower() for w in WORD.findall(joined)}
        extra = sorted({w.lower() for w in WORD.findall(_plain(section))}
                       - source_words - FORMAT_WORDS)
        extra = [w for w in extra if len(w) > 1]
        if extra:
            out.append(f"added words ({where}): {', '.join(extra[:12])}")
    return out


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("files", nargs="+")
    ap.add_argument("--records", help="the paper's records.jsonl from pdf_extract.py")
    args = ap.parse_args(argv)
    vocab = vocabulary()
    records = {}
    if args.records:
        records = {r["id"]: r for r in map(json.loads, Path(args.records).read_text().splitlines())}
    found = 0
    for name in args.files:
        text = Path(name).read_text(encoding="utf-8")
        notes = line_checks(text, vocab)
        qid = re.search(r'(?m)^id: "?([^"\n]+)"?', text)
        if qid and qid.group(1) in records:
            notes += record_checks(text, records[qid.group(1)])
        for note in notes:
            print(f"{name}: {note}")
        found += len(notes)
    print(f"checked {len(args.files)} file(s); {found} candidate(s) to read against the report",
          file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
