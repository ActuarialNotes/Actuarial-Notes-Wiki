#!/usr/bin/env python3
"""syllabus_watch.py — is each exam page still on the syllabus its body posts?

For every exam page it opens the examining body's own page for the exam (and the
SOA's `study/` tab), collects every syllabus / content-outline document linked
there, and compares it with what the vault holds:

  current      the recorded document is linked, and its bytes are unchanged
  reposted     same address, different bytes (re-read the document)
  newer        the body links a syllabus the vault has not read
  not-linked   the recorded document is no longer on the body's page
  unreachable  the page or document would not load (says nothing either way)

"Recorded" is every sha256 the page's `syllabus:` or `verification:` block, its
`.verify/` log, or `.syllabus/<id>/syllabus.json` names, and every one in
`.syllabus/seen.json` — documents read and found to change nothing on the page,
with what was compared — so a document already read never reads as new. Nothing is written to the vault:
a syllabus is re-read with syllabus_extract.py (SOA, CIA) or by hand (CAS), and
the fact check recorded with verify_record.py. Standard library only.

    python3 scripts/syllabus_watch.py                 # every exam
    python3 scripts/syllabus_watch.py --exam cfe-101 --json out.json --keep DIR

Exit 1 when any exam is `reposted` or `newer`. docs/syllabus-pipeline.md.
"""
from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import ssl
import sys
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import syllabus_extract as SX  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
SOA = "https://www.soa.org/education/exam-req/"
CAS = "https://www.casact.org/exam/"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36"

# The body's page for each exam, as quiz/src/data/examSittingDetails.ts names it.
PAGES: dict[str, str] = {
    "p-1": SOA + "edu-exam-p-detail/", "fm-2": SOA + "edu-exam-fm-detail/",
    "fam-1": SOA + "edu-exam-fam/", "srm-1": SOA + "edu-exam-srm-detail/",
    "pa-1": SOA + "edu-exam-pa-detail/", "altam-1": SOA + "edu-exam-altam/",
    "astam-1": SOA + "edu-exam-astam/", "atpa-1": SOA + "edu-exam-atpa/",
    "vee-ms": SOA + "edu-vee/", "vee-econ": SOA + "edu-vee/", "vee-af": SOA + "edu-vee/",
    "mas-i": CAS + "exam-mas-i-modern-actuarial-statistics-i",
    "mas-ii": CAS + "exam-mas-ii-modern-actuarial-statistics-ii",
    "5-1": CAS + "exam-5-basic-ratemaking-and-est-claim-liabilities",
    "6c-1": CAS + "exam-6c-regulation-and-financial-reporting-canada",
    "6u-1": CAS + "exam-6u-regulation-and-financial-reporting-us",
    "7-1": CAS + "exam-7-advanced-estimation-claims-liabilities",
    "8-1": CAS + "exam-8-advanced-ratemaking", "9-1": CAS + "exam-9-risk-management-actuaries",
    "pcpa-1": CAS + "property-casualty-predictive-analytics-pcpa",
}
_DISC = "https://www.casact.org/exams-admissions/exams/acas-exams/cas-data-and-insurance-series-courses"
PAGES.update({
    "disc-da": _DISC, "disc-rm": _DISC, "disc-ia": _DISC,
    "6i-1": CAS + "exam-6-international",
    "6t-1": CAS + "exam-6t-regulation-and-financial-reportingtaipei",
    "paf-1": SOA + "edu-exam-paf/", "asf-1": SOA + "course-info/edu-exam-asf/",
    "fap-1": SOA + "edu-module-fap-detail/", "dmac-1": SOA + "edu-module-dmac-detail/",
})
# No document: the body's web page is the syllabus. Read these by eye.
WEB_PAGES = {
    "cop-1": "https://www.casact.org/exams-admissions/exams/acas-exams/course-professionalism",
    "apc-1": SOA + "course-info/edu-apc-course-info/", "fac-1": SOA + "course-info/edu-fac-course-info/",
}
SEEN = ROOT / ".syllabus" / "seen.json"

LINK_RE = re.compile(r'<a\b[^>]*?href="([^"]+)"[^>]*>(.*?)</a>', re.I | re.S)
SYLLABUS_RE = re.compile(r"syllab|content[ _-]*outline|_CO_|objectives|guidelines for approval|vee-guidelines", re.I)
DOC_RE = re.compile(r"\.pdf(?:$|\?)|dl_file\.php", re.I)
SHA_RE = re.compile(r"\b[0-9a-f]{64}\b")


def get(url: str, tries: int = 3) -> bytes:
    url = urllib.parse.quote(html.unescape(url), safe=":/?&=%#+,;@()'")
    err: Exception | None = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
            with urllib.request.urlopen(req, timeout=60, context=ssl.create_default_context()) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001 — reported, never swallowed
            err = e
            time.sleep(2 * (i + 1))
    raise RuntimeError(f"{url}: {err}")


def app_links() -> dict[str, str]:
    """wiki id → the PDF behind the study guide's Official syllabus button."""
    text = (ROOT / "quiz/src/data/examPdfLinks.ts").read_text(encoding="utf-8")
    text = text[text.index("const SYLLABUS_PDF_LINKS"):]
    return dict(re.findall(r"^\s+'?([\w-]+)'?:\s*\{\s*url:\s*'([^']+)'", text, re.M))


def exam_page(row: dict) -> str | None:
    wid = row["wiki_id"]
    if wid in PAGES:
        return PAGES[wid]
    j = ROOT / ".syllabus" / wid / "syllabus.json"
    if j.exists() and row["body"] == "CIA":
        return json.loads(j.read_text(encoding="utf-8")).get("source_page")
    if wid in SX.SOURCES:
        return f"{SOA}fsa2025/{wid}/"
    return None


def recorded(row: dict) -> set[str]:
    shas: set[str] = set()
    for p in (ROOT / row["page"], ROOT / ".verify" / row["page"], ROOT / ".verify" / ("Exam " + row["page"]),
              ROOT / ".syllabus" / row["wiki_id"] / "syllabus.json"):
        if p.exists():
            shas |= set(SHA_RE.findall(p.read_text(encoding="utf-8")))
    if SEEN.exists():
        shas |= set(json.loads(SEEN.read_text(encoding="utf-8")).get(row["wiki_id"], {}))
    return shas


def links_in(text: str, base: str) -> dict[str, str]:
    """The syllabus-like documents one web page links, address → label."""
    docs: dict[str, str] = {}
    for href, label in LINK_RE.findall(text):
        label = " ".join(re.sub(r"<[^>]+>", " ", html.unescape(label)).split())
        full = urllib.parse.urljoin(base, html.unescape(href))
        if DOC_RE.search(full) and (SYLLABUS_RE.search(label) or SYLLABUS_RE.search(full)):
            docs.setdefault(full.split("#")[0], label)
    return docs


def documents(page_url: str) -> tuple[dict[str, str], list[str]]:
    """Every syllabus-like document on the exam's page and its study tab."""
    docs: dict[str, str] = {}
    errs: list[str] = []
    urls = [page_url] + ([page_url.rstrip("/") + "/study/"] if "soa.org" in page_url else [])
    for i, u in enumerate(urls):
        try:
            text = get(u, 3 if i == 0 else 1).decode("utf-8", "replace")
        except RuntimeError as e:
            if i == 0:
                errs.append(str(e))
            continue
        for full, label in links_in(text, u).items():
            docs.setdefault(full, label)
    return docs, errs


def norm(url: str) -> str:
    return urllib.parse.unquote(url).lower().split("#")[0]


def check(row: dict, link: str | None, keep: Path | None) -> dict:
    wid, page = row["wiki_id"], exam_page(row)
    out: dict = {"exam": wid, "body": row["body"], "vault_page": row["page"], "exam_page": page, "docs": [], "notes": []}
    if not page and not link:
        if wid in WEB_PAGES:
            out["notes"].append(f"read by eye: {WEB_PAGES[wid]}")
        return {**out, "verdict": "no-document"}
    docs, errs = documents(page) if page else ({}, [])
    out["notes"] += errs
    known = recorded(row)
    listed = {norm(u) for u in docs}
    if link:
        docs.setdefault(link, "(the app's syllabus button)") if norm(link) not in listed else None
    verdicts = []
    for url, label in docs.items():
        try:
            data = get(url)
        except RuntimeError as e:
            out["docs"].append({"url": url, "label": label, "state": "unreachable", "error": str(e)})
            verdicts.append("unreachable")
            continue
        sha = hashlib.sha256(data).hexdigest()
        ours = bool(link) and norm(url) == norm(link)
        if sha in known:
            # A page that lists no syllabus at all (the CIA's fill theirs in by
            # script) says nothing about ours; only one that lists others does.
            state = "current" if norm(url) in listed or not listed else "not-linked"
        else:
            state = "reposted" if ours else "newer"
        out["docs"].append({"url": url, "label": label, "sha256": sha, "bytes": len(data), "state": state})
        verdicts.append(state)
        if keep:
            keep.mkdir(parents=True, exist_ok=True)
            (keep / f"{wid}--{sha[:8]}.pdf").write_bytes(data)
    rank = ["reposted", "newer", "unreachable", "not-linked", "current"]
    out["verdict"] = next((r for r in rank if r in verdicts), "unreachable" if errs else "no-document")
    return out


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--exam", action="append", help="a wiki id (cfe-101); repeatable")
    ap.add_argument("--json", help="write the full result here")
    ap.add_argument("--keep", help="keep each document fetched in this folder")
    args = ap.parse_args(argv)
    rows = json.loads((ROOT / "scripts/exam_catalog.json").read_text(encoding="utf-8"))["exams"]
    if args.exam:
        rows = [r for r in rows if r["wiki_id"] in args.exam]
    links = app_links()
    keep = Path(args.keep) if args.keep else None
    with ThreadPoolExecutor(6) as pool:
        results = list(pool.map(lambda r: check(r, links.get(r["wiki_id"]), keep), rows))
    for r in results:
        print(f"{r['verdict']:12} {r['vault_page']}")
        for d in r["docs"]:
            if d["state"] != "current":
                print(f"             {d['state']}: {d['label']} — {d['url']}")
        for n in r["notes"]:
            print(f"             note: {n}")
    if args.json:
        Path(args.json).write_text(json.dumps(results, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    return 1 if any(r["verdict"] in ("reposted", "newer") for r in results) else 0


if __name__ == "__main__":
    sys.exit(main())
