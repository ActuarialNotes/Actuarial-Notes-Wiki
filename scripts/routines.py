#!/usr/bin/env python3
"""routines.py: what is due today, and the log of what ran (docs/routines.md).

Each routine is one file, `.routines/<id>.md`: when it runs, where, and the steps.
`/daily` (.claude/commands/daily.md) asks this script what is due, runs it, and
records each outcome in `.routines/log/<year>/`.

    python3 scripts/routines.py due                    # what to run today
    python3 scripts/routines.py show syllabi           # one routine's steps
    python3 scripts/routines.py list                   # every routine, last and next run
    python3 scripts/routines.py calendar --days 31     # what falls on each day
    python3 scripts/routines.py record syllabi done --note "FM: new edition" --ref "#2510"
    python3 scripts/routines.py check                  # every file is well formed

`when:` in a routine's frontmatter is one of

    daily | weekdays | weekly Mon[, Thu] | every 14 days from 2027-01-05
    monthly 5 | quarterly 01-20 (that date and every third month after it)
    yearly 10-08[, 04-01] | on 2027-03-01[, 2027-06-01]
    sitting start -28 | sitting end +10 | sitting results +0

`sitting` dates are read from quiz/src/data/examSittings.ts and
examSittingDetails.ts, so a corrected exam date moves the routine with it.

A missed routine stays due until it runs, and runs once however often it was
missed. The log on open pull requests counts, so a day that isn't merged yet
isn't run twice. Standard library only.
"""

from __future__ import annotations

import argparse
import calendar as cal
import datetime as dt
import hashlib
import json
import os
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass, field
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent
DIR = ROOT / ".routines"
SITTINGS = ROOT / "quiz" / "src" / "data" / "examSittings.ts"
DETAILS = ROOT / "quiz" / "src" / "data" / "examSittingDetails.ts"
REPO = "ActuarialNotes/Actuarial-Notes-Wiki"

ZONE = ZoneInfo("America/Toronto")
START = dt.date(2027, 1, 2)      # nothing is overdue from before the system existed
SESSIONS_A_DAY = 2               # separate sessions `/daily` starts in one day; the rest wait
RETRY = {"launched": 3, "blocked": 7}   # days before an unfinished or blocked run is due again
FINISHED = {"done", "nothing", "skipped"}
OUTCOMES = sorted(FINISHED | set(RETRY))

DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
GROUPS = ["Daily", "Weekly", "Every two weeks", "Monthly", "Quarterly", "Yearly", "Precise dates"]
KEYS = {"title", "when", "runs", "order", "needs"}


# ── Schedules ────────────────────────────────────────────────────────────────

@dataclass(frozen=True)
class Occurrence:
    day: dt.date
    what: str = ""               # the exams, for a date that comes from a sitting


@dataclass(frozen=True)
class Sitting:
    exam: str
    start: dt.date
    end: dt.date
    results: tuple[dt.date, ...] = ()


def read_sittings(sittings: str | None = None, details: str | None = None) -> list[Sitting]:
    text = SITTINGS.read_text(encoding="utf-8") if sittings is None else sittings
    more = DETAILS.read_text(encoding="utf-8") if details is None else details
    results: dict[tuple[str, str], set[str]] = {}
    for block in more.split("\n  {\n")[1:]:
        block = block.split("\n  },")[0]
        named = re.search(r"^    examIds: \[([^\]]*)\]", block, re.M)
        if not named:
            continue
        exams = re.findall(r"'([^']+)'", named[1])
        start = re.search(r"startDate: '([\d-]+)'", block)[1]
        for day in re.findall(r"kind: 'results'.*?date: '([\d-]+)'", block):
            for exam in exams:
                results.setdefault((exam, start), set()).add(day)
    row = re.compile(r"^\s*\{ examId: '([^']+)',\s*format: '[^']+',\s*startDate: '([\d-]+)',\s*"
                     r"endDate: (?:null|'([\d-]+)')", re.M)
    ends: dict[tuple[str, str], str] = {}
    for exam, start, end in row.findall(text):
        # The paper day and the computer window start together: the sitting ends with the later.
        ends[exam, start] = max(ends.get((exam, start), ""), end or start)
    day = dt.date.fromisoformat
    return sorted((Sitting(exam, day(start), day(end), tuple(sorted(map(day, results.get((exam, start), ())))))
                   for (exam, start), end in ends.items()), key=lambda s: (s.start, s.exam))


def month_day(year: int, month: int, day: int) -> dt.date:
    """That date, or the month's last day when the month is shorter."""
    return dt.date(year, month, min(day, cal.monthrange(year, month)[1]))


def parse_month_days(text: str) -> list[tuple[int, int]]:
    pairs = []
    for part in text.split(","):
        m = re.fullmatch(r"(\d\d)-(\d\d)", part.strip())
        if not m:
            raise ValueError(f"expected MM-DD, got {part.strip()!r}")
        dt.date(2028, int(m[1]), int(m[2]))      # a real date
        pairs.append((int(m[1]), int(m[2])))
    return pairs


def group_of(when: str) -> str:
    kind = when.split()[0]
    return {"daily": "Daily", "weekdays": "Daily", "weekly": "Weekly", "every": "Every two weeks",
            "monthly": "Monthly", "quarterly": "Quarterly", "yearly": "Yearly"}.get(kind, "Precise dates")


def occurrences(when: str, first: dt.date, last: dt.date, sittings: list[Sitting]) -> list[Occurrence]:
    """Every date `when` names from `first` to `last`, both included."""
    kind, _, rest = when.partition(" ")
    rest = rest.strip()
    days = [first + dt.timedelta(n) for n in range((last - first).days + 1)]
    years = range(first.year, last.year + 1)

    if kind == "daily" and not rest:
        return [Occurrence(d) for d in days]
    if kind == "weekdays" and not rest:
        return [Occurrence(d) for d in days if d.weekday() < 5]
    if kind == "weekly":
        wanted = {DAYS.index(d.strip()) for d in rest.split(",")}
        return [Occurrence(d) for d in days if d.weekday() in wanted]
    if kind == "every":
        m = re.fullmatch(r"(\d+) days from (\d{4}-\d\d-\d\d)", rest)
        if not m or int(m[1]) < 1:
            raise ValueError(f"expected `every N days from YYYY-MM-DD`, got {when!r}")
        origin = dt.date.fromisoformat(m[2])
        return [Occurrence(d) for d in days if d >= origin and (d - origin).days % int(m[1]) == 0]
    if kind == "monthly":
        day = int(rest)
        if not 1 <= day <= 31:
            raise ValueError(f"no such day of the month: {day}")
        named = [month_day(y, m, day) for y in years for m in range(1, 13)]
    elif kind == "quarterly":
        ((month, day),) = parse_month_days(rest)
        named = [month_day(y, (month - 1 + 3 * q) % 12 + 1, day) for y in years for q in range(4)]
    elif kind == "yearly":
        named = [month_day(y, m, d) for y in years for m, d in parse_month_days(rest)]
    elif kind == "on":
        named = [dt.date.fromisoformat(d.strip()) for d in rest.split(",")]
    elif kind == "sitting":
        return sitting_occurrences(rest, first, last, sittings)
    else:
        raise ValueError(f"unknown schedule {when!r}")
    return [Occurrence(d) for d in sorted(set(named)) if first <= d <= last]


def sitting_occurrences(rest: str, first: dt.date, last: dt.date, sittings: list[Sitting]) -> list[Occurrence]:
    m = re.fullmatch(r"(start|end|results) ([+-]\d+)", rest)
    if not m:
        raise ValueError(f"expected `sitting start|end|results ±N`, got {rest!r}")
    shift, by_anchor = dt.timedelta(int(m[2])), {}
    for s in sittings:
        for anchor in {"start": (s.start,), "end": (s.end,), "results": s.results}[m[1]]:
            by_anchor.setdefault(anchor, set()).add(s.exam)
    # Exams sat the same week are one run: the fellowship exams fill five days in a row.
    weeks: list[tuple[list[dt.date], set[str]]] = []
    for anchor in sorted(by_anchor):
        if not weeks or (anchor - weeks[-1][0][0]).days >= 7:
            weeks.append(([], set()))
        weeks[-1][0].append(anchor)
        weeks[-1][1].update(by_anchor[anchor])
    found = []
    for anchors, exams in weeks:
        day = (anchors[-1] if m[1] == "end" else anchors[0]) + shift
        if day < START <= anchors[0] and shift.days < 0:
            day = START              # already inside the window when the system began
        # Getting ready for a sitting is pointless once it has begun.
        if first <= day <= last and not (shift.days < 0 and anchors[0] <= last):
            span = f"{anchors[0]}" + (f" to {anchors[-1]}" if len(anchors) > 1 else "")
            found.append(Occurrence(day, f"{', '.join(sorted(exams))} ({m[1]} {span})"))
    return found


# ── Routines and their log ───────────────────────────────────────────────────

@dataclass
class Routine:
    id: str
    title: str
    when: str
    runs: str                    # here | session
    order: int
    needs: str
    body: str
    group: str = ""


@dataclass
class Run:
    id: str
    date: dt.date
    outcome: str
    note: str = ""
    ref: str = ""


def parse_routine(path: Path) -> Routine:
    m = re.match(r"---\n(.*?)\n---\n(.*)", path.read_text(encoding="utf-8"), re.S)
    if not m:
        raise ValueError("no frontmatter")
    meta = {}
    for line in m[1].splitlines():
        key, sep, value = line.partition(":")
        if not sep or key not in KEYS:
            raise ValueError(f"unexpected frontmatter line {line!r}")
        meta[key] = value.strip()
    missing = {"title", "when", "runs", "order"} - set(meta)
    if missing:
        raise ValueError(f"missing {', '.join(sorted(missing))}")
    if meta["runs"] not in ("here", "session"):
        raise ValueError(f"runs: is `here` or `session`, not {meta['runs']!r}")
    occurrences(meta["when"], START, START, [])      # raises on a schedule it can't read
    return Routine(path.stem, meta["title"], meta["when"], meta["runs"], int(meta["order"]),
                   meta.get("needs", ""), m[2].strip(), group_of(meta["when"]))


def load_routines() -> list[Routine]:
    return sorted((parse_routine(p) for p in DIR.glob("*.md")), key=lambda r: (r.order, r.id))


def parse_log(text: str) -> list[Run]:
    runs = []
    for line in filter(str.strip, text.splitlines()):
        row = json.loads(line)
        runs.append(Run(row["id"], dt.date.fromisoformat(row["date"]), row["outcome"],
                        row.get("note", ""), row.get("ref", "")))
    return runs


def local_log() -> dict[str, list[Run]]:
    return {p.relative_to(DIR).as_posix(): parse_log(p.read_text(encoding="utf-8"))
            for p in sorted((DIR / "log").rglob("*.jsonl"))}


def gh(path: str, *more: str) -> str | None:
    """A GitHub API read, or None when it isn't there. Anything else raises."""
    got = subprocess.run(["gh", "api", path, *more], capture_output=True, text=True, timeout=30)
    if got.returncode and "404" in got.stderr + got.stdout:
        return None
    got.check_returncode()
    return got.stdout


def pull_request_log(year: int, have: set[str]) -> dict[str, list[Run]]:
    """The log files on this repository's open pull requests that aren't here yet.

    Only branches of the repository itself: a fork could claim everything ran.
    """
    pulls = json.loads(gh(f"repos/{REPO}/pulls?state=open&per_page=100") or "[]")
    heads = [p["head"]["sha"] for p in pulls if (p["head"]["repo"] or {}).get("full_name") == REPO]

    def listing(job):
        sha, y = job
        rows = json.loads(gh(f"repos/{REPO}/contents/.routines/log/{y}?ref={sha}") or "[]")
        return [(f"log/{y}/{r['name']}", sha) for r in rows if r["name"].endswith(".jsonl")]

    with ThreadPoolExecutor(8) as pool:
        jobs = [(sha, y) for sha in heads for y in (year - 1, year)]
        files = {name: sha for rows in pool.map(listing, jobs) for name, sha in rows if name not in have}
        texts = pool.map(lambda f: gh(f"repos/{REPO}/contents/.routines/{f[0]}?ref={f[1]}",
                                      "-H", "Accept: application/vnd.github.raw"), files.items())
        return {name: parse_log(text or "") for name, text in zip(files, texts)}


def all_runs(today: dt.date, offline: bool) -> list[Run]:
    log = local_log()
    if not offline:
        try:
            log.update(pull_request_log(today.year, set(log)))
        except (OSError, ValueError, subprocess.SubprocessError) as error:
            print(f"Couldn't read the open pull requests ({type(error).__name__}), so a run that isn't "
                  "merged yet may be listed again.", file=sys.stderr)
    return [run for runs in log.values() for run in runs]


# ── What is due ──────────────────────────────────────────────────────────────

@dataclass
class Due:
    routine: Routine
    since: dt.date               # the first date it was missed
    what: list[str] = field(default_factory=list)
    again: str = ""              # why it is back: an unfinished or blocked run


@dataclass
class Plan:
    here: list[Due]
    sessions: list[Due]
    waiting: list[Due]           # over the day's sessions
    unfinished: list[Run]        # launched, and not finished yet
    blocked: list[Run]


def state(runs: list[Run], rid: str) -> tuple[Run | None, Run | None]:
    """(the last finished run, a later launched or blocked one)."""
    # A launched run and its finish can share a date: the finish wins.
    mine = sorted((r for r in runs if r.id == rid), key=lambda r: (r.date, r.outcome in FINISHED))
    finished = next((r for r in reversed(mine) if r.outcome in FINISHED), None)
    return finished, (mine[-1] if mine and mine[-1].outcome in RETRY else None)


def make_plan(routines: list[Routine], runs: list[Run], today: dt.date, sittings: list[Sitting],
              cap: int = SESSIONS_A_DAY) -> Plan:
    here, sessions, unfinished, blocked = [], [], [], []
    for r in routines:
        finished, pending = state(runs, r.id)
        again = ""
        if pending:
            if (today - pending.date).days < RETRY[pending.outcome]:
                (unfinished if pending.outcome == "launched" else blocked).append(pending)
                continue
            again = f"{pending.outcome} on {pending.date}, never finished"
        first = max(START, finished.date + dt.timedelta(1)) if finished else START
        if first > today:
            continue
        missed = occurrences(r.when, first, today, sittings)
        if missed:
            (sessions if r.runs == "session" else here).append(
                Due(r, missed[0].day, [o.what for o in missed if o.what], again))
    # A day's routine is fresh again tomorrow, so the longest wait goes first within an order.
    for due in (here, sessions):
        due.sort(key=lambda d: (d.routine.order, d.since, d.routine.id))
    started_today = sum(run.date == today for run in unfinished)
    room = max(0, cap - started_today)
    return Plan(here, sessions[:room], sessions[room:], unfinished, blocked)


def next_day(r: Routine, today: dt.date, sittings: list[Sitting]) -> dt.date | None:
    later = occurrences(r.when, today + dt.timedelta(1), today + dt.timedelta(400), sittings) \
        if not r.when.startswith("sitting") else future_sittings(r.when, today, sittings)
    return later[0].day if later else None


def future_sittings(when: str, today: dt.date, sittings: list[Sitting], days: int = 400) -> list[Occurrence]:
    """Each coming date, asked as of that date (a sitting to get ready for hasn't begun by then)."""
    found = []
    for n in range(1, days + 1):
        day = today + dt.timedelta(n)
        found += occurrences(when, day, day, sittings)
    return found


# ── Commands ─────────────────────────────────────────────────────────────────

def line(d: Due, today: dt.date) -> str:
    bits = [f"  {d.routine.id:<20} {d.routine.title}"]
    if d.since < today:
        bits.append(f"due since {d.since}")
    bits += d.what
    if d.again:
        bits.append(d.again)
    if d.routine.needs:
        bits.append(f"needs {d.routine.needs}")
    return " · ".join(bits)


def run_line(r: Run) -> str:
    return " · ".join(filter(None, [f"  {r.id:<20} {r.outcome} {r.date}", r.note, r.ref]))


def cmd_due(a) -> int:
    plan = make_plan(load_routines(), all_runs(a.today, a.offline), a.today, read_sittings())
    print(f"{DAYS[a.today.weekday()]} {a.today}")
    for title, rows in [("Run here", [line(d, a.today) for d in plan.here]),
                        ("Start as its own session", [line(d, a.today) for d in plan.sessions]),
                        (f"Waiting for another day (at most {SESSIONS_A_DAY} sessions a day)",
                         [line(d, a.today) for d in plan.waiting]),
                        ("Started, not finished", [run_line(r) for r in plan.unfinished]),
                        ("Blocked", [run_line(r) for r in plan.blocked])]:
        if rows:
            print(f"\n{title}", *rows, sep="\n")
    if not (plan.here or plan.sessions or plan.waiting):
        print("\nNothing is due.")
    return 0


def cmd_show(a) -> int:
    path = DIR / f"{a.id}.md"
    if not path.exists():
        print(f"No routine called {a.id}. `list` names them all.", file=sys.stderr)
        return 1
    print(path.read_text(encoding="utf-8"))
    return 0


def cmd_list(a) -> int:
    routines, runs, sittings = load_routines(), all_runs(a.today, a.offline), read_sittings()
    if a.json:
        print(json.dumps([{**{k: getattr(r, k) for k in ("id", "title", "when", "runs", "group", "needs")},
                           "days": [str(o.day) for o in coming(r, a.today, 365, sittings)]}
                          for r in routines]))
        return 0
    for group in GROUPS:
        print(f"\n{group}")
        for r in (r for r in routines if r.group == group):
            finished, pending = state(runs, r.id)
            last = pending or finished
            print(f"  {r.id:<20} {r.when:<30} {r.runs:<8} "
                  f"last {f'{last.date} {last.outcome}' if last else 'never':<20} "
                  f"next {next_day(r, a.today, sittings) or 'no date yet'}")
    return 0


def coming(r: Routine, today: dt.date, days: int, sittings: list[Sitting]) -> list[Occurrence]:
    if r.when.startswith("sitting"):
        return [o for o in occurrences(r.when, today, today, sittings)] + \
            future_sittings(r.when, today, sittings, days - 1)
    return occurrences(r.when, today, today + dt.timedelta(days - 1), sittings)


def cmd_calendar(a) -> int:
    sittings, by_day = read_sittings(), {}
    for r in load_routines():
        if r.group == "Daily":
            continue
        for o in coming(r, a.today, a.days, sittings):
            by_day.setdefault(o.day, []).append(f"{r.id}{f' [{o.what}]' if o.what else ''}")
    for day in sorted(by_day):
        print(f"{DAYS[day.weekday()]} {day}  {', '.join(by_day[day])}")
    return 0


def session_tag() -> str:
    """Two sessions on one day write two files, so their branches merge cleanly."""
    sid = os.environ.get("CLAUDE_CODE_REMOTE_SESSION_ID") or os.environ.get("CLAUDE_CODE_SESSION_ID") or "local"
    return hashlib.sha256(sid.encode()).hexdigest()[:6]


def cmd_record(a) -> int:
    if a.id not in {r.id for r in load_routines()}:
        print(f"No routine called {a.id}.", file=sys.stderr)
        return 1
    # The repository is public. This catches an address; the rule is wider (docs/routines.md).
    if re.search(r"[\w.+-]+@[\w-]+\.\w", a.note + a.ref):
        print("The log is public: leave email addresses out of it.", file=sys.stderr)
        return 1
    if a.outcome in ("blocked", "skipped") and not a.note:
        print(f"Say why it was {a.outcome}, with --note.", file=sys.stderr)
        return 1
    path = DIR / "log" / str(a.today.year) / f"{a.today}-{session_tag()}.jsonl"
    path.parent.mkdir(parents=True, exist_ok=True)
    row = {"id": a.id, "date": str(a.today), "outcome": a.outcome, "note": a.note, "ref": a.ref}
    with path.open("a", encoding="utf-8") as out:
        out.write(json.dumps({k: v for k, v in row.items() if v}, ensure_ascii=False) + "\n")
    print(f"{a.id}: {a.outcome}, in {path.relative_to(ROOT)}")
    return 0


def problems() -> list[str]:
    found = []
    for path in sorted(DIR.glob("*.md")):
        try:
            r = parse_routine(path)
        except (ValueError, TypeError) as error:
            found.append(f"{path.name}: {error}")
            continue
        if "**Done when**" not in r.body:
            found.append(f"{path.name}: no **Done when** line")
    ids = {p.stem for p in DIR.glob("*.md")}
    for name, runs in local_log().items():
        found += [f"{name}: {r.id} ({r.outcome}) isn't a routine and an outcome we know"
                  for r in runs if r.id not in ids or r.outcome not in OUTCOMES]
    return found


def cmd_check(_a) -> int:
    found = problems()
    print("\n".join(found) or f"{len(load_routines())} routines, all well formed.")
    return 1 if found else 0


def main(argv: list[str] | None = None) -> int:
    shared = argparse.ArgumentParser(add_help=False)
    shared.add_argument("--today", type=dt.date.fromisoformat, default=dt.datetime.now(ZONE).date(),
                        help="act as if it were this date (default: today in Toronto)")
    shared.add_argument("--offline", action="store_true", help="don't read open pull requests")
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    sub = ap.add_subparsers(dest="command", required=True)
    for name, run in [("due", cmd_due), ("show", cmd_show), ("list", cmd_list),
                      ("calendar", cmd_calendar), ("record", cmd_record), ("check", cmd_check)]:
        p = sub.add_parser(name, parents=[shared])
        p.set_defaults(run=run)
        if name in ("show", "record"):
            p.add_argument("id")
        if name == "record":
            p.add_argument("outcome", choices=OUTCOMES)
            p.add_argument("--note", default="")
            p.add_argument("--ref", default="", help="the pull request or session, e.g. #2510")
        if name == "calendar":
            p.add_argument("--days", type=int, default=31)
        if name == "list":
            p.add_argument("--json", action="store_true", help="with each routine's dates for a year")
    a = ap.parse_args(argv)
    return a.run(a)


if __name__ == "__main__":
    sys.exit(main())
