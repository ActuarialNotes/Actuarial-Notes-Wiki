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

The Spring 2017–2019 checks added four more:

  page break     a blank line, then a line opening lower-case, on a digit or on
                 "(", where the paragraph above stops mid-sentence: an item or a
                 sentence the report's page break cut in two ("…reinsurer" /
                 "(per Government Insurers Study Note)").
  hyphen gap     a hyphen left with a space after it ("Gramm- Leach").
  run-in label   a label run into the line it heads ("Reinsurer A Provision =").
  run-on line    (with --pages) a report line shorter than the text width, its
                 next word would have fitted, that ends mid-line in the file:
                 the author's own line break lost ("…attract more business
                 Regulators might…", "No more EP Inv. Inc. =", "…40k Contract 1").

The Fall 2017, Fall 2016 and Spring 2016 checks added one, which can fix itself:

  one newline    two of the report's lines with a single newline between them,
                 which markdown shows as one paragraph. `--split` puts a blank
                 line between them and changes no word. Run it before a paper is
                 fact checked: an edit afterwards makes the check stale.

Usage:
  python3 scripts/question_linebreaks.py --split questions/exam-6u/cas6u-2015f-*.md
  python3 scripts/question_linebreaks.py questions/exam-6u/cas6u-2018f-*.md \
      [--records <build>/records.jsonl] [--pages <source cache>/<key>/pages]

`--pages` is a folder of the paper's page text, one `NNNN.txt` per page, as
`verify_sources.py` caches it.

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


HYPHEN_GAP = re.compile(r"\b([A-Za-z]{2,})- ([A-Za-z]{2,})\b")
# `pre- and post-tax`, `short- or long-term`: a hyphen left open on purpose.
SUSPENDED = {"and", "or", "nor", "to", "versus", "vs"}
# A short label — a word and a letter or number — run into the capitalised
# line it heads: `Reinsurer A Provision = …`, `Contract 1 Net loss = …`.
RUN_IN_LABEL = re.compile(r"^\W*((?:[A-Z][a-z]{2,}) (?:[A-Z]|\d{1,2}))\s+([A-Z][a-z]+\b[^=\n]{0,60}=)")
TERMINAL = re.compile(r"[.:;!?)\]]['\"]?$")
LIST_MARK = re.compile(r"^\s*(?:[-*+]|\d+[.)]|\(?[a-h]\)|[a-h]\.|\(?[ivx]+[.)])\s")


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
        for m in HYPHEN_GAP.finditer(line):
            if m.group(2).lower() not in SUSPENDED:
                out.append(f"hyphen gap '{m.group(0)}': {line.strip()[:100]}")
        m = RUN_IN_LABEL.match(line)
        if m:
            out.append(f"run-in label '{m.group(1)}': {line.strip()[:100]}")
    out += page_break_checks(text)
    out += split_newlines(text)[1]
    return out


def _structural(line: str) -> bool:
    s = line.strip()
    return not s or s.startswith(("|", "#", "$$", ">", "```")) or s.endswith("$$")


def page_break_checks(text: str) -> list[str]:
    """A paragraph that stops mid-sentence, then one that carries on.

    The report's page break leaves a blank line in the middle of an item or a
    sentence, and markdown ends the list there. Read without the report: the
    line above stops with no punctuation on a word, after at least three words
    of prose and no `=`; the line below opens lower-case, on a digit or on a
    bracket, and is not a list item or a line of working."""
    out = []
    paras = [p for p in re.split(r"\n\s*\n", body_of(text)) if p.strip()]
    for a, b in zip(paras, paras[1:]):
        last, first = a.rstrip().splitlines()[-1], b.lstrip().splitlines()[0]
        if _structural(last) or _structural(first) or LIST_MARK.match(first):
            continue
        plain_last = _plain(last)
        if not re.search(r"[A-Za-z,-]$", plain_last) or "=" in plain_last or "=" in first \
                or len(WORD.findall(plain_last)) < 3 or plain_last.lower().endswith("alternatively"):
            continue
        words = WORD.findall(plain_last)
        if len(words) <= 8 and all(w[0].isupper() or len(w) <= 3 for w in words):
            continue  # a heading or a label, not a sentence cut off
        if re.match(r"(?:[a-z]|\d(?![\d,.]*[.)]\s)|\((?=[a-z]))", first.strip()):
            out.append(f"page break: '{plain_last[-40:]}' | '{first.strip()[:40]}'")
    return out


BARE_LABEL = re.compile(r"^\(?(?:[a-zA-Z]|[ivx]+|\d+)[.)]$")
LETTERED = re.compile(r"^(?:[a-z]|[ivx]+)[.)]\s")


def split_newlines(text: str) -> tuple[str, list[str]]:
    """The text with a blank line wherever two plain lines meet on one newline, and those meetings.

    Left alone: a paragraph holding a list, table, callout or formula; a label on a line of its
    own (`iv.`), which reads right joined to its text; and a next line that opens lower-case, which
    is a wrapped sentence."""
    head, sep, body = text.partition("\n---\n")
    if not sep:
        head, body = "", text
    lines, out, notes, i = body.split("\n"), [], [], 0
    fenced = False
    while i < len(lines):
        j = i
        while j < len(lines) and lines[j].strip():
            j += 1
        block = lines[i:j]
        inside = fenced
        fenced ^= sum(l.count("$$") for l in block) % 2 == 1 or sum(l.startswith("```") for l in block) % 2 == 1
        plain = not (inside or fenced) and not any(
            _structural(l) or "$$" in l or l.startswith((" ", "<", "![")) or re.match(r"\s*(?:[-*+]|\d+[.)])\s", l)
            for l in block)
        for k, line in enumerate(block):
            if k and plain and not BARE_LABEL.match(block[k - 1].strip()) \
                    and not block[k - 1].endswith(("  ", "\\")) \
                    and (not line[:1].islower() or LETTERED.match(line)):
                notes.append(f"one newline: '{block[k - 1].strip()[-40:]}' | '{line.strip()[:40]}'")
                out.append("")
            out.append(line)
        if j < len(lines):
            out.append(lines[j])
        i = j + 1
    return head + sep + "\n".join(out), notes


def page_lines(folder: Path) -> list[list[str]]:
    """The paper's pages as lists of lines, from a cache's `pages/` folder."""
    return [p.read_text(encoding="utf-8", errors="ignore").splitlines()
            for p in sorted(folder.glob("*.txt"))]


def _fold(text: str) -> str:
    for a, b in (("\u2019", "'"), ("\u2018", "'"), ("\u201c", '"'), ("\u201d", '"'),
                 ("\u2013", "-"), ("\u2014", "-"), ("\\$", "$"), ("\\*", "*")):
        text = text.replace(a, b)
    return re.sub(r"\s+", " ", text).strip()


def hard_breaks(pages: list[list[str]]) -> list[tuple[str, str]]:
    """Every (end of line, start of next) where the report broke a line on
    purpose mid-sentence: the line stops short of the page's text width with
    room for the next word, and runs on with no punctuation."""
    out = []
    for lines in pages:
        lengths = sorted(len(l.strip()) for l in lines if len(l.strip()) >= 20)
        if len(lengths) < 5:
            continue
        # Looser than the extractor's own test (`pdf_extract.hard_break`):
        # this only lists a candidate, so a near-full line still counts.
        width = lengths[int(0.95 * (len(lengths) - 1))]
        for a, b in zip(lines, lines[1:]):
            a, b = _fold(a), _fold(b)
            if not a or not b or TERMINAL.search(a) or not re.match(r"[A-Z0-9$(]", b):
                continue
            if len(a) + 1 + len(b.split()[0]) > 0.95 * width:
                continue
            a = re.sub(r"^(?:[-*\u2022o]|\d+[.)]|\(?[a-h]\))\s+", "", a)
            head = " ".join(b.split()[:2])
            if len(a) >= 6:
                out.append((a, head))
    return out


def run_on_checks(text: str, breaks: list[tuple[str, str]]) -> list[str]:
    """File lines that run across one of the report's deliberate line breaks.

    The whole short report line has to open the file's line (or follow a
    sentence's end on it), with the next report line's first words after it:
    a phrase that merely recurs inside a longer line, as a wrapped table
    header does, is not a lost break."""
    out = []
    for line in body_of(text).splitlines():
        if line.lstrip().startswith("|"):
            continue
        plain = _fold(_plain(line))
        for short, head in breaks:
            joined = f"{short} {head}"
            if plain.startswith(joined) or f". {joined}" in plain:
                at = plain.find(joined)
                out.append(f"run-on line '{short[-40:]} | {head}': {plain[max(0, at - 20):at + 80]}")
                break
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
    ap.add_argument("--pages", help="the paper's page text, one NNNN.txt per page "
                                    "(a verify_sources.py cache's pages/ folder)")
    ap.add_argument("--split", action="store_true",
                    help="put a blank line between two lines that would show as one paragraph")
    args = ap.parse_args(argv)
    if args.split:
        total = 0
        for name in args.files:
            fixed, notes = split_newlines(Path(name).read_text(encoding="utf-8"))
            if notes:
                Path(name).write_text(fixed, encoding="utf-8")
            total += len(notes)
        print(f"split {total} line(s) in {len(args.files)} file(s)", file=sys.stderr)
        return 0
    breaks = hard_breaks(page_lines(Path(args.pages))) if args.pages else []
    vocab = vocabulary()
    records = {}
    if args.records:
        records = {r["id"]: r for r in map(json.loads, Path(args.records).read_text().splitlines())}
    found = 0
    for name in args.files:
        text = Path(name).read_text(encoding="utf-8")
        notes = line_checks(text, vocab)
        if breaks:
            notes += run_on_checks(text, breaks)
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
