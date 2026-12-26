"""People: the most active accounts, one by one.

    python3 scripts/usage_report/people.py usage-reports/<date> [--notes people-notes.json] [--top 5]

Reads the day's data.json (for masked names, sign-up dates and who pays) and pulls each
chosen account's answers, quizzes and levels from the database, then writes
<dir>/people.html and <dir>/people.json. Accounts are chosen by questions answered in
finished quizzes over the last 60 days. Only masked emails and the first eight characters
of the account id ever reach the page.

The frustration signals are inferences from the record, never what someone said:
quick misses (a wrong answer in under 30 seconds, often a guess or giving up), long
stalls (over twice the exam's pace), the same question missed twice, the same wrong
option chosen twice, a low score followed by days away, and the gap between a
concept's level and the reader's accuracy on it. See docs/usage-report.md, "People".
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import statistics
import sys
from collections import Counter, defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import api  # noqa: E402
import config  # noqa: E402
from render import CSS, esc, fmt_day, plural  # noqa: E402

REPO = Path(__file__).resolve().parents[2]

# Seconds per question on the real paper (quiz/src/lib/quizTiming.ts, EXAM_PACE).
PACE = {"P": 360, "FM": 300, "FAM": 371, "SRM": 360, "DISC": 80, "MAS-I": 216, "MAS-II": 216}
QUICK = 30  # a wrong answer faster than this reads as a guess or giving up
IDLE = 1200  # an answer over 20 minutes is a tab left open, not someone working


def pace_for(exam: str) -> int | None:
    e = (exam or "").upper()
    for key, sec in (("DISC", 80), ("MAS-II", 216), ("MAS-I", 216), ("SRM", 360), ("FAM", 371),
                     ("FINANCIAL", 300), ("FM", 300), ("PROBABILITY", 360), ("EXAM P", 360)):
        if key in e:
            return sec
    return None


def bank_topics() -> dict[str, dict]:
    """question id → {topic, difficulty, lo}, read off the vault's frontmatter."""
    out = {}
    for f in (REPO / "questions").glob("*/*.md"):
        head = f.read_text(errors="ignore")[:1500]
        m = {k: re.search(rf'^{k}:\s*"?([^"\n]*)"?', head, re.M) for k in ("id", "topic", "difficulty", "learning_objective")}
        if m["id"]:
            out[m["id"].group(1)] = {"topic": m["topic"].group(1) if m["topic"] else "",
                                     "difficulty": m["difficulty"].group(1) if m["difficulty"] else "",
                                     "lo": m["learning_objective"].group(1) if m["learning_objective"] else ""}
    return out


def pull(cfg, uids: list[str], tz: str) -> dict:
    ids = ",".join(f"'{u}'" for u in uids)
    w = f"left(user_id::text,8) in ({ids})"
    q = lambda s: api.sql(cfg.supabase_project, s)  # noqa: E731
    return {
        "answers": q(f"""select left(user_id::text,8) uid, question_id, chosen_answer, correct_answer, is_correct,
              time_spent_seconds secs, (answered_at at time zone '{tz}')::text at, session_id::text sid, position
              from question_responses where {w} order by answered_at"""),
        "quizzes": q(f"""select left(user_id::text,8) uid, id::text sid, exam, topic, mode, kind, sitting, total_questions n,
              correct_count c, time_taken_seconds secs, (completed_at at time zone '{tz}')::text at
              from quiz_sessions where {w} order by completed_at"""),
        "mastery": q(f"""select left(user_id::text,8) uid, exam_id, concept_slug, state, correct_count, incorrect_streak
              from concept_mastery where {w}"""),
        "levels": q(f"""select left(user_id::text,8) uid, to_state, from_state, (at at time zone '{tz}')::date::text d
              from concept_level_events where {w}"""),
        "exams": q(f"""select left(user_id::text,8) uid, exam_id, status, target_date::text target,
              (study_plan_config is not null) has_plan from exam_progress where {w}"""),
        "cards": q(f"select left(user_id::text,8) uid, count(*) n from user_flashcards where {w} group by 1"),
        "streaks": q(f"select left(user_id::text,8) uid, current_streak, longest_streak, last_broken_streak from user_streaks where {w}"),
        "outcomes": q(f"select left(user_id::text,8) uid, exam_id, outcome, exam_date::text d from exam_outcomes where {w}"),
    }


def choose(db: dict, end: str, top: int) -> list[str]:
    lo = (dt.date.fromisoformat(end) - dt.timedelta(days=60)).isoformat()
    ans = Counter()
    for r in db["activity"]:
        if r["k"] == "ans" and r["d"] >= lo:
            ans[r["uid"]] += r["n"]
    known = {a["uid"] for a in db["accounts"]}
    return [u for u, _ in ans.most_common() if u in known][:top]


def pct(a, b):
    return round(100 * a / b) if b else 0


def person(uid: str, P: dict, acct: dict, paying: set, pro: set, topics: dict, end: str) -> dict:
    A = [r for r in P["answers"] if r["uid"] == uid]
    Q = [r for r in P["quizzes"] if r["uid"] == uid]
    M = [r for r in P["mastery"] if r["uid"] == uid]
    L = [r for r in P["levels"] if r["uid"] == uid]
    E = [r for r in P["exams"] if r["uid"] == uid]
    exam_of_q = {q["sid"]: q["exam"] for q in Q}

    # first try vs repeats
    seen, first, rep = set(), [], []
    misses = Counter()
    wrong_pick = defaultdict(Counter)
    for r in A:
        (rep if r["question_id"] in seen else first).append(r)
        seen.add(r["question_id"])
        if r["is_correct"] is False:
            misses[r["question_id"]] += 1
            if r["chosen_answer"]:
                wrong_pick[r["question_id"]][r["chosen_answer"]] += 1
    acc = lambda rs: pct(sum(1 for r in rs if r["is_correct"]), len(rs))  # noqa: E731

    # time
    blank = [r for r in A if not r["chosen_answer"]]  # left unanswered when a practice exam was handed in
    timed = [r for r in A if r["secs"] and r["secs"] > 0 and r["chosen_answer"] and r["secs"] <= IDLE]
    idle = [r for r in A if r["secs"] and r["secs"] > IDLE]
    med = statistics.median([r["secs"] for r in timed]) if timed else None
    pace = None
    for q in Q:
        pace = pace or pace_for(q["exam"])
    quick = [r for r in timed if r["is_correct"] is False and r["secs"] < QUICK]
    wrong_timed = [r for r in timed if r["is_correct"] is False]
    # a whole practice exam answered in seconds a question: clicked through, not worked
    clicked = []
    for q in Q:
        qa = [r for r in A if r["sid"] == q["sid"] and r["secs"]]
        if (q["n"] or 0) >= 10 and qa and statistics.median(r["secs"] for r in qa) < 10:
            clicked.append(q)
    stalls = [r for r in timed if pace and r["secs"] > 2 * pace]

    # by day
    days = defaultdict(lambda: [0, 0])
    for r in A:
        d = r["at"][:10]
        days[d][0 if r["is_correct"] else 1] += 1

    # topics
    tp = defaultdict(lambda: [0, 0])
    for r in A:
        t = topics.get(r["question_id"], {}).get("topic") or "?"
        tp[t][0] += 1
        tp[t][1] += 1 if r["is_correct"] else 0
    weak = sorted(((t, n, c) for t, (n, c) in tp.items() if n >= 4), key=lambda x: (x[2] / x[1], -x[1]))[:4]
    weak_names = {w[0] for w in weak}
    strong = sorted(((t, n, c) for t, (n, c) in tp.items() if n >= 4 and t not in weak_names and c / n >= 0.75),
                    key=lambda x: (-x[2] / x[1], -x[1]))[:3]
    diff = defaultdict(lambda: [0, 0])
    for r in A:
        d = topics.get(r["question_id"], {}).get("difficulty") or "?"
        diff[d][0] += 1
        diff[d][1] += 1 if r["is_correct"] else 0

    # quizzes and what followed
    quiz_rows, lows = [], []
    active_days = sorted(days)
    for q in Q:
        d = q["at"][:10]
        later = [x for x in active_days if x > d]
        gap = (dt.date.fromisoformat(later[0]) - dt.date.fromisoformat(d)).days if later else None
        score = pct(q["c"] or 0, q["n"] or 0)
        quiz_rows.append({**q, "score": score, "gap_after": gap})
    # a day that ended on a low score, then days away (or gone)
    by_day = defaultdict(list)
    for q in quiz_rows:
        by_day[q["at"][:10]].append(q)
    for d, qs in by_day.items():
        last = qs[-1]
        if (last["n"] or 0) >= 3 and last["score"] < 50:
            what = "a practice exam" if last["mode"] == "mock-exam" else last["topic"]
            lows.append({"d": d, "topic": what, "n": last["n"], "c": last["c"], "gap": last["gap_after"]})

    sizes = [q["n"] or 0 for q in Q]
    small = sum(1 for s in sizes if s <= 5)
    mock = sum(1 for q in Q if (q["mode"] or "") == "mock-exam")

    # levels against accuracy
    states = Counter(m["state"] for m in M)
    l3 = [m for m in M if m["state"] == "level3"]
    forgotten = sum(1 for e in L if e["to_state"] == "forgotten")

    # concept accuracy for L3 concepts (via question topics matching slugs, loosely)
    slug = lambda s: re.sub(r"[^a-z0-9]+", "-", (s or "").lower()).strip("-")  # noqa: E731
    topic_acc = {slug(t): (n, c) for t, (n, c) in tp.items()}
    shaky_l3 = []
    for m in l3:
        n, c = topic_acc.get(slug(m["concept_slug"]), (0, 0))
        if n >= 4 and c / n < 0.65:
            shaky_l3.append((m["concept_slug"], n, c))

    a = acct.get(uid, {})
    exams = [e for e in E if e["exam_id"]]
    upcoming = sorted([e for e in exams if e["target"]], key=lambda e: e["target"])
    sessions_days = len(days)
    return {
        "uid": uid, "masked": a.get("masked", "?"), "created": a.get("created", "")[:10],
        "paying": uid in paying, "exams": exams, "upcoming": upcoming,
        "answers": len(A), "first": len(first), "first_acc": acc(first), "repeats": len(rep), "rep_acc": acc(rep),
        "days": dict(sorted(days.items())), "active_days": sessions_days,
        "first_day": active_days[0] if active_days else None, "last_day": active_days[-1] if active_days else None,
        "median_secs": med, "pace": pace, "quick": len(quick), "wrong_timed": len(wrong_timed), "stalls": len(stalls),
        "blank": len(blank), "idle": len(idle), "clicked": [{"at": q["at"], "n": q["n"], "c": q["c"], "topic": q["topic"]} for q in clicked],
        "quizzes": quiz_rows, "small": small, "mock": mock, "lows": lows,
        "weak": weak, "strong": strong, "difficulty": {k: v for k, v in diff.items()},
        "missed_twice": [(q, k) for q, k in misses.items() if k >= 2],
        "same_wrong": [(q, max(c.values())) for q, c in wrong_pick.items() if max(c.values()) >= 2],
        "states": dict(states), "forgotten": forgotten, "shaky_l3": shaky_l3,
        "cards": next((r["n"] for r in P["cards"] if r["uid"] == uid), 0),
        "streak": next((r for r in P["streaks"] if r["uid"] == uid), None),
        "outcomes": [r for r in P["outcomes"] if r["uid"] == uid],
        "has_plan": any(e["has_plan"] for e in exams),
        "plan_exams": [e["exam_id"] for e in exams if e["has_plan"]],
        "pro": uid in pro,
    }


def signals(p: dict, end: str) -> list[tuple[str, str]]:
    """(tone, sentence) — what the record suggests. tone: bad, warn, good."""
    s = []
    # when nearly everything was one clicked-through exam, the timing signals only repeat it
    through = sum(c["n"] or 0 for c in p.get("clicked", [])) >= 0.8 * max(p["answers"], 1)
    if p["first"] and p["repeats"] and p["rep_acc"] - p["first_acc"] >= 12:
        s.append(("warn", f"Right {p['first_acc']}% of the time on a first try and {p['rep_acc']}% on repeats: some of the progress is memory of the question."))
    if not through and p["wrong_timed"] >= 5 and p["quick"] / p["wrong_timed"] >= 0.3:
        s.append(("bad", f"{p['quick']} of {p['wrong_timed']} wrong answers came in under {QUICK} seconds, which reads as guessing or giving up."))
    for c in p.get("clicked", []):
        s.append(("bad", f"Went through a {c['n']}-question practice exam ({fmt_day(c['at'][:10], False)}) in a few seconds a question and got {c['c']} right, about what guessing gives: clicking through, perhaps to reach the answers at the end."))
    if p.get("blank"):
        s.append(("warn", f"Left {plural(p['blank'], 'question')} unanswered when handing in practice exams: ran out of time or stopped partway."))
    if p["stalls"] >= 3:
        s.append(("warn", f"{p['stalls']} answers took over twice the exam's pace (but under 20 minutes): stuck on a question for a long time."))
    if not through and p["median_secs"] and p["pace"]:
        r = p["median_secs"] / p["pace"]
        if r < 0.4:
            s.append(("warn", f"A typical answer takes {fmt_secs(p['median_secs'])}, well under the paper's {fmt_secs(p['pace'])} a question: quick recall, or not working the problem."))
        elif r > 1.2:
            s.append(("warn", f"A typical answer takes {fmt_secs(p['median_secs'])}, slower than the paper's {fmt_secs(p['pace'])} a question."))
    for lo in p["lows"]:
        if lo["gap"] is None:
            s.append(("bad", f"Their last day ended on {lo['c']} of {lo['n']} in {lo['topic'] or 'a quiz'} ({fmt_day(lo['d'], False)}), and they haven't practised since."))
        elif lo["gap"] >= 3:
            s.append(("warn", f"{fmt_day(lo['d'], False)} ended on {lo['c']} of {lo['n']} in {lo['topic'] or 'a quiz'}, then {lo['gap']} days away."))
    if p["missed_twice"]:
        s.append(("warn", f"{plural(len(p['missed_twice']), 'question')} missed twice or more" + (f", {len(p['same_wrong'])} with the same wrong answer each time" if p["same_wrong"] else "") + ": the explanation didn't land."))
    if p["shaky_l3"]:
        names = ", ".join(x[0] for x in p["shaky_l3"][:3])
        s.append(("bad", f"Level 3 on concepts they get wrong over a third of the time ({names}): the level says more than the accuracy does."))
    if p["quizzes"] and p["small"] / len(p["quizzes"]) >= 0.7 and not p["mock"] and len(p["quizzes"]) >= 5:
        s.append(("warn", f"{p['small']} of {len(p['quizzes'])} quizzes were 5 questions or fewer, and no practice exam: practising one concept at a time, never under exam conditions."))
    if p["mock"] and not through:
        s.append(("good", f"{plural(p['mock'], 'practice exam')}: rehearsing under exam conditions."))
    if p["upcoming"]:
        e = p["upcoming"][0]
        if e["exam_id"] not in p.get("plan_exams", []):
            if p.get("pro"):
                s.append(("warn", f"Has Pro and an exam date ({e['exam_id']}, {fmt_day(e['target'], False)}) but no study plan set up for it."))
            else:
                s.append(("warn", f"An exam date ({e['exam_id']}, {fmt_day(e['target'], False)}) and no Pro, so no study plan to pace them."))
    if p["forgotten"]:
        s.append(("warn", f"{plural(p['forgotten'], 'concept')} dropped to Forgotten along the way."))
    return s


def fmt_secs(x) -> str:
    x = int(round(x))
    return f"{x // 60} min {x % 60:02d} s" if x >= 60 else f"{x} s"


def day_strip(p: dict, end: str) -> str:
    if not p["first_day"]:
        return ""
    start = dt.date.fromisoformat(min(p["created"] or p["first_day"], p["first_day"]))
    stop = dt.date.fromisoformat(end)
    span = (stop - start).days + 1
    top = max(sum(v) for v in p["days"].values())
    W, H = 640, 70
    bw = W / span
    out = []
    for i in range(span):
        d = (start + dt.timedelta(days=i)).isoformat()
        r, w = p["days"].get(d, (0, 0))
        x = i * bw
        hr, hw = H * r / top, H * w / top
        tip = f"{fmt_day(d)}: {r} right, {w} wrong" if r + w else fmt_day(d)
        out.append(f'<g><title>{esc(tip)}</title><rect x="{x:.1f}" y="0" width="{bw:.1f}" height="{H}" fill="transparent"/>'
                   f'<rect x="{x + .5:.1f}" y="{H - hr:.1f}" width="{max(bw - 1, 1):.1f}" height="{hr:.1f}" fill="var(--good)"/>'
                   f'<rect x="{x + .5:.1f}" y="{H - hr - hw:.1f}" width="{max(bw - 1, 1):.1f}" height="{hw:.1f}" fill="var(--bad)" opacity=".75"/></g>')
    for e in p["upcoming"]:
        t = dt.date.fromisoformat(e["target"])
        if start <= t <= stop:
            x = (t - start).days * bw + bw / 2
            out.append(f'<line x1="{x:.1f}" x2="{x:.1f}" y1="0" y2="{H}" stroke="var(--fg)" stroke-dasharray="3 3"/>')
    return (f'<svg class="strip" viewBox="0 0 {W} {H + 16}" preserveAspectRatio="none" role="img" aria-label="Answers by day">'
            + "".join(out)
            + f'<text x="0" y="{H + 13}" class="ax">{esc(fmt_day(start.isoformat(), False))}</text>'
            + f'<text x="{W}" y="{H + 13}" text-anchor="end" class="ax">{esc(fmt_day(end, False))}</text></svg>')


def card(p: dict, note: str, end: str) -> str:
    tags = []
    if p["paying"]:
        tags.append('<span class="tag t-paying">Paying</span>')
    elif p.get("pro"):
        tags.append('<span class="tag t-pro">Pro key</span>')
    ex = "; ".join(f"{e['exam_id']}" + (f", {fmt_day(e['target'], False)}" if e["target"] else "") for e in p["upcoming"]) or "no dated exam"
    sig = signals(p, end)
    sig_html = "".join(f'<li class="s-{t}">{esc(x)}</li>' for t, x in sig) or '<li class="muted">Nothing stands out yet.</li>'
    weak = "".join(f"<li>{esc(t)}: {c} of {n} right</li>" for t, n, c in p["weak"]) or '<li class="muted">Too few answers per topic to say.</li>'
    strong = ", ".join(f"{esc(t)} ({c}/{n})" for t, n, c in p["strong"])
    diff = " · ".join(f"{k} {v[1]}/{v[0]}" for k, v in sorted(p["difficulty"].items()) if k != "?")
    st = p["states"]
    levels = " · ".join(f"{lab} {st.get(k, 0)}" for k, lab in (("level3", "Level 3"), ("level2", "Level 2"), ("level1", "Level 1"), ("forgotten", "Forgotten")))
    rows = "".join(
        f"<tr><td class='day'>{esc(fmt_day(q['at'][:10], False))} {q['at'][11:16]}</td><td>{'Practice exam' if q['mode'] == 'mock-exam' else 'Quiz'}</td>"
        f"<td>{'' if q['mode'] == 'mock-exam' else esc(q['topic'] or '')}</td><td class='num'>{q['c']}/{q['n']}</td><td class='num'>{q['score']}%</td>"
        f"<td class='num'>{fmt_secs(q['secs']) if q['secs'] else '—'}</td></tr>" for q in reversed(p["quizzes"]))
    streak = p["streak"]
    streak_line = f" · streak {streak['current_streak']} (best {streak['longest_streak']})" if streak else ""
    return f"""
<article class="person" id="p-{p['uid']}">
  <header><h2>{esc(p['masked'])} <code>{p['uid']}</code> {''.join(tags)}</h2>
  <p class="muted small">Signed up {esc(fmt_day(p['created'], False))} · {esc(ex)} · practised on {plural(p['active_days'], 'day')}, last {esc(fmt_day(p['last_day'], False)) if p['last_day'] else '—'}{streak_line}</p></header>
  <div class="kpis">
    <div class="kpi"><b>{p['answers']}</b><span>answers</span></div>
    <div class="kpi"><b>{p['first_acc']}%</b><span>right on a first try ({p['first']})</span></div>
    <div class="kpi"><b>{p['rep_acc'] if p['repeats'] else '—'}{'%' if p['repeats'] else ''}</b><span>right on repeats ({p['repeats']})</span></div>
    <div class="kpi"><b>{fmt_secs(p['median_secs']) if p['median_secs'] else '—'}</b><span>a typical answer{f", paper allows {fmt_secs(p['pace'])}" if p['pace'] else ''}</span></div>
    <div class="kpi"><b>{len(p['quizzes'])}</b><span>quizzes, {p['mock']} practice exams</span></div>
  </div>
  <figure>{day_strip(p, end)}<figcaption class="small muted">Answers by day from sign-up to today, right in green over wrong in red; a dashed line is an exam date.</figcaption></figure>
  {f'<div class="reading">{note}</div>' if note else ''}
  <div class="cols">
    <div><h3>What the record suggests</h3><ul class="sig">{sig_html}</ul></div>
    <div><h3>Weakest topics</h3><ul>{weak}</ul>
      {f'<p class="small muted">Strongest: {strong}.</p>' if strong else ''}
      <p class="small muted">By difficulty, right of answered: {esc(diff) or '—'}.<br>Levels now: {esc(levels)} · {plural(p['cards'], 'card')} in their deck.</p></div>
  </div>
  <details><summary>Every quiz ({len(p['quizzes'])})</summary><div class="scroll"><table class="tbl"><thead><tr><th>When</th><th>Kind</th><th>Topic</th><th>Score</th><th></th><th>Time</th></tr></thead><tbody>{rows}</tbody></table></div></details>
</article>"""


EXTRA = """
main{max-width:920px}
.person{background:var(--surface);border-radius:var(--radius);padding:18px 18px 10px;display:flex;flex-direction:column;gap:12px}
.person h2{font-size:20px;margin:0;display:flex;gap:8px;align-items:baseline;flex-wrap:wrap} .person h2 code{font-size:12px;color:var(--muted)}
.tag{font-size:11px;padding:2px 8px;border-radius:99px} .t-paying{background:var(--fg);color:var(--surface);font-weight:700} .t-pro{border:1px solid var(--fg)}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}
.kpi{background:var(--bg);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:2px}
.kpi b{font-size:22px;font-variant-numeric:tabular-nums} .kpi span{font-size:12px;color:var(--muted)}
.strip{width:100%;height:92px;display:block} .strip .ax{font-size:10px;fill:var(--muted)}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:18px} @media(max-width:700px){.cols{grid-template-columns:1fr}}
.cols h3{font-size:14px;margin:0 0 6px} .cols ul{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:14px}
.sig li.s-bad::marker{color:var(--bad)} .sig li.s-warn::marker{color:var(--warn,#c80)} .sig li.s-good::marker{color:var(--good)}
.reading{border-left:3px solid var(--fg);padding:2px 0 2px 12px;font-size:15px} .reading p{margin:0 0 6px}
td.num{text-align:right;font-variant-numeric:tabular-nums} figure{margin:0}
.people{display:flex;flex-direction:column;gap:18px} .toc{display:flex;gap:8px;flex-wrap:wrap} .toc a{font-size:13px;padding:4px 10px;border-radius:99px;background:var(--surface);color:var(--fg);text-decoration:none}
"""


def render(people: list[dict], notes: dict, end: str, generated: str) -> str:
    toc = "".join(f'<a href="#p-{p["uid"]}">{esc(p["masked"])}</a>' for p in people)
    top = notes.get("_top", "")
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>People</title>
<meta name="claude:search" content="A private usage report following the most active accounts of a study app one by one: answers by day, accuracy on first tries and repeats, time per question against the exam's pace, weakest topics, every quiz, and what the record suggests about where each person struggles.">
<style>{CSS}{EXTRA}</style></head><body><main>
<header><div class="eyebrow">Usage report · people · to {esc(fmt_day(end, False))} · generated {esc(generated)}</div>
<h1>The most active people, one by one</h1>
<p class="muted">The {len(people)} accounts that answered the most questions in finished quizzes over the last 60 days. Emails are masked. What the record suggests is inferred from answers, times and levels, never from anything the person said.</p>
<nav class="toc">{toc}</nav></header>
{f'<section class="reading">{top}</section>' if top else ''}
<section class="people">{''.join(card(p, notes.get(p['uid'], ''), end) for p in people)}</section>
<section><p class="small muted"><b>How it's made.</b> <code>scripts/usage_report/people.py</code> reads <code>question_responses</code>, <code>quiz_sessions</code>, <code>concept_mastery</code> and <code>concept_level_events</code> for these accounts. A first try is the first time an account answered a question; a repeat is any later answer to it. A quick miss is a wrong answer in under {QUICK} seconds; a stall is an answer over twice the paper's time a question (quiz/src/lib/quizTiming.ts) but under 20 minutes, and anything longer is a tab left open and is left out of the times. A blank is a question left unanswered when a practice exam was handed in. Topics are the questions' own <code>topic</code>. Quizzes left unfinished leave no record, so they can't be seen here.</p></section>
</main></body></html>"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("dir")
    ap.add_argument("--notes", help="JSON: {\"_top\": html, \"<uid>\": html}")
    ap.add_argument("--top", type=int, default=5)
    ap.add_argument("--from-json", action="store_true", help="re-render from <dir>/people.json")
    a = ap.parse_args()
    d = Path(a.dir)
    data = json.loads((d / "data.json").read_text())
    db, end = data["db"], data["end"]
    cfg = config.load()
    if a.from_json:
        people = json.loads((d / "people.json").read_text())
    else:
        uids = choose(db, end, a.top)
        P = pull(cfg, uids, cfg.timezone)
        acct = {x["uid"]: x for x in db["accounts"]}
        paying = {s["uid"] for s in db.get("subscriptions", []) if s.get("stripe") and s.get("status") == "active"}
        topics = bank_topics()
        pro = {s["uid"] for s in db.get("subscriptions", []) if s.get("tier") != "free" and s.get("status") == "active"}
        people = [person(u, P, acct, paying, pro, topics, end) for u in uids]
        (d / "people.json").write_text(json.dumps(people, default=str))
    notes = json.loads(Path(a.notes).read_text()) if a.notes else {}
    gen = dt.datetime.now(dt.timezone.utc).astimezone().strftime("%Y-%m-%d %H:%M %Z")
    (d / "people.html").write_text(render(people, notes, end, gen))
    print("Wrote", d / "people.html")
    for p in people:
        print(p["masked"], p["uid"], p["answers"], "answers;", "; ".join(t for _, t in signals(p, end)))


if __name__ == "__main__":
    main()
