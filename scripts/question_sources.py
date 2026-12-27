#!/usr/bin/env python3
"""
question_sources.py — the question-source manifest, `scripts/question_sources.json`.

`docs/question-sources.md` (content-plan C22) inventories every document an
examining body publishes, free on its own site, that could become a question
bank. Its Appendices A to D are the research as written: tables of addresses,
each transcribed from the publisher's own page. This turns them into one
manifest the converters and `verify_sources.py` read, so no address is typed
twice and every file a bank is built from is pinned by its sha256.

Usage:
  python3 scripts/question_sources.py build            # appendices → manifest (keeps hashes)
  python3 scripts/question_sources.py hash [--exam 6U] [--body CAS] [--id <id>] [--refresh]
  python3 scripts/question_sources.py show <id>        # one entry, and where its bytes are cached
  python3 scripts/question_sources.py path <id>        # fetch (if needed), check sha256, print the file
  python3 scripts/question_sources.py check            # the manifest still matches the appendices

An entry:

  { "id": "cas-6u-2017-spring-paper",           stable, from body/exam/sitting/document
    "body": "CAS", "exam": "6U", "sitting": "Spring 2017",
    "document": "Exam 6-US and Examiners' Report",   the link text, as the page gives it
    "url": "https://…",                         the document, as transcribed
    "page": "https://…",                        the page it was transcribed from
    "read": "2026-11-28",                       the date the page was read
    "appendix": "A §1",                         where in the doc the row is
    "sha256": "…" | null, "bytes": n | null,    null until `hash` has fetched it
    "hashed": "2026-11-28" | null }

Rules kept here, not by convention:

- **Only what the appendices print.** An address the research abbreviated
  (`…/Exam8-IQ.pdf`) or left in a working file outside the repository is not
  completed from a filename pattern; it is absent, and `build` says how many
  rows it skipped for that reason.
- **A hash is a fact about bytes.** `build` never writes one; `hash` fetches the
  document through `verify_sources.fetch` (the same cache a fact-check packet
  reads, so both cite one sha256) and records what it got. A rebuild keeps a
  hash only while the entry's URL is unchanged.
- **A changed file is a finding, not an update.** `path` refuses a cached copy
  whose sha256 differs from the manifest's; `hash --refresh` re-downloads, and
  prints any document the publisher replaced under the same address.

Pure parsing is tested in `test_question_sources.py`; fetching needs the network.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOC = ROOT / "docs" / "question-sources.md"
MANIFEST = ROOT / "scripts" / "question_sources.json"
READ = "2026-11-28"  # the doc's own date: "Read 2026-11-28"
BOOKS_READ = "2026-12-22"  # the FSA sittings' workbooks and case studies, added since

CAS = "https://www.casact.org"
SOA = "https://www.soa.org"
PAST_EXAMS_CAS = f"{CAS}/exams-admissions/exam-results/past-exams-pass-marks"
EXAMINERS_REPORTS = f"{CAS}/exams-admissions/exam-results/examiners-reports"
CAS_RESOURCES = f"{CAS}/exams-admissions/resources"
SOA_PAST = f"{SOA}/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/"
AICT_PAGE = "https://www.airc.org.tw/exam/download"

URL_RE = re.compile(r"https?://[^\s|)`<>\]]+")
DOC_EXT_RE = re.compile(r"\.(pdf|xlsx|xls|zip)(\?|$)|dl_file\.php", re.I)


# ─── Markdown reading ─────────────────────────────────────────────────────────

def sections(md: str) -> list[tuple[list[str], str]]:
    """The doc cut at every heading: (heading path, body text under it)."""
    out: list[tuple[list[str], str]] = []
    path: list[str] = []
    buf: list[str] = []
    in_fence = False

    def flush() -> None:
        if buf:
            out.append((list(path), "\n".join(buf)))
            buf.clear()

    for line in md.splitlines():
        if line.startswith("```"):
            in_fence = not in_fence
        m = None if in_fence else re.match(r"^(#{1,6})\s+(.*)$", line)
        if m:
            flush()
            level = len(m.group(1))
            path = path[: level - 1] + [""] * max(0, level - 1 - len(path))
            path = path[: level - 1] + [m.group(2).strip()]
        else:
            buf.append(line)
    flush()
    return out


def section(md: str, *needles: str) -> str:
    """The body of every section whose heading path contains all `needles`, in order."""
    parts = []
    for path, body in sections(md):
        joined = " / ".join(path)
        if all(n in joined for n in needles):
            parts.append(body)
    return "\n".join(parts)


def split_row(line: str) -> list[str]:
    cells = line.strip().strip("|").split("|")
    return [c.strip() for c in cells]


def tables(text: str) -> list[list[dict[str, str]]]:
    """Every markdown table in `text`, as rows of header → cell (headers lower-cased)."""
    out: list[list[dict[str, str]]] = []
    lines = text.splitlines()
    i = 0
    while i < len(lines):
        if lines[i].lstrip().startswith("|") and i + 1 < len(lines) and re.match(r"^\s*\|[\s:|-]+\|\s*$", lines[i + 1]):
            header = [h.lower() for h in split_row(lines[i])]
            rows = []
            i += 2
            while i < len(lines) and lines[i].lstrip().startswith("|"):
                cells = split_row(lines[i])
                rows.append({h: (cells[k] if k < len(cells) else "") for k, h in enumerate(header)})
                i += 1
            out.append(rows)
        else:
            i += 1
    return out


def urls_in(cell: str) -> list[str]:
    """Full document addresses in a cell; an elided one (`…/x.pdf`) is not an address."""
    whole = cell.strip()
    if re.fullmatch(r"https?://\S+", whole) and DOC_EXT_RE.search(whole):
        return [whole]  # a cell that is one address may hold parentheses (the AICT's file names)
    found = (u.rstrip(".,;:") for u in URL_RE.findall(cell))
    return [u for u in found if DOC_EXT_RE.search(u)]


def clean(cell: str) -> str:
    return re.sub(r"\*\*|`", "", cell).strip()


def slug(*parts: str) -> str:
    s = "-".join(p for p in parts if p)
    s = s.lower().replace("&", "and")
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def entry(body: str, exam: str, sitting: str, document: str, url: str, page: str, appendix: str,
          kind: str = "") -> dict:
    return {
        "id": slug(body, exam, sitting, kind or document),
        "body": body,
        "exam": exam,
        "sitting": sitting or None,
        "document": document,
        "url": url,
        "page": page,
        "read": READ,
        "appendix": appendix,
        "sha256": None,
        "bytes": None,
        "hashed": None,
    }


# ─── Appendix A — CAS ─────────────────────────────────────────────────────────

def appendix_a(md: str, skipped: list[str]) -> list[dict]:
    out: list[dict] = []

    # §1, Exam 6-United States: one row a sitting, plus the addendum and the pass marks.
    for rows in tables(section(md, "Appendix A", "1. Exam 6-United States")):
        for r in rows:
            if "url (past exams & pass marks page unless noted)" not in r:
                continue
            urls = urls_in(r["url (past exams & pass marks page unless noted)"])
            if not urls:
                skipped.append(f"A §1 {r.get('sitting')}: {clean(r.get('document (link text on the page)', ''))}")
                continue
            doc = clean(r["document (link text on the page)"])
            page = EXAMINERS_REPORTS if "Examiners' Reports page only" in r["document (link text on the page)"] else PAST_EXAMS_CAS
            doc = re.sub(r"\s*\(Examiners' Reports page only\)", "", doc)
            sitting = clean(r["sitting"])
            kind = "pass marks" if "Pass Marks" in doc else ("addendum" if "Addendum" in doc else "paper")
            out.append(entry("CAS", "6U", "" if sitting == "all" else sitting, doc, urls[0], page, "A §1", kind))

    # The current outline, in the prose under "Nothing for 6U after 2019".
    for u in urls_in(section(md, "Appendix A", "Nothing for 6U after 2019")):
        out.append(entry("CAS", "6U", "Fall 2026", "October 2026 Content Outline", u,
                         f"{CAS}/exam/exam-6u-regulation-and-financial-reporting-us", "A §1", "content outline"))

    # §2, Exam 6-International: the table, then the 6C page's IFRS 17 set in prose.
    six_i = section(md, "Appendix A", "2. Exam 6-International")
    for rows in tables(six_i):
        for r in rows:
            urls = urls_in(r.get("url", ""))
            if not urls:
                continue
            doc = clean(r["document (link text)"]).strip('"')
            out.append(entry("CAS", "6I", clean(r.get("sitting", "")).replace("—", ""), doc, urls[0],
                             f"{CAS}/exam/exam-6-international", "A §2"))
    m = re.search(r"Related, linked from the \*\*Exam 6C\*\* page \((https?://[^)]+)\).*?(https?://\S+\.xlsx)", six_i, re.S)
    if m:
        out.append(entry("CAS", "6I", "", "SampleQuestions_IFRS17_202412 (29 sheets, linked from the Exam 6C page)",
                         m.group(2), m.group(1), "A §2", "ifrs 17 sample questions 202412"))

    # §3, Exam 6-Taiwan: the CAS's own two syllabus documents.
    six_t = section(md, "Appendix A", "3. Exam 6-Taiwan")
    page_6t = f"{CAS}/exam/exam-6t-regulation-and-financial-reportingtaipei"
    for u, label in zip(urls_in(six_t), ["one-page syllabus", "AICT administration details"]):
        out.append(entry("CAS", "6T", "", label, u, page_6t, "A §3"))

    # §4, PCPA: no questions, but the two documents the research read.
    pcpa = section(md, "Appendix A", "4. PCPA")
    for u in urls_in(pcpa):
        doc = "PCPA Post Project Summary" if "Post_Project" in u else "Content outline"
        page = f"{CAS}/exams-admissions/exam-results/post-exam-summaries" if "Post_Project" in u else \
            f"{CAS}/exam/property-casualty-predictive-analytics-pcpa"
        out.append(entry("CAS", "PCPA", "", doc, u, page, "A §4"))

    # §6, the retired practice items for the exams that already have banks.
    since = section(md, "Appendix A", "Exams you already hold")
    for rows in tables(since):
        for r in rows:
            cell = r.get("url", "")
            urls = urls_in(cell)
            if "…/" in cell or "etc." in cell or not urls:
                skipped.append(f"A §6 {clean(r.get('exam', ''))}: {clean(r.get('document', ''))} (address not printed in full)")
            exams = [e.strip() for e in clean(r.get("exam", "")).split(",")]
            docs = [d.strip() for d in clean(r.get("document", "")).split(";")]
            page = CAS_RESOURCES if "Practice Items" in r.get("document", "") or "Sample Items" in r.get("document", "") \
                else f"{CAS}/exams-admissions/resources/integrative-questions" if "Integrative" in r.get("document", "") \
                else CAS_RESOURCES
            if "(exam page)" in r.get("document", ""):
                page = {"MAS-I": f"{CAS}/exam/exam-mas-i-modern-actuarial-statistics-i",
                        "MAS-II": f"{CAS}/exam/exam-mas-ii-modern-actuarial-statistics-ii"}.get(exams[0], CAS_RESOURCES)
                page = None if page == CAS_RESOURCES else page
            for k, u in enumerate(urls):
                doc = docs[k] if k < len(docs) else docs[-1]
                exam = exams[k] if len(exams) == len(urls) else exams[0]
                out.append(entry("CAS", exam, "", re.sub(r"\s*\(exam page\)", "", doc), u, page or CAS_RESOURCES,
                                 "A §6", doc))
    for m in re.finditer(r"\*\*(Fall 2012 Exam (?:6-Canada|8))\*\* \((https?://[^,\s]+)", since):
        exam = "6C" if "Canada" in m.group(1) else "8"
        out.append(entry("CAS", exam, "Fall 2012", f"{m.group(1)} and Examiners' Report", m.group(2),
                         EXAMINERS_REPORTS, "A §6", "paper"))
    return out


# ─── Appendix B / D — SOA ─────────────────────────────────────────────────────

SITTING_HEADS = {"November 2025 Exams": "November 2025", "March 2026 Exams": "March 2026",
                 "July 2026 Exams": "July 2026"}


def appendix_b(md: str, skipped: list[str]) -> list[dict]:
    out: list[dict] = []
    released = section(md, "Appendix B", "3.1 Released sittings")
    # Each sitting's table sits under a bold "**<Month Year> Exams** (anchor `#…`)" line.
    for m in re.finditer(r"\*\*(\w+ \d{4} Exams)\*\* \(anchor `(#[^`]+)`\)\n\n(\|.*?)(?:\n\n|\Z)", released, re.S):
        sitting = SITTING_HEADS[m.group(1)]
        page = SOA_PAST + m.group(2)
        for rows in tables(m.group(3)):
            for r in rows:
                course = clean(r["course"])
                for label in ("exam", "solution"):
                    path = clean(r[label])
                    out.append(entry("SOA", course, sitting, label.capitalize(), SOA + path, page, "B §3.1", label))
    # The same sittings' workbooks and case studies, one table for all three.
    anchors = {SITTING_HEADS[m.group(1)]: m.group(2) for m in re.finditer(r"\*\*(\w+ \d{4} Exams)\*\* \(anchor `(#[^`]+)`\)", released)}
    books = re.search(r"\*\*The sittings' workbooks and case studies\*\*.*?\n\n(\|.*?)(?:\n\n|\Z)", released, re.S)
    for rows in tables(books.group(1)) if books else ():
        for r in rows:
            doc, sitting = clean(r["document"]), clean(r["sitting"])
            out.append({**entry("SOA", clean(r["course"]), sitting, doc, SOA + clean(r["file"]), SOA_PAST + anchors[sitting],
                                "B §3.1", doc.lower()), "read": BOOKS_READ})

    # §7, FAP's one example assessment.
    for u in urls_in(section(md, "Appendix B", "7. Non-exam requirements")):
        doc = "Example Final Assessment" if "assessment" in u else "Model Solution"
        out.append(entry("SOA", "FAP", "2020", doc, u, f"{SOA}/education/exam-req/edu-module-fap-detail/", "B §7"))
    return out


COURSE_CODE = {  # course page slug → the course's own name
    "cfe-101": "CFE 101", "cfe-201": "CFE 201", "cp-311": "CP 311", "cp-312": "CP 312",
    "cp-321": "CP 321", "cp-341": "CP 341", "cp-351": "CP 351", "gh-101": "GH 101",
    "gh-201c": "GH 201-C", "gh-201u": "GH 201-U", "gh-301": "GH 301", "gi-101": "GI 101",
    "gi-201": "GI 201", "gi-301": "GI 301", "gi-302": "GI 302", "ila-101": "ILA 101",
    "ila-201i": "ILA 201-I", "ila-201u": "ILA 201-U", "inv-101": "INV 101", "inv-201": "INV 201",
    "ret-101": "RET 101", "ret-201": "RET 201", "ret-301": "RET 301",
}


def appendix_d(md: str, skipped: list[str]) -> list[dict]:
    """The curated sets and case studies off each FSA course page."""
    out: list[dict] = []
    block = re.search(r"```\n(.*?)```", section(md, "Appendix D"), re.S)
    if not block:
        return out
    course = None
    keep = False
    seen: set[tuple[str, str]] = set()
    for line in block.group(1).splitlines():
        m = re.match(r"^=== (\S+)", line)
        if m:
            course, keep = m.group(1), False
            continue
        if course is None:
            continue
        if "Relevant Past Exam Materials" in line or line.startswith("Case Study"):
            keep = True
            continue
        if line.startswith(("Syllabus Materials", "Syllabus Updates", "Supplemental Study Materials")):
            keep = False
            continue
        lm = re.match(r"^\[(/[^\]]+)\]\s*(.*)$", line)
        if not (keep and lm) or not DOC_EXT_RE.search(lm.group(1)):
            continue
        label = re.sub(r"\s*\[/[^\]]+\]$", "", lm.group(2)).strip()
        if "Workbook with Examples of Excel Functions" in label:
            continue
        name = COURSE_CODE.get(course)
        if not name:
            skipped.append(f"D {course}: no course name known")
            continue
        url = SOA + lm.group(1)
        if (name, url) in seen:
            continue
        seen.add((name, url))
        suffix = Path(lm.group(1)).suffix.lstrip(".")
        kind = "case study " + suffix if "case-study" in lm.group(1) else \
            "guided examples " + suffix if "guided-examples" in lm.group(1) else \
            "curated " + re.sub(r"\s+–.*$", "", label).lower()
        out.append(entry("SOA", name, "", f"{label}" if "case-study" not in lm.group(1) else f"Case Study ({label})",
                         url, f"{SOA}/education/exam-req/fsa2025/{course}/", "D", kind))
    return out


# ─── Appendix C — CIA and other bodies ────────────────────────────────────────

def india_page(template: str, exam: str) -> str:
    """The IAI listing for one subject: the appendix prints its subject ids as
    `<188 SP7 | 189 SP8 | 180 SA3>` in place of the last query value."""
    m = re.search(r"<([^>]+)>", template)
    if not m:
        return template
    ids = dict(reversed(p.split()) for p in m.group(1).split("|") if len(p.split()) == 2)
    return template[: m.start()] + ids.get(exam, m.group(0)) + template[m.end():]


def appendix_c(md: str, skipped: list[str]) -> list[dict]:
    out: list[dict] = []
    for rows in tables(section(md, "Appendix C", "The documents")):
        for r in rows:
            urls = urls_in(r.get("document url", ""))
            if not urls:
                continue
            doc = clean(r["document"])
            kind = doc.split(";")[0]
            kind = "excel files" if "Excel files" in kind else "sample solutions" if "Sample Solutions" in kind else \
                "questions " + kind.split("Exam Questions, ")[1].split(" (")[0] if "Exam Questions, " in kind else "paper"
            out.append(entry("CIA", clean(r["exam"]), clean(r["sitting"]), doc, urls[0],
                             clean(r["page url"]), "C Part A", kind))

    other = section(md, "Appendix C", "Part B")
    india = re.search(r"Listing `([^`]+)`", other)
    for rows in tables(other):
        for r in rows:
            urls = urls_in(r.get("url", ""))
            if not urls:
                continue
            body = clean(r["body"])
            if body == "CAS":
                continue  # the 6I workbooks, already in Appendix A §2
            exam = clean(r["exam"])
            if body == "AICT":
                # The table's document column is the page's relative link; the
                # appendix calls every one "question paper with solutions".
                page, doc, kind = AICT_PAGE, f"Question paper with solutions ({clean(r['document'])})", "paper"
            else:
                page = india_page(india.group(1), exam) if india else ""
                doc = clean(r.get("document", ""))
                kind = doc
            out.append(entry(body, exam, clean(r["sitting"]), doc, urls[0], page, "C Part B", kind))
    return out


# ─── Building ─────────────────────────────────────────────────────────────────

def build_entries(md: str) -> tuple[list[dict], list[str]]:
    skipped: list[str] = []
    entries = appendix_a(md, skipped) + appendix_b(md, skipped) + appendix_d(md, skipped) + appendix_c(md, skipped)
    # One entry an address: a document listed twice (the 6I workbooks in A and C) is the first listing's.
    seen: dict[str, dict] = {}
    ids: dict[str, int] = {}
    out = []
    for e in entries:
        if e["url"] in seen:
            continue
        seen[e["url"]] = e
        n = ids.get(e["id"], 0)
        ids[e["id"]] = n + 1
        if n:
            e["id"] = f"{e['id']}-{n + 1}"
        out.append(e)
    return out, skipped


def merge(new: list[dict], old: list[dict]) -> list[dict]:
    """Carry each hash over while the entry's address is unchanged."""
    by_url = {e["url"]: e for e in old}
    for e in new:
        prev = by_url.get(e["url"])
        if prev and prev.get("sha256"):
            for k in ("sha256", "bytes", "hashed"):
                e[k] = prev.get(k)
    return new


def load(path: Path = MANIFEST) -> dict:
    if not path.is_file():
        return {"documents": []}
    return json.loads(path.read_text(encoding="utf-8"))


def dump(manifest: dict, path: Path = MANIFEST) -> None:
    path.write_text(json.dumps(manifest, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")


def manifest_from(md: str, old: dict) -> tuple[dict, list[str]]:
    entries, skipped = build_entries(md)
    return {
        "about": "Built by scripts/question_sources.py from docs/question-sources.md, Appendices A to D. "
                 "Never hand-edit: rebuild, then `hash`.",
        "read": READ,
        "documents": merge(entries, old.get("documents", [])),
    }, skipped


def find(manifest: dict, key: str) -> dict | None:
    """An entry by id, or by its URL."""
    for e in manifest["documents"]:
        if key in (e["id"], e["url"]):
            return e
    return None


def by_url(url: str, path: Path = MANIFEST) -> dict | None:
    """The manifest's entry for an address, for a caller that holds only the URL."""
    return find(load(path), url)


# ─── Fetching ─────────────────────────────────────────────────────────────────

def _vs():
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import verify_sources  # noqa: E402
    return verify_sources


def stream_hash(url: str) -> tuple[str, int, str]:
    """(sha256, bytes, final URL) of a document, read in chunks and never kept.

    `hash` covers hundreds of documents, most of which no conversion has
    reached yet, so it doesn't fill the shared cache with them: a conversion
    fetches its own file through `path`, which holds the cached copy to the
    hash recorded here."""
    import hashlib
    import urllib.request
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import resource_extract as RE  # noqa: E402 — its user agent, so both fetch alike
    req = urllib.request.Request(url, headers={"User-Agent": RE.UA, "Accept": "*/*"})
    digest, n = hashlib.sha256(), 0
    with urllib.request.urlopen(req, timeout=120) as resp:
        while chunk := resp.read(1 << 16):
            digest.update(chunk)
            n += len(chunk)
        return digest.hexdigest(), n, resp.geturl()


def hash_entries(manifest: dict, select, refresh: bool = False, fetcher=stream_hash) -> list[str]:
    notes = []
    for e in manifest["documents"]:
        if not select(e) or (e["sha256"] and not refresh):
            continue
        try:
            sha, n, _final = fetcher(e["url"])
        except Exception as exc:  # noqa: BLE001 — report it and go on to the next document
            notes.append(f"FAILED {e['id']}: {exc}")
            continue
        if e["sha256"] and e["sha256"] != sha:
            notes.append(f"CHANGED {e['id']}: {e['sha256'][:12]} → {sha[:12]} (the publisher replaced it)")
        e["sha256"], e["bytes"], e["hashed"] = sha, n, date.today().isoformat()
        notes.append(f"ok {e['id']} {sha[:12]} {n:,} bytes")
    return notes


def cached_path(e: dict) -> Path:
    """The document's bytes in the shared cache, fetched if needed and held to its hash."""
    vs = _vs()
    meta = vs.fetch(e["url"], ocr=False)
    if e["sha256"] and meta["sha256"] != e["sha256"]:
        raise SystemExit(f"{e['id']}: cached sha256 {meta['sha256'][:12]} ≠ manifest {e['sha256'][:12]}")
    return vs.source_dir(e["url"]) / meta["file"]


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("build")
    sub.add_parser("check")
    h = sub.add_parser("hash")
    h.add_argument("--exam")
    h.add_argument("--body")
    h.add_argument("--id")
    h.add_argument("--refresh", action="store_true")
    for name in ("show", "path"):
        s = sub.add_parser(name)
        s.add_argument("id")
    args = ap.parse_args(argv)

    md = DOC.read_text(encoding="utf-8")
    old = load()
    if args.cmd in ("build", "check"):
        manifest, skipped = manifest_from(md, old)
        if args.cmd == "check":
            stale = [e["url"] for e in manifest["documents"]] != [e["url"] for e in old.get("documents", [])]
            print("manifest is stale: run `question_sources.py build`" if stale else
                  f"manifest matches the appendices ({len(old.get('documents', []))} documents)")
            return 1 if stale else 0
        dump(manifest)
        docs = manifest["documents"]
        bodies: dict[str, int] = {}
        for e in docs:
            bodies[e["body"]] = bodies.get(e["body"], 0) + 1
        print(f"{len(docs)} documents ({', '.join(f'{b} {n}' for b, n in bodies.items())}); "
              f"{sum(1 for e in docs if e['sha256'])} hashed")
        for s in skipped:
            print(f"  not listed: {s}")
        return 0
    if args.cmd == "hash":
        def select(e: dict) -> bool:
            return ((not args.exam or e["exam"] == args.exam) and (not args.body or e["body"] == args.body)
                    and (not args.id or e["id"] == args.id))
        try:
            for note in hash_entries(old, select, args.refresh):
                print(note, flush=True)
        finally:
            dump(old)
        return 0
    e = find(old, args.id)
    if not e:
        print(f"no document {args.id!r} in the manifest", file=sys.stderr)
        return 1
    if args.cmd == "show":
        print(json.dumps(e, indent=1, ensure_ascii=False))
        return 0
    print(cached_path(e))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
