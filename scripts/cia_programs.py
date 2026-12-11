#!/usr/bin/env python3
"""The CIA's accredited programs and their mandatory courses → quiz/src/data/ciaPrograms.json.

The CIA publishes, on one page, every university in its University Accreditation
Program: each one's actuarial programs and the courses a degree must include for
Pathway 1 ("Mandatory courses for recognized degree"). This reads that page into
data for the credit checker's course search (roadmap L36, data/examCredits.ts).

The rule of every extractor in scripts/: the page's words are copied, never
retyped or interpreted. A table row stays as its two cells, line by line, so
"ACT 2242, et / ECN1000 ou / ECN1050" keeps its "et" and "ou"; the one thing
added is `codes`, each course code in the row folded to letters and digits
("ACT-1002" → "ACT1002", "ACSC/STAT 116" → "ACSC116", "STAT116") so a search
can match however a reader types it. The universities' descriptions are left
out: the search needs the programs and the courses, nothing more.

The page carries no terms of use beyond "© Copyright … All rights reserved"
and its robots.txt disallows only a download script (read 2026-12-11). It is
read once per run, one request.

    python3 scripts/cia_programs.py                # fetch, write the JSON
    python3 scripts/cia_programs.py --html page.html   # read a saved copy
    python3 scripts/cia_programs.py --check        # fail if the JSON is stale

Standard library only. Tests: scripts/test_cia_programs.py.
"""

from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import html
import json
import re
import sys
import urllib.request
from pathlib import Path

URL = 'https://www.cia-ica.ca/starting-your-journey/actuarial-education-in-canada/'
LABEL = 'CIA: Actuarial education in Canada, accredited universities'
OUT = Path(__file__).resolve().parent.parent / 'quiz' / 'src' / 'data' / 'ciaPrograms.json'

CODE_RE = re.compile(r'\b([A-Za-z]{2,5}(?:/[A-Za-z]{2,5})*)[ -]?(\d{3,4}[A-Z]?)\b')
# Words that look like a course prefix but aren't.
NOT_PREFIX = {'and', 'or', 'ou', 'et', 'si', 'the', 'of'}


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={'User-Agent': 'actuarial-notes-data/1.0'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def decode_cf_email(hexstr: str) -> str:
    """Cloudflare's obfuscated address: the first byte is the key, XOR'd over the rest."""
    data = bytes.fromhex(hexstr)
    return ''.join(chr(b ^ data[0]) for b in data[1:])


def text(fragment: str) -> str:
    fragment = re.sub(
        r'<span class="__cf_email__" data-cfemail="([0-9a-f]+)">.*?</span>',
        lambda m: decode_cf_email(m.group(1)),
        fragment,
        flags=re.S,
    )
    s = html.unescape(re.sub(r'<[^>]+>', ' ', fragment))
    return re.sub(r'\s+', ' ', s.replace('\xa0', ' ')).strip()


def lines(cell: str) -> list[str]:
    """A cell's lines, as the page breaks them with <br>."""
    return [t for t in (text(x) for x in re.split(r'<br\s*/?>', cell)) if t]


def codes(number_lines: list[str]) -> list[str]:
    out: list[str] = []
    for line in number_lines:
        for prefixes, num in CODE_RE.findall(line):
            for prefix in prefixes.split('/'):
                if prefix.lower() in NOT_PREFIX:
                    continue
                code = prefix.upper() + num
                if code not in out:
                    out.append(code)
    return out


def balanced_div(src: str, start: int) -> str:
    """The <div> opening at `start`, up to its own closing tag."""
    depth = 0
    for m in re.finditer(r'<div\b|</div>', src[start:]):
        depth += 1 if m.group(0) == '<div' else -1
        if depth == 0:
            return src[start:start + m.end()]
    raise ValueError('unbalanced <div>')


def parse_table(table: str) -> tuple[list[str], list[dict]]:
    rows = re.findall(r'<tr\b.*?</tr>', table, re.S)
    cells = [re.findall(r'<t[dh]\b[^>]*>(.*?)</t[dh]>', r, re.S) for r in rows]
    header = [text(c) for c in cells[0]]
    out: list[dict] = []
    for row in cells[1:]:
        if len(row) == 1:
            out.append({'heading': text(row[0])})
            continue
        if len(row) != 2:
            raise ValueError(f'a row of {len(row)} cells: {[text(c) for c in row]}')
        number, title = lines(row[0]), lines(row[1])
        out.append({'number': number, 'title': title, 'codes': codes(number)})
    return header, out


def parse(page: str) -> list[dict]:
    universities = []
    for m in re.finditer(r'<div class="accordions__dropdown dropdown">', page):
        block = balanced_div(page, m.start())
        tables = list(re.finditer(r'<table\b.*?</table>', block, re.S))
        if not tables:
            continue  # the Accreditation Actuary's job description, not a university
        name = text(re.search(r'<button\b[^>]*>(.*?)</button>', block, re.S).group(1))
        website = re.search(r'Website:</strong>\s*<a href="([^"]+)"', block)
        programs: list[str] = []
        prog = re.search(r'Name of actuarial science programs?</strong></p>\s*<ul>(.*?)</ul>', block, re.S)
        if prog:
            programs = [text(li) for li in re.findall(r'<li\b[^>]*>(.*?)</li>', prog.group(1), re.S)]
        sections = []
        prev_end = 0
        for t in tables:
            between = block[prev_end:t.start()]
            # A table after the first may carry its own label, a bold paragraph above it.
            label = None
            if prev_end:
                strongs = [text(s) for s in re.findall(r'<p><strong>(.*?)</strong></p>', between, re.S)]
                label = strongs[-1] if strongs else None
            header, rows = parse_table(t.group(0))
            sections.append({'label': label, 'header': header, 'rows': rows})
            prev_end = t.end()
        notes = [text(p) for p in re.findall(r'<p\b[^>]*>(.*?)</p>', block[prev_end:], re.S)]
        universities.append({
            'name': name,
            'website': website.group(1) if website else None,
            'programs': programs,
            'sections': sections,
            'notes': [n for n in notes if n],
        })
    return universities


def build(raw: bytes, read: str) -> dict:
    page = raw.decode('utf-8')
    universities = parse(page)
    if not universities:
        raise ValueError('no accredited universities found: the page has changed shape')
    return {
        'source': {
            'label': LABEL,
            'url': URL,
            'sha256': hashlib.sha256(raw).hexdigest(),
            'read': read,
            'notice': '© Canadian Institute of Actuaries. Transcribed from the page above; the CIA\'s page is authoritative.',
        },
        'universities': universities,
    }


def dump(data: dict) -> str:
    return json.dumps(data, ensure_ascii=False, indent=2) + '\n'


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument('--html', type=Path, help='read a saved copy of the page instead of fetching it')
    ap.add_argument('--read', default=dt.date.today().isoformat(), help='the date the page was read (ISO)')
    ap.add_argument('--out', type=Path, default=OUT)
    ap.add_argument('--check', action='store_true', help='fail if --out differs from what the page gives')
    args = ap.parse_args(argv)

    raw = args.html.read_bytes() if args.html else fetch(URL)
    if args.check:
        current = json.loads(args.out.read_text(encoding='utf-8'))
        fresh = build(raw, current['source']['read'])
        if fresh['universities'] != current['universities']:
            print(f'{args.out} is stale: the CIA page has changed. Re-run scripts/cia_programs.py.')
            return 1
        print(f'{args.out} matches the page.')
        return 0
    data = build(raw, args.read)
    args.out.write_text(dump(data), encoding='utf-8')
    n = sum(len(s['rows']) for u in data['universities'] for s in u['sections'])
    print(f"{len(data['universities'])} programs, {n} course rows → {args.out}")
    return 0


if __name__ == '__main__':
    sys.exit(main())
