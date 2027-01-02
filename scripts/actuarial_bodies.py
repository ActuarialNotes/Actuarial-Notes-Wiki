#!/usr/bin/env python3
"""
actuarial_bodies.py — the database of the world's actuarial bodies and their exams,
`scripts/actuarial_bodies.json` (roadmap C25).

It answers one question: which examining body could the vault cover next? Each entry says how a
body's members qualify, every exam it sets, and whether its syllabus and papers are open.

Usage:
  python3 scripts/actuarial_bodies.py check            # the file is whole, and the doc matches it
  python3 scripts/actuarial_bodies.py build            # write docs/actuarial-bodies.md from it
  python3 scripts/actuarial_bodies.py screen           # C25's four tests, body by body
  python3 scripts/actuarial_bodies.py show <id>        # one body and its exams
  python3 scripts/actuarial_bodies.py links            # fetch every address, list what fails

Rules kept here:

- **Nothing is invented.** A name, code or address is transcribed from a page listed under the
  body's `sources`. What wasn't found is null or "unknown", and `not_confirmed` says so.
- **SOA, CAS and CIA exams are never typed here.** Their rows carry `exams_from: "exam_catalog"`
  and are read from `scripts/exam_catalog.json`.
- **`terms_allow` is a reading, not legal advice**: "yes" only where the body's own words permit
  reuse on a site like this one; "ask" where they reserve rights or limit the use.

Standard library only.
"""

from __future__ import annotations

import json
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "scripts" / "actuarial_bodies.json"
CATALOG = ROOT / "scripts" / "exam_catalog.json"
DOC = ROOT / "docs" / "actuarial-bodies.md"
START, END = "<!-- generated: actuarial_bodies.py build -->", "<!-- /generated -->"

ENUMS = {
    "kind": {"professional", "regulator", "exam-board", "regional", "international"},
    "iaa": {"full", "associate", None},
    "route": {"own-exams", "state-exam", "university", "other-body", "mixed", "none", "unknown"},
    "syllabus_open": {"yes", "partly", "no", "unknown"},
    "questions_open": {"yes", "partly", "no", "unknown"},
    "terms_allow": {"yes", "ask", "no", "unknown"},
    "confidence": {"high", "medium", "low"},
}
EXAM_KINDS = {"exam", "module", "course", "project", "professionalism", "experience"}
EXAM_STATUS = {"current", "announced", "retiring"}
ROUTE_LABEL = {
    "own-exams": "Own exams", "state-exam": "State exam", "university": "University",
    "other-body": "Another body's exams", "mixed": "Mixed", "none": "Membership only",
    "unknown": "Not found",
}


def load() -> dict:
    return json.loads(DATA.read_text(encoding="utf-8"))


def exams_of(body: dict) -> list[dict]:
    """A body's exams; the three the vault covers are read from the exam catalogue."""
    if body.get("exams_from") == "exam_catalog":
        rows = json.loads(CATALOG.read_text(encoding="utf-8"))["exams"]
        return [
            {"code": r["exam_id"], "name": r["page"].removesuffix(".md"), "stage": None,
             "kind": "exam", "status": "current", "url": None}
            for r in rows if r["body"] == body["short"]
        ]
    return body["exams"]


def problems(data: dict) -> list[str]:
    out: list[str] = []
    ids = [b["id"] for b in data["bodies"]]
    out += [f"{i}: id used twice" for i in sorted({i for i in ids if ids.count(i) > 1})]
    for b in data["bodies"]:
        who = b["id"]
        for key, allowed in ENUMS.items():
            if b.get(key) not in allowed:
                out.append(f"{who}: {key} is {b.get(key)!r}")
        for other in b["relies_on"]:
            if other not in ids:
                out.append(f"{who}: relies on {other!r}, which has no entry")
        if not b["sources"] and not b["not_confirmed"]:
            out.append(f"{who}: no source, and nothing says why")
        if b["confidence"] == "high" and not b["sources"]:
            out.append(f"{who}: high confidence without a source")
        if b.get("exams_from") and b["exams"]:
            out.append(f"{who}: exams are typed here and read from the catalogue")
        seen = set()
        for e in b["exams"]:
            if not e["name"]:
                out.append(f"{who}: an exam has no name")
            if e["kind"] not in EXAM_KINDS or e["status"] not in EXAM_STATUS:
                out.append(f"{who}: {e['name']}: kind {e['kind']!r}, status {e['status']!r}")
            key = (e["code"], e["name"], e["stage"])
            if key in seen:
                out.append(f"{who}: {e['code'] or e['name']} listed twice")
            seen.add(key)
        for url in urls(b):
            if not url.startswith(("https://", "http://")):
                out.append(f"{who}: not an address: {url}")
    return out


def urls(b: dict) -> list[str]:
    found = [b["website"], b["syllabus_url"], b["questions_url"], b["terms_url"]]
    found += [s["url"] for s in b["sources"]] + [e["url"] for e in b["exams"]]
    return list(dict.fromkeys(u for u in found if u))


def sets_exams(b: dict) -> bool:
    return any(e["kind"] == "exam" for e in exams_of(b))


def screen(b: dict) -> dict[str, str]:
    """C25's four tests. Each is yes, partly, no or unknown."""
    langs = b["languages"]
    english = "unknown" if not langs else "no" if "English" not in langs else "yes" if len(langs) == 1 else "partly"
    return {
        "syllabus": b["syllabus_open"],
        "questions": b["questions_open"],
        "english": english,
        "terms": b["terms_allow"],
    }


def score(b: dict) -> int:
    s = screen(b)
    return ({"yes": 4, "partly": 1}.get(s["english"], 0) + sum({"yes": 2, "partly": 1}.get(s[k], 0) for k in ("syllabus", "questions"))
            + {"yes": 2, "ask": 1}.get(s["terms"], 0))


def candidates(data: dict) -> list[dict]:
    """Bodies that set exams and aren't covered, the best placed first."""
    rows = [b for b in data["bodies"] if sets_exams(b) and not b.get("exams_from")]
    return sorted(rows, key=lambda b: (-score(b), b["country"], b["name"]))


def cell(text: object) -> str:
    return str(text if text not in (None, "") else "—").replace("|", "\\|").replace("\n", " ")


def label(b: dict) -> str:
    name = f"{b['name']} ({b['short']})" if b["short"] and b["short"] != b["name"] else b["name"]
    return f"[{cell(name)}]({b['website']})" if b["website"] else cell(name)


def across_countries(b: dict) -> bool:
    return b["country"].startswith(("Regional", "Europe", "International"))


def render(data: dict) -> str:
    bodies = data["bodies"]
    full = sum(b["iaa"] == "full" for b in bodies)
    assoc = sum(b["iaa"] == "associate" for b in bodies)
    setters = [b for b in bodies if sets_exams(b)]
    n_exams = sum(len(exams_of(b)) for b in bodies)
    L = [START, "", f"**{len(bodies)} bodies in {len({b['country'] for b in bodies if not across_countries(b)})} "
         f"countries and territories** ({full} full and {assoc} associate members of the International Actuarial "
         f"Association). {len(setters)} set at least one exam, and {n_exams} exams and requirements are listed.", "",
         "## The four tests, for every body that sets exams", "",
         "| Body | Country | Syllabus open | Questions open | English | Terms allow use | Exams listed | Read |",
         "|---|---|---|---|---|---|---:|---|"]
    for b in candidates(data):
        s = screen(b)
        L.append(f"| {label(b)} | {cell(b['country'])} | {s['syllabus']} | {s['questions']} | {s['english']} | "
                 f"{s['terms']} | {len(b['exams'])}{'' if b['exams_complete'] else '+'} | {b['confidence']} |")
    L += ["", "A `+` means the list may be short: the body's own full list wasn't seen.", "",
          "## Every body, by country", "",
          "| Country | Body | IAA | How members qualify | |", "|---|---|---|---|---|"]
    for b in sorted(bodies, key=lambda b: (b["country"], b["name"])):
        L.append(f"| {cell(b['country'])} | {label(b)} | {b['iaa'] or '—'} | {ROUTE_LABEL[b['route']]} | {cell(b['route_note'])} |")
    L += ["", "## Where no body was found", "", "| Country | What was found |", "|---|---|"]
    L += [f"| {cell(x['country'])} | {cell(x['note'])} |" for x in data["no_body_found"]]
    L += ["", "## Every exam", ""]
    for b in sorted(setters, key=lambda b: (b["country"], b["name"])):
        if b.get("exams_from"):
            L += [f"### {b['short']}", "", f"{len(exams_of(b))} requirements, in `scripts/exam_catalog.json`.", ""]
            continue
        L += [f"### {b['short'] or b['name']} ({b['country']})", ""]
        if b["questions_note"]:
            L += [f"Papers: {b['questions_note']}", ""]
        if b["terms"]:
            L += [f"Terms: {b['terms']}", ""]
        if b["not_confirmed"]:
            L += [f"Not confirmed: {b['not_confirmed']}", ""]
        L += ["| Code | Name | Stage | Kind | Status |", "|---|---|---|---|---|"]
        for e in b["exams"]:
            name = cell(e["name"]) + (f" ({cell(e['name_en'])})" if e.get("name_en") else "")
            name = f"[{name}]({e['url']})" if e["url"] else name
            L.append(f"| {cell(e['code'])} | {name} | {cell(e['stage'])} | {e['kind']} | {e['status']} |")
        L.append("")
    return "\n".join(L + [END])


def with_generated(doc: str, block: str) -> str:
    return doc[: doc.index(START)] + block + doc[doc.index(END) + len(END):]


def probe(url: str) -> tuple[str, str]:
    try:
        # Addresses are kept as the page prints them, so letters outside ASCII are encoded here.
        req = urllib.request.Request(quote(url, safe="%/:?=&#+,;@!$'()*[]~"), headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=8) as r:
            return url, str(r.status)
    except Exception as err:  # a dead link is the finding, whatever raised it
        return url, str(getattr(err, "code", None) or type(err).__name__)


def main(argv: list[str]) -> int:
    command = argv[0] if argv else "check"
    data = load()
    if command == "check":
        found = problems(data)
        doc = DOC.read_text(encoding="utf-8")
        if with_generated(doc, render(data)) != doc:
            found.append("docs/actuarial-bodies.md is out of date: run `python3 scripts/actuarial_bodies.py build`")
        print("\n".join(found) or f"{len(data['bodies'])} bodies, no problems")
        return 1 if found else 0
    if command == "build":
        DOC.write_text(with_generated(DOC.read_text(encoding="utf-8"), render(data)), encoding="utf-8")
        return 0
    if command == "screen":
        for b in candidates(data):
            print(f"{score(b):>2}  {b['id']:<24} " + "  ".join(f"{k}:{v}" for k, v in screen(b).items()))
        return 0
    if command == "show" and len(argv) > 1:
        for b in data["bodies"]:
            if b["id"] == argv[1]:
                print(json.dumps({**b, "exams": exams_of(b)}, ensure_ascii=False, indent=2))
                return 0
        print(f"no body {argv[1]!r}")
        return 1
    if command == "links":
        every = list(dict.fromkeys(u for b in data["bodies"] for u in urls(b)))
        with ThreadPoolExecutor(32) as pool:
            bad = [(u, s) for u, s in pool.map(probe, every) if not s.startswith("2")]
        print("\n".join(f"{s}  {u}" for u, s in bad), f"\n{len(every) - len(bad)} of {len(every)} opened")
        return 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
