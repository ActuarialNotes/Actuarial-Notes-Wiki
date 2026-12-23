"""
render.py — the usage report as one self-contained HTML page, from figures.py.

Every sentence that states a number or a comparison is built here from the
figures, so a daily run never leaves a stale claim behind. Judgement — what the
numbers mean this week, what to do about it — lives in an optional notes file
(run.py --notes), written fresh by whoever prepares the report.

The page embeds its own scalars as JSON (`#usage-figures`) so the next run can
diff against it without anything persisting between sessions.
"""
from __future__ import annotations

import datetime as dt
import html
import json
from pathlib import Path

import place as place_mod

CSS = (Path(__file__).resolve().parent / "report.css").read_text()


def esc(s) -> str:
    return html.escape(str(s))


def fmt_day(d: str, weekday=True) -> str:
    x = dt.date.fromisoformat(d)
    return x.strftime("%a %b %-d") if weekday else x.strftime("%b %-d")


def n(x) -> str:
    return f"{x:,}" if isinstance(x, int) else str(x)


def plural(k: int, one: str, many: str | None = None) -> str:
    return f"{n(k)} {one if k == 1 else (many or one + 's')}"


# ── charts ─────────────────────────────────────────────────────────────────────


def daily_chart(F: dict) -> str:
    start, end = dt.date.fromisoformat(F["start"]), dt.date.fromisoformat(F["end"])
    days = [start + dt.timedelta(k) for k in range((end - start).days + 1)]
    vis = dict(F["daily"])
    eng = F["daily_engaged"]
    peak = max([vis.get(d.isoformat(), 0) for d in days] + [1])
    step = 25 if peak <= 150 else 50
    mx = ((peak // step) + 1) * step
    W, H, L, B, T = 760, 300, 40, 44, 20
    pw, ph = W - L - 10, H - B - T
    bw = pw / len(days)
    s = [f'<svg viewBox="0 0 {W} {H}" role="img" aria-label="Daily visitors and engaged people" class="chart">']
    for v in range(0, mx + 1, step):
        y = T + ph - ph * v / mx
        s.append(f'<line x1="{L}" x2="{W-10}" y1="{y:.1f}" y2="{y:.1f}" class="grid"/>'
                 f'<text x="{L-6}" y="{y+4:.1f}" class="tick" text-anchor="end">{v}</text>')
    for k, d in enumerate(days):
        a, b = vis.get(d.isoformat(), 0), eng.get(d.isoformat(), 0)
        x, w = L + k * bw + bw * 0.12, bw * 0.76
        ya, yb = T + ph - ph * a / mx, T + ph - ph * b / mx
        tip = f"<title>{fmt_day(d.isoformat())}: {a} visitors, {b} engaged</title>"
        s.append(f'<rect x="{x:.2f}" y="{ya:.1f}" width="{w:.2f}" height="{T+ph-ya:.1f}" class="bar-a">{tip}</rect>')
        s.append(f'<rect x="{x:.2f}" y="{yb:.1f}" width="{w:.2f}" height="{T+ph-yb:.1f}" class="bar-b">{tip}</rect>')
        if d.day in (1, 15):
            s.append(f'<text x="{x+w/2:.1f}" y="{H-B+20}" class="tick" text-anchor="middle">{d.strftime("%b %-d")}</text>')
        if a >= mx * 0.45:
            s.append(f'<text x="{x+w/2:.1f}" y="{ya-5:.1f}" class="val" text-anchor="middle" style="font-size:11px">{a}</text>')
    s.append("</svg>")
    return "".join(s)


def funnel_chart(S: dict) -> str:
    base = S["engaged"] or 1
    steps = [("Engaged on the app", S["engaged"], ""),
             ("Opened a quiz", S["first_quiz"], f"{round(100*S['first_quiz']/base)}%"),
             ("Answered a question", S["question_answered"], f"{100-S['quiz_drop_pct']}% of quiz openers"),
             ("Finished a quiz", S["quiz_completed"], f"{round(100*S['quiz_completed']/max(S['first_quiz'],1))}% of quiz openers"),
             ("Came back another day", S["day2_return"], f"{round(100*S['day2_return']/base)}%"),
             ("Signed up (GA event)", S["sign_up"], f"{round(100*S['sign_up']/base)}%")]
    W, rh, L = 720, 38, 200
    pw = W - L - 140
    s = [f'<svg viewBox="0 0 {W} {len(steps)*rh+8}" role="img" aria-label="Activation funnel" class="chart">']
    for k, (lab, v, p) in enumerate(steps):
        y, w = 4 + k * rh, max(3, pw * v / base)
        s.append(f'<text x="{L-12}" y="{y+22}" class="lab" text-anchor="end">{lab}</text>'
                 f'<rect x="{L}" y="{y+6}" width="{w:.1f}" height="24" rx="2" class="{"bar-b" if k < 4 else "bar-c"}"/>'
                 f'<text x="{L+w+8:.1f}" y="{y+23}" class="val">{v}<tspan class="tick" dx="8">{p}</tspan></text>')
    s.append("</svg>")
    return "".join(s)


# ── tables ─────────────────────────────────────────────────────────────────────


ACTIVITY_PANELS = [
    ("pages", "Pages read", "page views and concept or PDF reads in the popup (GA4)"),
    ("answered", "Questions answered", "every reader GA4 sees, guests included"),
    ("saved", "Answers saved to accounts", "Supabase, including readers GA4 can't see"),
    ("quizzes", "Quizzes finished", "GA4 <code>quiz_completed</code>"),
]


def compact(v: int) -> str:
    """An axis label that fits a narrow gutter: 1500 -> 1.5k."""
    return f"{v/1000:g}k" if v >= 1000 else str(v)


def nice_max(v: int) -> int:
    """A round axis top at or above v: 1, 2 or 5 times a power of ten."""
    if v <= 0:
        return 1
    m = 10 ** (len(str(int(v))) - 1)
    for k in (1, 2, 5, 10):
        if v <= k * m:
            return k * m
    return 10 * m


def activity_panel(weeks: list[dict], key: str, title: str, partial: bool) -> str:
    """One small multiple: a week-by-week bar chart of one measure, on its own axis."""
    vals = [w[key] for w in weeks]
    mx = nice_max(max(vals + [1]))
    W, H, L, R, T, B = 360, 150, 34, 6, 10, 24
    pw, ph = W - L - R, H - T - B
    bw = pw / max(len(weeks), 1)
    s = [f'<svg viewBox="0 0 {W} {H}" role="img" aria-label="{esc(title)} per week" class="chart">']
    for v in (0, mx // 2, mx):
        y = T + ph - ph * v / mx
        s.append(f'<line x1="{L}" x2="{W-R}" y1="{y:.1f}" y2="{y:.1f}" class="grid"/>'
                 f'<text x="{L-5}" y="{y+4:.1f}" class="tick" text-anchor="end">{compact(v)}</text>')
    last = len(weeks) - 1
    for k, w in enumerate(weeks):
        v = w[key]
        x, bwid = L + k * bw + bw * 0.14, bw * 0.72
        h = ph * v / mx
        y = T + ph - h
        cls = "bar-a" if (partial and k == last) else "bar-b"
        so_far = " so far" if (partial and k == last) else ""
        r = min(4, bwid / 2, h)
        # 4px rounded data end, square at the baseline
        path = (f"M{x:.2f},{T+ph:.1f} V{y+r:.1f} Q{x:.2f},{y:.1f} {x+r:.2f},{y:.1f} H{x+bwid-r:.2f} "
                f"Q{x+bwid:.2f},{y:.1f} {x+bwid:.2f},{y+r:.1f} V{T+ph:.1f} Z") if h > 0 else ""
        tip = f"<title>Week of {fmt_day(w['monday'], False)}: {n(v)}{so_far}</title>"
        # a hit target the full height of the plot, so short bars are easy to hover
        s.append(f'<g class="hit"><rect x="{L + k*bw:.2f}" y="{T}" width="{bw:.2f}" height="{ph}" fill="transparent"/>'
                 + (f'<path d="{path}" class="{cls}"/>' if path else "") + f"{tip}</g>")
        if k == last:  # the newest week, anchored to its bar's right edge so it isn't clipped
            s.append(f'<text x="{x+bwid:.1f}" y="{H-6}" class="tick" text-anchor="end">{fmt_day(w["monday"], False)}</text>')
        elif k % 4 == 0 and last - k >= 3:
            s.append(f'<text x="{x+bwid/2:.1f}" y="{H-6}" class="tick" text-anchor="middle">{fmt_day(w["monday"], False)}</text>')
    s.append("</svg>")
    return "".join(s)


def activity_chart(F: dict, partial: bool) -> str:
    weeks = F.get("weekly_activity", [])
    if not weeks:
        return ""
    cells = []
    for key, title, sub in ACTIVITY_PANELS:
        total = sum(w[key] for w in weeks)
        cells.append(f'<div class="mult"><div class="mult-head"><span>{esc(title)}</span><b>{n(total)}</b></div>'
                     f'<div class="mult-sub">{sub}</div>{activity_panel(weeks, key, title, partial)}</div>')
    rows = "".join(f"<tr><td>{fmt_day(w['monday'], False)}</td>" + "".join(f'<td class="n">{n(w[k])}</td>' for k, _, _ in ACTIVITY_PANELS) + "</tr>"
                   for w in weeks)
    head = "".join(f'<th class="n">{esc(t)}</th>' for _, t, _ in ACTIVITY_PANELS)
    data_table = (f'<details class="small"><summary>Show the numbers</summary><div class="tbl"><table>'
                  f'<thead><tr><th>Week of</th>{head}</tr></thead><tbody>{rows}</tbody></table></div></details>')
    return f'<div class="multiples">{"".join(cells)}</div>{data_table}'


def table(head: list[str], rows: list[list], numeric_from=1, cls="") -> str:
    th = "".join(f'<th class="n">{esc(h)}</th>' if k >= numeric_from else f"<th>{esc(h)}</th>" for k, h in enumerate(head))
    body = "".join("<tr>" + "".join(
        f'<td class="n">{c}</td>' if k >= numeric_from else f"<td>{c}</td>" for k, c in enumerate(r)) + "</tr>" for r in rows)
    return f'<div class="tbl"><table class="{cls}"><thead><tr>{th}</tr></thead><tbody>{body}</tbody></table></div>'



def reading_section(F: dict) -> str:
    """Each kind of page, the concept popup, and the most-read pages of each kind."""
    kinds = F.get("read_kinds") or []
    if not kinds:
        return '<p class="small muted">Not in this run\'s data: re-pull to fill it in.</p>'
    k = table(["Kind of page", "People", "Time", "Min each"],
              [[esc(n), u, f"{h} h", m] for n, u, h, m in kinds])
    pop = F.get("popup_views") or []
    n_ = lambda x: f"{x:,}"
    pop_line = ("; ".join(f"{esc(n)} {n_(u)} people ({n_(e)} opens)" for n, u, e in pop)) if pop else "none recorded"

    def top(head, rows):
        return table([head, "People", "Min"], [[esc(n), u, m] for n, u, m in rows]) if rows else ""

    return f"""<p class="small">People are counted once per kind, however many pages they read; time is engaged time on the page's own address. Most concept pages are read from Google and left within seconds.</p>
    {k}
    <p class="small"><b>Opened in the popup inside the app</b>, which has no address of its own: {pop_line}. GA4 doesn't yet record which concept: register <code>content_name</code> as a custom dimension to name them.</p>
    <div class="two">{top("Concept page", F.get("top_concepts"))}{top("Resource page", F.get("top_resources"))}</div>
    <div class="two">{top("Question page", F.get("top_questions"))}</div>"""


def geography_section(F: dict) -> str:
    """Countries and cities, ranked by engaged time."""
    cs = F.get("geo_countries") or []
    if not cs:
        return '<p class="small muted">Not in this run\'s data: re-pull to fill it in.</p>'
    lead = (f'<p class="small">People from {F["geo_n_countries"]} countries had an engaged session; '
            f'{F["geo_outside_na_pct"]}% of engaged time came from outside the US and Canada. Ranked by engaged time. '
            'A city is where GA4 places the connection, so a phone network or a cloud host (Ashburn, Virginia) can stand in for the reader\'s town; '
            'people are counted per city, so a reader who travels counts in each.</p>')
    c = table(["Country", "People", "Engaged sessions", "Time", "Share of time"],
              [[esc(n), u, e, f"{h} h", f"{p}%"] for n, u, e, h, p in cs])
    t = table(["City", "People", "Engaged sessions", "Time"],
              [[esc(n), u, e, f"{h} h"] for n, u, e, h in F.get("geo_cities") or []])
    return f'{lead}<div class="two">{c}{t}</div>'

def cohort_table(F: dict, N=14) -> str:
    size, back = F["cohort_size"], F["cohort_back"]
    head = "<tr><th>First visit</th><th class=\"n\">New</th>" + "".join(f'<th class="n">D{k}</th>' for k in range(1, N + 1)) + '<th class="n">D15+</th></tr>'
    body, tot = [], [0] * (N + 2)
    for c in sorted(size):
        rr = {int(k): v for k, v in back.get(c, {}).items()}
        tot[0] += size[c]
        cells = ""
        for k in range(1, N + 1):
            v = rr.get(k, 0)
            tot[k] += v
            cells += f'<td class="n c{min(v, 3)}">{v or ""}</td>'
        later = sum(v for k, v in rr.items() if k > N)
        tot[N + 1] += later
        cls = ' class="hasret"' if rr else ""
        body.append(f'<tr{cls}><td class="day">{fmt_day(c)}</td><td class="n">{size[c]}</td>{cells}<td class="n c{min(later,3)}">{later or ""}</td></tr>')
    foot = '<tr><td>All days</td>' + "".join(f'<td class="n">{v or ""}</td>' for v in tot) + "</tr>"
    return f'<div class="tbl scroll"><table class="ret"><thead>{head}</thead><tbody>{"".join(body)}</tbody><tfoot>{foot}</tfoot></table></div>'


def describe_day(k: dict) -> str:
    out = []
    if "signup" in k:
        out.append("<b>Signed up</b>")
    if "ans" in k:
        a, s = int(k["ans"]["n"]), int(k["ans"]["s"] or 0)
        out.append(f"Answered <b>{a}</b> question{'s' if a != 1 else ''}, {s} right ({round(100*s/a)}%)")
    if "quiz" in k:
        qs = []
        for x in sorted((k["quiz"]["xs"] or "").split("; ")):
            if x.count("|") == 2:
                mode, topic, sc = x.split("|")
                qs.append(("Practice exam" if mode == "mock-exam" else "Quiz") + f" on {esc(topic)} ({sc})")
        out.append(f"Finished {plural(int(k['quiz']['n']), 'quiz', 'quizzes')}: " + "; ".join(qs))
    if "card" in k:
        out.append(f"Collected {plural(int(k['card']['n']), 'flashcard')}")
    if "deck" in k and int(k["deck"]["n"]) != int(k.get("card", {}).get("n", -1)):
        out.append(f"Added {k['deck']['n']} cards to the flashcard deck")
    if "lvl" in k:
        out.append(f"{plural(int(k['lvl']['n']), 'concept')} moved up the mastery ladder")
    if "exam" in k:
        ex = (k["exam"]["xs"] or "").split("; ")
        dated = [e for e in ex if ":" in e]
        s = "Exam list saved: " + ", ".join(e.split(":")[0] for e in ex)
        if dated:
            s += "; exam date " + ", ".join(f"{e.split(':')[0]} on {fmt_day(e.split(':')[1])}" for e in dated)
        out.append(s)
    if "email" in k:
        out.append("Changed the daily study-plan email setting")
    if "key" in k:
        out.append("Redeemed a Pro access key")
    if "beta" in k:
        out.append("Redeemed a beta code")
    if "sub" in k and not any(x in k for x in ("key", "beta")):
        out.append("Subscription record updated (" + esc(k["sub"]["xs"]) + ")" + (", no visit" if len(k) == 1 else ""))
    if not out:
        out.append('<span class="muted">App open while signed in; nothing saved</span>')
    return "<br>".join(out)


# ── account journeys ───────────────────────────────────────────────────────────

def _plain(html_text: str) -> str:
    """describe_day's HTML as plain text for an SVG <title> tooltip."""
    import re
    return html.unescape(re.sub(r"<[^>]+>", "", html_text.replace("<br>", " · ")))


def _answered(k: dict) -> int:
    return int(k["ans"]["n"]) if "ans" in k else 0


def journey_rows(F: dict) -> list[dict]:
    """Accounts that did something after signing up, most answers first."""
    rows = []
    for r in F["account_rows"]:
        days = {d: k for d, k in r["days"].items() if any(x != "sub" for x in k) or d == r["created"]}
        if not days:
            continue
        r = dict(r, active=sorted(days), last=max(days))
        rows.append(r)
    rows.sort(key=lambda r: (-r["answers"], -len(r["active"]), r["created"]))
    return rows


def swimlanes(rows: list[dict], end: str) -> str:
    """One strip per account: a ring on its sign-up day, a dot per day it practised
    (area by questions answered), a small mark per day it only opened the app."""
    t0 = min(dt.date.fromisoformat(r["created"]) for r in rows)
    t1 = dt.date.fromisoformat(end)
    span = max((t1 - t0).days, 1)
    W, H, pad = 720, 26, 10
    x = lambda d: pad + (W - 2 * pad) * (dt.date.fromisoformat(d) - t0).days / span  # noqa: E731
    biggest = max([_answered(k) for r in rows for k in r["days"].values()] + [1])
    rad = lambda a: 3 + 7 * (a / biggest) ** 0.5  # noqa: E731
    ticks, d = [], t0.replace(day=1)
    while d <= t1:
        for day_ in (1, 15):
            dd = d.replace(day=day_)
            if t0 <= dd <= t1:
                ticks.append(dd)
        d = (d.replace(day=28) + dt.timedelta(days=4)).replace(day=1)
    axis = ['<svg viewBox="0 0 %d 22" class="chart lane-axis" aria-hidden="true">' % W]
    for tk in ticks:
        xx = x(tk.isoformat())
        axis.append(f'<text x="{xx:.1f}" y="15" class="tick" text-anchor="middle">{tk.strftime("%b %-d")}</text>')
    axis.append("</svg>")
    out = ['<div class="lanes-scroll"><div class="lanes">', "".join(axis)]
    for r in rows:
        pct = f", {round(100*r['correct']/r['answers'])}% right" if r["answers"] else ""
        label = (f'<div class="lane-head"><span><b>{esc(r["masked"])}</b> <code>{r["uid"]}</code></span>'
                 f'<span class="lane-sum">{n(r["answers"])} answers saved{pct} · {plural(len(r["active"]), "active day")} · last {fmt_day(r["last"], False)}</span></div>')
        g = [f'<svg viewBox="0 0 {W} {H}" class="chart lane" role="img" aria-label="Journey of {esc(r["masked"])}">']
        for tk in ticks:
            xx = x(tk.isoformat())
            g.append(f'<line x1="{xx:.1f}" x2="{xx:.1f}" y1="0" y2="{H}" class="grid"/>')
        g.append(f'<line x1="{x(r["created"]):.1f}" x2="{x(r["last"]):.1f}" y1="{H/2}" y2="{H/2}" class="lane-span"/>')
        for d in r["active"]:
            k = r["days"][d]
            tip = f"<title>{fmt_day(d)}: {esc(_plain(describe_day(k)))}</title>"
            a = _answered(k)
            if a:
                g.append(f'<circle cx="{x(d):.1f}" cy="{H/2}" r="{rad(a):.1f}" class="lane-practice">{tip}</circle>')
            elif d == r["created"]:
                g.append(f'<circle cx="{x(d):.1f}" cy="{H/2}" r="4.5" class="lane-signup">{tip}</circle>')
            else:
                g.append(f'<rect x="{x(d)-1.5:.1f}" y="{H/2-5}" width="3" height="10" rx="1" class="lane-open">{tip}</rect>')
            if d == r["created"] and a:
                g.append(f'<circle cx="{x(d):.1f}" cy="{H/2}" r="{rad(a)+3:.1f}" class="lane-signup-ring"/>')
        g.append("</svg>")
        out.append(f'<div class="lane-row">{label}{"".join(g)}</div>')
    out.append("".join(axis).replace("lane-axis", "lane-axis lane-axis-bottom"))
    out.append("</div></div>")
    return "".join(out)


def journey_details(rows: list[dict]) -> str:
    """Each account's days in words, with runs of app-open-only days folded into one line."""
    items = []
    for r in rows:
        lines, run = [], []

        def flush():
            if run:
                rng = fmt_day(run[0], False) + (f"–{fmt_day(run[-1], False)}" if len(run) > 1 else "")
                lines.append(f'<li class="muted">Opened the app on {plural(len(run), "day")} without saving anything ({rng})</li>')
                run.clear()
        for d in r["active"]:
            text = describe_day(r["days"][d])
            if "nothing saved" in text and d != r["created"]:
                run.append(d)
                continue
            flush()
            lines.append(f"<li><span class=\"jd\">{fmt_day(d)}</span><div>{text}</div></li>")
        flush()
        pct = f", {round(100*r['correct']/r['answers'])}% right" if r["answers"] else ""
        meta = f"signed up {fmt_day(r['created'], False)}" + ("" if r["confirmed"] else ", email never confirmed")
        items.append(f'<details class="journey"><summary><b>{esc(r["masked"])}</b> <code>{r["uid"]}</code> '
                     f'<span class="muted">· {meta} · {n(r["answers"])} answers{pct}</span></summary><ul>{"".join(lines)}</ul></details>')
    return "".join(items)



# ── week on week and the watchlist ─────────────────────────────────────────────

def rolling_kpis(F: dict) -> str:
    """Five figures for the last seven full days, each against the seven before."""
    from figures import ROLLING_LABELS
    R = F.get("rolling", {})
    figs = R.get("figures", {})
    cells = []
    for key, label in ROLLING_LABELS:
        now, before = figs.get(key, (0, 0))
        if now > before:
            delta = f'<em class="up">▲ {now - before}</em>'
        elif now < before:
            delta = f'<em class="down">▼ {before - now}</em>'
        else:
            delta = '<em class="flat">same</em>'
        if now == 1:  # "1 account practised", "1 new account", "1 person engaged"
            label = label.replace("accounts", "account").replace("people", "person")
        cells.append(f'<div class="kpi"><b>{n(now)}</b><span>{label}</span>'
                     f'<span class="delta">{delta} <i>from {n(before)}</i></span></div>')
    span = ""
    if R.get("this"):
        a, b = R["this"]
        span = f"{fmt_day(a, False)} – {fmt_day(b, False)}, against the seven days before. Today is left out until GA4 has processed it."
    return f'<div class="kpis">{"".join(cells)}</div><p class="small muted">{span}</p>'


ARCH_COLOUR = {"CAS closer": "var(--good)", "SOA crammer": "var(--warn)",
               "Early planner": "var(--fg)", "Browser": "var(--muted)"}


def archetype_chart(F: dict) -> str:
    """Every account: days from sign-up to its exam across, questions answered up, coloured by archetype."""
    pts = F.get("archetype_points", [])
    if not pts:
        return ""
    import math
    W, H, L, R, T, B = 760, 300, 46, 16, 16, 44
    strip = 70                      # the "no exam date" column on the left
    x0, x1 = L + strip + 20, W - R
    cap = 180
    top = max([p["answers"] for p in pts] + [100])
    ymax = next(v for v in (100, 200, 400, 800, 1600, 10**9) if v >= top)
    ys = lambda v: T + (H - T - B) * (1 - math.sqrt(v) / math.sqrt(ymax))
    xs = lambda d: x0 + (x1 - x0) * min(max(d, 0), cap) / cap
    s = [f'<svg viewBox="0 0 {W} {H}" role="img" aria-label="Accounts by days from sign-up to exam and questions answered" class="chart">']
    for v in (0, 10, 50, 100, 200, 400, 800, 1600):
        if v <= ymax:
            y = ys(v)
            s.append(f'<line x1="{L}" x2="{W-R}" y1="{y:.1f}" y2="{y:.1f}" class="grid"/>'
                     f'<text x="{L-6}" y="{y+4:.1f}" class="tick" text-anchor="end">{v}</text>')
    for d in (0, 30, 60, 90, 120, 150, 180):
        s.append(f'<text x="{xs(d):.1f}" y="{H-B+18}" class="tick" text-anchor="middle">{d}{"+" if d == cap else ""}</text>')
    s.append(f'<text x="{(x0+x1)/2:.1f}" y="{H-6}" class="tick" text-anchor="middle">Days from sign-up to exam</text>'
             f'<text x="{L+strip/2:.1f}" y="{H-B+18}" class="tick" text-anchor="middle">No exam</text>'
             f'<text x="{L+strip/2:.1f}" y="{H-B+32}" class="tick" text-anchor="middle">date</text>')
    x60 = xs(60)
    s.append(f'<line x1="{x60:.1f}" x2="{x60:.1f}" y1="{T}" y2="{H-B}" stroke="var(--muted)" stroke-dasharray="3 4"/>'
             f'<text x="{x60+6:.1f}" y="{T+10}" class="tick">60 days</text>')
    seen: dict = {}
    for p in sorted(pts, key=lambda p: p["answers"]):
        base = L + strip / 2 if p["lead"] is None else xs(p["lead"])
        key = (round(base / 6), round(ys(p["answers"]) / 6))
        k = seen[key] = seen.get(key, -1) + 1          # spread points that land on each other
        x = base + (0, 8, -8, 16, -16, 24, -24)[k % 7]
        y = ys(p["answers"]) - (k // 7) * 9
        c = ARCH_COLOUR[p["archetype"]]
        r = 4 + min(p["practised_days"], 15) * 0.5
        ring = (' stroke="var(--fg)" stroke-width="2.5"' if p["paying"] else
                ' stroke="var(--muted)" stroke-width="1.5"' if p["archetype"] == "Browser" else ' stroke="var(--surface)" stroke-width="1"')
        if p["archetype"] == "Browser":
            c = "var(--surface)"
        tip = (f'<title>{esc(p["masked"])}: {p["archetype"]}, {p["answers"]} answered on {plural(p["practised_days"], "day")}'
               + (f', signed up {p["lead"]} days before the exam' if p["lead"] is not None else "") + "</title>")
        s.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{c}"{ring}>{tip}</circle>')
        if p["paying"] or p["practised_days"] >= 2:
            s.append(f'<text x="{x+r+4:.1f}" y="{y+4:.1f}" class="tick">{esc(p["masked"].split("@")[0])}</text>')
    s.append("</svg>")
    legend = "".join(f'<span><svg width="12" height="12" class="sw"><circle cx="6" cy="6" r="5" fill="{c}"/></svg>{a}</span>'
                     for a, c in ARCH_COLOUR.items() if a != "Browser")
    legend += ('<span><svg width="12" height="12" class="sw"><circle cx="6" cy="6" r="4.5" fill="var(--surface)" '
               'stroke="var(--muted)" stroke-width="1.5"/></svg>Browser</span>')
    legend += ('<span><svg width="14" height="14" class="sw"><circle cx="7" cy="7" r="5" fill="var(--surface)" stroke="var(--fg)" stroke-width="2.5"/></svg>Paying</span>'
               '<span>Bigger = more days practised</span>')
    return (f'<h3>Archetypes</h3><p class="small muted">Every account. Across: days from sign-up to the exam it is measured against '
            f'(its next one, else its last); up: questions answered in finished quizzes. Hover a point for the account.</p>'
            f'<div class="figure"><div class="legend">{legend}</div>{"".join(s)}</div>')


def archetype_key(F: dict) -> str:
    """One line under the Watchlist: how many of its accounts are each archetype, and what each means."""
    from figures import ARCHETYPES
    rows = F.get("watchlist", [])
    meaning = {
        "CAS closer": "a CAS or DISC exam, signed up within 60 days of it or practising (both paying customers)",
        "SOA crammer": "an SOA exam, signed up within 60 days of it or practising",
        "Early planner": "signed up more than 60 days before their exam and practised on one day at most",
        "Browser": "no exam date",
    }
    parts = [f'<b>{a}</b> {sum(w.get("archetype") == a for w in rows)}: {meaning[a]}' for a in ARCHETYPES]
    return '<p class="small muted">' + "; ".join(parts) + ".</p>"


def watchlist_table(F: dict) -> str:
    rows = F.get("watchlist", [])
    if not rows:
        return "<p>No account to watch today.</p>"
    end = F["end"]
    body = []
    for w in rows:
        tags = "".join(f'<span class="tag t-{t.split()[0].lower()}">{esc(t)}</span>' for t in w["tags"])
        if w.get("archetype"):
            tags += f'<br><span class="arch">{esc(w["archetype"])}</span>'
        week = (f'{w["week_answers"]} answered, {round(100*w["week_right"]/w["week_answers"])}% right'
                if w["week_answers"] else ("opened the app" if w["week_days"] else '<span class="muted">not seen</span>'))
        if w["week_days"]:
            week += f' · {plural(w["week_days"], "day")}'
        total = (f'{n(w["answers"])} answered, {round(100*w["correct"]/w["answers"])}% right · {plural(w["practised_days"], "day")} practised'
                 if w["answers"] else '<span class="muted">never practised</span>')
        if w["practice_exams"]:
            total += f' · {plural(w["practice_exams"], "practice exam")}'
        exam = (f'{esc(w["exam"])}, {fmt_day(w["exam_date"], False)} <b>({"today" if w["countdown"] == 0 else plural(w["countdown"], "day")})</b>'
                if w["exam"] else '<span class="muted">none dated</span>')
        if w.get("sat"):
            back = (f'back on {plural(len(w["after_sat"]), "day")} since' if w["after_sat"] else "not back since")
            exam = f'Sat {esc(w["sat"][0])} {fmt_day(w["sat"][1], False)}, {back}' + ("<br>" + exam if w["exam"] else "")
        flags = []
        if w["renews"]:
            flags.append(f'renews {fmt_day(w["renews"], False)}')
        if w["last_answered"] and w["last_answered"] < end and not w["week_answers"]:
            flags.append(f'last practised {fmt_day(w["last_answered"], False)}')
        if not w["last_answered"] and w["last_seen"]:
            flags.append(f'last seen {fmt_day(w["last_seen"], False)}')
        body.append(f'<tr><td><b>{esc(w["masked"])}</b> {tags}<br><code>{w["uid"]}</code></td><td>{week}</td><td>{total}</td>'
                    f'<td>{exam}</td><td class="muted">{"; ".join(flags)}</td></tr>')
    head = "<tr><th>Account</th><th>Last 7 days</th><th>All time</th><th>Next exam</th><th></th></tr>"
    return f'<div class="tbl watch"><table><thead>{head}</thead><tbody>{"".join(body)}</tbody></table></div>'


def sitting_table(F: dict) -> str:
    rows = F.get("by_sitting", [])
    if not any(b["accounts"] for b in rows):
        return ""

    def frac(a, b):
        return f"{a} of {b}" if b else '<span class="muted">—</span>'
    body = [[esc(b["label"]), b["accounts"], frac(b["first_day"], b["accounts"]),
             frac(b["returned"], b["eligible"]), frac(b["practised_later"], b["eligible"])] for b in rows]
    return ("<h3>Accounts by how far off their exam was</h3>"
            '<p class="small muted">Accounts created in the window, by days from sign-up to the nearest exam date they set. '
            "Today's sign-ups count only towards the first day. The numbers are small: read them as a direction, not a rate.</p>"
            + table(["Exam was", "Accounts", "Practised on day one", "Came back later", "Practised later"], body))


def checks_html(F: dict) -> tuple[str, str]:
    """(a callout for the top when a check fails, the one-line summary for the bottom)."""
    cs = F.get("checks", [])
    if not cs:
        return "", ""
    failed = [c for c in cs if not c["ok"]]
    days = ", ".join(fmt_day(d, False) for d in F.get("unsaved_days", []))
    def text(c):
        t = esc(c["text"])
        return t + (f" ({days})" if c["name"] == "Answers saved" and not c["ok"] and days else "")
    top = ""
    if failed:
        items = "".join(f"<li><b>{esc(c['name'])}:</b> {text(c)}</li>" for c in failed)
        top = f'<div class="callout"><b>{plural(len(failed), "check")} failed</b><ul class="small">{items}</ul></div>'
    line = " · ".join(f'<span class="{"ok" if c["ok"] else "hi"}">{"✓" if c["ok"] else "✗"}</span> {esc(c["name"])}: {text(c)}' for c in cs)
    bottom = f'<section class="checks"><p class="small muted"><b>Checks.</b> {line}.</p></section>'
    return top, bottom


def facts_html(F: dict) -> str:
    facts = F.get("facts") or []
    if not facts:
        return ""
    def safe(t):  # names and dates are escaped; the facts' own <b> is kept
        return esc(t).replace("&lt;b&gt;", "<b>").replace("&lt;/b&gt;", "</b>")
    return ('<div class="facts"><h3>What happened</h3><p class="small muted">Worked out by the report.</p><ul>'
            + "".join(f"<li>{safe(t)}</li>" for t in facts) + "</ul></div>")


def funnel_weeks(F: dict, N: int = 8) -> str:
    rows = F.get("weekly_funnel", [])[-N:]
    if not rows:
        return ""
    def r(a, b):
        return f"{round(100 * a / b)}%" if b else "—"
    body = [[fmt_day(w["monday"], False), w["new"], f'{w["quiz"]} ({r(w["quiz"], w["new"])})',
             w["answered"], w["returned"]]
            for w in rows]
    return ("<h3>New visitors, week by week</h3>"
            '<p class="small muted">People per week (from Monday): first visits, first quizzes (with the share of that week\'s new people), '
            "people who answered a question and people who came back on a later day. The last two include earlier visitors active that week, "
            "so they aren't a share of the week's new people. The last week is partial. "
            "A week with far more new visitors than usual and no more quizzes is a bot, as on Dec 9–10 2026.</p>"
            + table(["Week of", "New", "First quiz", "Answered", "Came back"], body))


def revenue_html(F: dict) -> str:
    R = F.get("revenue")
    if not R:
        return ""
    names = {w["uid"]: w["masked"] for w in F.get("watchlist", [])}
    ren = "; ".join(f"{esc(names.get(u, u))} on {fmt_day(d, False)}" for u, d in R["renewals"]) or "none"
    canc = f" · {len(R['cancelling'])} set to cancel" if R["cancelling"] else ""
    lapsed = f" · {len(R['lapsed'])} lapsed" if R["lapsed"] else ""
    return (f'<p class="revenue"><b>{R["paying"]} paying</b> · <b>${R["mrr"]}</b> a month{canc}{lapsed} · '
            f'renewals in the next 30 days: {ren}. <span class="muted small">At ${R["price"]} a month, the Upgrade page\'s price.</span></p>')


# ── the page ───────────────────────────────────────────────────────────────────

EXTRA_CSS = """
.facts{background:var(--surface);border-radius:var(--radius);padding:14px 16px;display:flex;flex-direction:column;gap:6px} .facts ul{gap:4px;font-size:14px}
.revenue{font-size:14px;max-width:none}
.callout ul{margin-top:6px} .checks p{max-width:none}
.kpi .delta{font-size:12px;color:var(--muted)} .kpi .delta em{font-style:normal;font-weight:600}
.kpi .delta .up{color:var(--good)} .kpi .delta .down{color:var(--bad)} .kpi .delta i{font-style:normal}
.watch table{font-size:13.5px} .watch td{line-height:1.45} .watch td:first-child{white-space:nowrap}
.watch table{min-width:680px}
.t-paying{background:var(--fg);color:var(--surface);font-weight:700} .watch .arch{font-size:12px;color:var(--muted)} .t-pro{background:var(--fg);color:var(--surface)}
.t-new{background:var(--good-soft);color:var(--good-ink)}
.lanes-scroll{overflow-x:auto;border-radius:var(--radius);background:var(--surface)}
.lanes{min-width:600px;display:flex;flex-direction:column;gap:2px;padding:10px 14px}
.lane-row{border-top:1px solid var(--fill);padding-top:6px} .lane-row:first-of-type{border-top:0}
.lane-head{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:13.5px;line-height:1.3}
.lane-head code{font-size:11.5px;color:var(--muted)} .lane-sum{color:var(--muted);font-variant-numeric:tabular-nums}
.chart.lane .lane-span{stroke:var(--line);stroke-width:2}
.chart.lane .lane-practice{fill:var(--accent)} .chart.lane .lane-open{fill:var(--muted);opacity:.55}
.chart.lane .lane-signup{fill:var(--surface);stroke:var(--accent);stroke-width:2}
.chart.lane .lane-signup-ring{fill:none;stroke:var(--accent);stroke-width:1.5;opacity:.6}
.chart.lane circle:hover,.chart.lane rect:hover{opacity:.7}
.lane-axis-bottom{margin-top:4px}
.legend .sw{display:inline-block;vertical-align:-2px;margin-right:6px}
.journey{border-top:1px solid var(--fill);padding:8px 0} .journey summary{font-size:14.5px;color:var(--fg)}
.journey summary code{font-size:12px;color:var(--muted)} .journey ul{margin-top:8px;font-size:14px;gap:8px}
.journey li{list-style:none;margin-left:-20px;display:grid;grid-template-columns:110px 1fr;gap:10px}
.journey li.muted{display:block;padding-left:120px}
@media (max-width:640px){.journey li{grid-template-columns:1fr;gap:0} .journey li.muted{padding-left:0}}
.jd{color:var(--muted);white-space:nowrap}
.more>details{border-top:1px solid var(--line);padding:12px 0} .more>details>summary{font-size:17px;font-weight:600;color:var(--fg)}
.more>details[open]>summary{margin-bottom:12px} .more>details>*:not(summary)+*{margin-top:12px}
.multiples{display:grid;grid-template-columns:1fr 1fr;gap:12px} @media (max-width:640px){.multiples{grid-template-columns:1fr}}
.mult{background:var(--surface);border-radius:var(--radius);padding:14px 14px 6px;display:flex;flex-direction:column;gap:2px;min-width:0}
.mult-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-weight:600;font-size:15px}
.mult-head b{font-family:var(--mono);font-weight:500;font-size:22px;font-variant-numeric:tabular-nums}
.mult-sub{font-size:12.5px;color:var(--muted);line-height:1.35}
.chart .hit:hover path{opacity:.75}
details summary{cursor:pointer;color:var(--muted)} details .tbl{margin-top:8px}
.tbl.acct td.who{width:30%;background:var(--surface)} .tbl.acct td.day{white-space:nowrap;width:1%}
.tbl.acct tr.grp td{border-top:2px solid var(--fill)} .tbl.acct td code,.tbl td code{font-size:12px;color:var(--muted)}
.scroll{max-height:560px;overflow:auto} .scroll thead th{position:sticky;top:0;background:var(--surface);z-index:1}
table.ret{font-size:13.5px} table.ret th,table.ret td{padding:6px 8px} table.ret td.day{white-space:nowrap}
table.ret td.c1{background:color-mix(in srgb,var(--good) 18%,transparent)}
table.ret td.c2{background:color-mix(in srgb,var(--good) 40%,transparent)}
table.ret td.c3,table.ret td.cp{background:var(--good);color:var(--surface)}
.scroll table.ret tbody tr:not(.hasret) td{color:var(--muted)}
table.ret tfoot td{font-weight:600;border-top:2px solid var(--fill);position:sticky;bottom:0;background:var(--surface)}
.dotp{color:var(--good)} .notes{display:flex;flex-direction:column;gap:12px}
.kpis{grid-template-columns:repeat(auto-fit,minmax(128px,1fr))}
"""


def render(F: dict, notes_html: str = "", generated: str = "") -> str:
    S = F["scalars"]
    partial = F["end"] >= generated[:10] if generated else False
    window = f"{fmt_day(F['start'], False)} – {fmt_day(F['end'], False)} {F['end'][:4]}"
    chans = F["channels"]

    def rate(c, k):
        return round(100 * c[k] / c["new"]) if c["new"] else 0
    ch_rows = [[esc(c["label"]), c["new"], c["engaged"], f'{c["quiz"]} ({rate(c,"quiz")}%)', c["answered"],
                f'{c["returned"]} ({rate(c,"returned")}%)', f'{c["hours"]} h'] for c in chans]
    search = next(c for c in chans if c["label"].startswith("Google"))
    social = next(c for c in chans if c["label"].startswith("LinkedIn"))
    dev_rows = [[name.capitalize(), q, a, f"{100 - round(100*a/q) if q else 0}%"]
                for name, (q, a) in sorted(F["device_funnel"].items(), key=lambda x: -x[1][0]) if q]
    weeks = F.get("weekly_engaged", [])
    this_w, last_w = S.get("engaged_this_week", 0), S.get("engaged_last_week", 0)
    li_days = ", ".join(f"{fmt_day(d, False)} ({v})" for d, v in F["linkedin_top_days"]) or "none"
    countries = ", ".join(f"{esc(c)} {u}" for c, u, _ in F["countries"][:5])
    topics = table(["Exam picked in the quiz builder", "People"], [[esc(t), u] for t, u in F["topics"]])
    read_section = reading_section(F)
    geo_section = geography_section(F)
    exams = table(["Exam study guide read", "People", "Time"], [[esc(e), u, f"{h} h"] for e, u, h in F["exam_pages"]])
    exc_pages = ", ".join(f"<code>{esc(p)}</code> ({u})" for p, _, u in F["exception_pages"][:3])
    exc_browsers = "; ".join(f"{esc(b)}: {k} of {u} people" for b, k, u in F["exception_browsers"][:4])
    jrows = journey_rows(F)
    lane_rows = [r for r in jrows if r["answers"] or len(r["active"]) > 1]
    quiet = [r for r in jrows if r not in lane_rows]
    paying_uids = {p["uid"] for p in F["paying"]}
    quiet_line = (f"<p class=\"small muted\">{plural(len(quiet), 'more account')} signed up and practised nothing since: "
                  + ", ".join(f"{esc(r['masked'])} ({fmt_day(r['created'], False)}{', paying' if r['uid'] in paying_uids else ''})"
                              for r in quiet) + ".</p>") if quiet else ""
    paying = "".join(
        f"<li>A paying subscriber (<code>{p['uid']}</code>) renews {fmt_day(p['period_end'])}" +
        (" and has answered no questions." if not next((r["answers"] for r in F["account_rows"] if r["uid"] == p["uid"]), 0) else ".") + "</li>"
        for p in F["paying"] if p.get("period_end"))
    notes = notes_html.strip() or '<p class="muted">No notes for this run. Write the day\'s reading of the numbers and the actions in a notes file and pass it with <code>--notes</code>.</p>'
    scalars_json = json.dumps({"end": F["end"], "generated": generated, "scalars": S, "state": F.get("state")},
                              sort_keys=True).replace("</", "<\\/")
    week_kpi = (f"{'this week so far' if partial else 'this week'}, against {last_w} last week") if weeks else ""
    checks_top, checks_bottom = checks_html(F)
    today_note = " Today is partial, and GA4 is still processing it." if partial else ""

    return f"""<title>Actuarial Notes Usage</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>{CSS}{EXTRA_CSS}</style>
<script type="application/json" id="usage-figures">{scalars_json}</script>
<main>
<header>
  <div class="eyebrow">Usage report · {window}{" (today is partial)" if partial else ""} · generated {esc(generated)}</div>
  <h1>How people use Actuarial Notes</h1>
  <p class="muted">From GA4 and the production database, with bots, the e2e suite and the team taken out. How each number is made is under <i>More detail</i> at the end.</p>
</header>

<section>
  {rolling_kpis(F)}
</section>

<section class="notes">
  <h2>This run: what changed and what to do</h2>
  {checks_top}
  {facts_html(F)}
  {notes}
</section>

<section id="watch">
  <h2>Watchlist</h2>
  {revenue_html(F)}
  <p class="small muted">Accounts active in the last seven days, every paying or Pro account, every account with an exam in the next 60 days, and every account whose exam was in the last 30. Answers here are questions in finished quizzes.</p>
  {archetype_key(F)}
  {archetype_chart(F)}
  {watchlist_table(F)}
</section>

<section>
  <h2>1. Usage</h2>
  <div class="figure">
    <div class="legend"><span><i style="background:var(--accent)"></i>Engaged people</span><span><i style="background:var(--accent-soft)"></i>All visitors after the filters (an upper bound)</span></div>
    {daily_chart(F)}
    <p class="small muted">Daily, in the property's time zone. Hover a bar for the day's numbers.{today_note}</p>
  </div>
  <h3>What they did, week by week</h3>
  <p class="small muted">Monday to Sunday, each measure on its own scale; the number beside each title is the window's total.{" The lighter last bar is this week so far." if partial else ""}</p>
  {activity_chart(F, partial)}
</section>

<section>
  <h2>2. Engagement: from first visit to habit</h2>
  <div class="figure">{funnel_chart(S)}
    <p class="small muted">People (browser IDs) who did each at least once in the window.</p>
  </div>
  <ul>
    <li><b>{S['quiz_drop_pct']}% of people who open a quiz never answer a question</b>: {S['mobile_quiz_drop_pct']}% on mobile, {S['desktop_quiz_drop_pct']}% on desktop.</li>
    <li><b>{S['next_visit_pct']}% of new visitors came back on a later day</b> ({S['day2_return']} of {n(S['first_visit'])}). Returning visitors are {S['returning_share_pct']}% of people but {S['returning_time_pct']}% of the time spent in the app.</li>
    <li><b>Search</b> sends the most engaged visitors ({search['engaged']} of {search['new']}), but only {rate(search,'quiz')}% start a quiz; {S['question_landing_sessions']} sessions began on a question page. <b>LinkedIn</b> visitors start quizzes at {rate(social,'quiz')}%.</li>
  </ul>
  {table(["Source", "New visitors", "Engaged", "Start quiz", "Answer", "Came back", "Time"], ch_rows)}
  {funnel_weeks(F)}
  {sitting_table(F)}
</section>

<section id="journeys">
  <h2>3. Account journeys</h2>
  <p>Every reader account active in the window, one line each, most answers first. Answers here are the ones saved to the account, so they run lower than the Watchlist's finished-quiz questions wherever an account practised during the Nov 30–Dec 7 gap. Guests can't be followed one by one: GA4 doesn't link a browser's visits to a person.</p>
  <div class="legend">
    <span><svg width="14" height="14" class="sw"><circle cx="7" cy="7" r="5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/></svg>Signed up</span>
    <span><svg width="16" height="16" class="sw"><circle cx="8" cy="8" r="7" fill="var(--accent)"/></svg>Practised (size = questions answered)</span>
    <span><svg width="8" height="14" class="sw"><rect x="2.5" y="2" width="3" height="10" rx="1" fill="var(--muted)" opacity=".55"/></svg>Opened the app, saved nothing</span>
  </div>
  {swimlanes(lane_rows, F["end"]) if lane_rows else "<p>No account was active in the window.</p>"}
  {quiet_line}
  <ul>
    <li><b>{S['accounts_returned']} of {S['accounts_shown']} accounts came back after their first day</b>, {S['accounts_practised_on_return']} of them to practise.</li>
    <li><b>{S['accounts_pro_key'] + S['paying_subscribers'] + S['accounts_beta']} have Pro:</b> {S['paying_subscribers']} through Stripe, {S['accounts_pro_key']} through an access key ({S['pro_keys_readers']} of {S['pro_keys_total']} keys reached a reader).</li>
    {paying}
  </ul>
  <h3>Each journey, day by day</h3>
  <p class="small muted">Open an account to read its days. Runs of days where the app was only opened are folded into one line.</p>
  <div>{journey_details(lane_rows)}</div>
  <script>document.querySelectorAll('.lanes-scroll').forEach(e => {{ e.scrollLeft = e.scrollWidth; }});</script>
</section>

{checks_bottom}

<section class="more">
  <h2>More detail</h2>
  <details><summary>What people study</summary>
    <div class="two">{topics}{exams}</div>
    <p class="small">Other features, people who used each: flashcard review {S['flashcard_reviewed']}, Concept Craft {S['craft_combined']}, Quiz Battle {S['battle_started']}, PCPA project {S['project_started']}, Store link {S['store_outbound_clicked']}, search {S['search']}.</p>
  </details>
  <details><summary>What people read</summary>
    {read_section}
  </details>
  <details><summary>Where people are</summary>
    {geo_section}
  </details>
  <details><summary>Returns by first-visit day</summary>
    <p class="small">Each row is the people whose first visit fell on that day; D<i>n</i> counts how many were back <i>n</i> days later. {S['cohort_d1']} of {n(S['cohort_new'])} ({S['next_day_pct']}%) came back the next day.</p>
    {cohort_table(F)}
  </details>
  <details><summary>Devices and guests</summary>
    <ul class="small">
      <li><b>Device:</b> {S['mobile_share_pct']}% of people are on mobile, producing {S['mobile_time_pct']}% of the time spent.</li>
      {table(["Device", "Opened quiz", "Answered", "Lost"], dev_rows)}
      <li><b>Guests vs accounts:</b> GA4 recorded {n(S['answer_events'])} answers and accounts saved {n(S['db_answers'])}; at least {S['guest_answer_share_min_pct']}% of answers came from guests.</li>
      <li><b>Daily-plan email:</b> {S['email_optins']} opted in. Content reports from readers: {S['content_reports']}.</li>
    </ul>
  </details>
  <details><summary>Errors and data quality</summary>
    <ul class="small">
      <li><b>{S['exception']} people ({S['exception_pct']}% of engaged people) hit a JavaScript error</b>, most on {exc_pages}. By browser: {exc_browsers}. The error text can't be read until <code>description</code> is registered in GA4.</li>
      <li><b>Taken out:</b> the e2e suite ({n(S['e2e_users'])} IDs), the Singapore crawler ({n(S['crawler_singapore'])}), a Linux crawler ({S['crawler_linux']}), and team traffic ({S['internal_ids']} tagged IDs, {S['internal_time_pct']}% of time). Engaged people are {S['engaged_share_of_ga_pct']}% of GA4's {n(S['ga_users_all'])} "users".</li>
    </ul>
  </details>
  <details><summary>Method</summary>
    <ul class="small">
      <li><b>Window:</b> {window}, GA4 property time zone.</li>
      <li><b>GA4 people:</b> production host only; minus GA4's Internal Traffic label; minus crawler signatures (<code>scripts/usage_report/segments.py</code>); minus the team's untagged devices from the private config. About {n(S['visitors'])} visitors remain; <i>engaged</i> means they fired <code>user_engagement</code>, which the distributed bot never does.</li>
      <li><b>Database:</b> the team's accounts are left out; guests leave nothing in it. Emails are masked; the code is the start of the account's ID.</li>
      <li>How to produce this report: <code>docs/usage-report.md</code>.</li>
    </ul>
  </details>
</section>
</main>"""


# ── the executive edition ─────────────────────────────────────────────────────
# Three graphics in a situation → complication → resolution story (Minto's SCR):
# where we are, what stands in the way, what to do next. The numbers are the
# detailed report's; the actions are the one hand-written part (--exec-notes).

def _hbars(rows: list[tuple[str, float, str]], W: int = 760, rh: int = 34, label_w: int = 230,
           colour: str = "var(--fg)", soft: set | None = None) -> str:
    """Horizontal bars: (label, value 0..1 of the widest, text at the bar's end)."""
    soft = soft or set()
    H = len(rows) * rh + 6
    pw = W - label_w - 190
    s = [f'<svg viewBox="0 0 {W} {H}" role="img" class="chart">']
    for k, (label, v, txt) in enumerate(rows):
        y = 4 + k * rh
        w = max(pw * v, 3) if v else 0          # a zero is no bar, not a sliver
        fill = "var(--accent-soft)" if label in soft else colour
        s.append(f'<text x="{label_w-12}" y="{y+rh/2+1:.1f}" class="tick" text-anchor="end" style="font-size:13px">{esc(label)}</text>'
                 + (f'<rect x="{label_w}" y="{y+5}" width="{w:.1f}" height="{rh-12}" rx="4" fill="{fill}"/>' if w else "")
                 + f'<text x="{label_w+w+(8 if w else 11):.1f}" y="{y+rh/2+1:.1f}" class="val" style="font-size:13px">{txt}</text>')
    s.append("</svg>")
    return "".join(s)


def exec_weeks_chart(F: dict, N: int = 10) -> str:
    weeks = F.get("weekly_engaged", [])[-N:]
    if not weeks:
        return ""
    W, H, L, B, T = 760, 230, 40, 40, 24
    mx = max(v for _w, v in weeks) or 1
    mx = ((mx // 50) + 1) * 50
    pw, ph = W - L - 10, H - B - T
    bw = pw / len(weeks)
    s = [f'<svg viewBox="0 0 {W} {H}" role="img" aria-label="Engaged people per week" class="chart">']
    for v in range(0, mx + 1, 50):
        y = T + ph - ph * v / mx
        s.append(f'<line x1="{L}" x2="{W-10}" y1="{y:.1f}" y2="{y:.1f}" class="grid"/>'
                 f'<text x="{L-6}" y="{y+4:.1f}" class="tick" text-anchor="end">{v}</text>')
    for k, (wk, v) in enumerate(weeks):
        monday = dt.date.fromisocalendar(int(wk[:4]), int(wk[4:]), 1)
        x, w = L + k * bw + bw * 0.18, bw * 0.64
        y = T + ph - ph * v / mx
        last = monday + dt.timedelta(days=6) >= dt.date.fromisoformat(F["end"])   # this week, still partial
        s.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{T+ph-y:.1f}" rx="3" '
                 f'fill="{"var(--accent-soft)" if last else "var(--fg)"}"><title>Week of {monday:%b %-d}: {v}</title></rect>'
                 f'<text x="{x+w/2:.1f}" y="{y-6:.1f}" class="val" text-anchor="middle" style="font-size:12px">{v}</text>'
                 f'<text x="{x+w/2:.1f}" y="{H-B+18}" class="tick" text-anchor="middle">{monday:%b %-d}</text>')
    s.append("</svg>")
    return "".join(s)


def render_exec(F: dict, actions_html: str = "", generated: str = "") -> str:
    S = F["scalars"]
    weeks = F.get("weekly_engaged", [])
    def _monday(wk):
        return dt.date.fromisocalendar(int(wk[:4]), int(wk[4:]), 1)
    # A week is full once its Sunday is before the run's day; GA4 has no row yet for a week with no data.
    full = [w for w in weeks if _monday(w[0]) + dt.timedelta(days=6) < dt.date.fromisoformat(F["end"])][-10:]
    first, last = (full[0][1], full[-1][1]) if full else (0, 0)
    ladder = [("Engaged on the site", S["engaged"]), ("Opened a quiz", S["first_quiz"]),
              ("Created an account", S["accounts_created"]),
              ("Practised on 2+ days", S["accounts_practised_2plus_days"]), ("Paying", S["paying_subscribers"])]
    top = ladder[0][1] or 1
    funnel = _hbars([(a, v / top, f'<tspan font-weight="700">{n(v)}</tspan>'
                      + (f' · {v*100/top:.1f}%' if k else "")) for k, (a, v) in enumerate(ladder)])
    buckets = [b for b in F.get("by_sitting", []) if b["eligible"]]
    timing = _hbars([(b["label"], (b["practised_later"] / b["eligible"]),
                      f'<tspan font-weight="700">{b["practised_later"]} of {b["eligible"]}</tspan> practised again'
                      + (" so far" if b["label"] == "More than 2 months" else ""))
                     for b in buckets], colour="var(--good)")
    paying = S["paying_subscribers"]
    practised = S["accounts_practised_2plus_days"]
    recent = sorted(v for _w, v in full[-6:]) or [0]
    typical = int(round(recent[len(recent) // 2], -1))
    cas = sum(1 for p in F.get("archetype_points", []) if p["paying"] and p["archetype"] == "CAS closer")
    if paying and cas == paying:
        pay_line = (". Both are" if paying == 2 else ". All are") + " CAS or DISC candidates who signed up within weeks of their exam"
    else:
        pay_line = f", {cas} of them CAS closers" if cas else ""
    by = {b["label"]: b for b in F.get("by_sitting", [])}
    near = [by[k] for k in ("Within 2 weeks", "2 weeks to 2 months") if k in by]
    far = by.get("More than 2 months")
    none = by.get("No exam date")
    recent6 = [v for _w, v in full[-6:]]
    peak_w = max(full, key=lambda t: t[1]) if full else None
    since = dt.date.fromisocalendar(int(full[-6][0][:4]), int(full[-6][0][4:]), 1) if len(full) >= 6 else None
    steady_line = ((f"After a spike in the week of {dt.date.fromisocalendar(int(peak_w[0][:4]), int(peak_w[0][4:]), 1):%b %-d}, it has "
                    if peak_w and peak_w[1] > max(recent6) else "It has ")
                   + (f"held at {min(recent6)} to {max(recent6)} a week since {since:%b %-d}" if since else f"been {first} to {last} a week")
                   + (f", and this week has already reached {weeks[-1][1]}." if weeks and weeks[-1] not in full and weeks[-1][1] > max(recent6)
                      else f"; this week so far it is {weeks[-1][1]}." if weeks and weeks[-1] not in full else "."))
    timing_line = (f'Of the accounts that signed up within two months of their exam, {sum(b["practised_later"] for b in near)} of '
                   f'{sum(b["eligible"] for b in near)} came back to practise. Of those who signed up more than two months out, '
                   f'{far["practised_later"] if far else 0} of {far["eligible"] if far else 0} have so far, though some of them have not yet reached their last two months.'
                   + (f' The largest group, {none["eligible"]} accounts with no exam date, has {plural(none["practised_later"], "return")}.'
                      if none and none["eligible"] >= max(b["eligible"] for b in F["by_sitting"]) else "")
                   + " Knowing the date is what lets the app reach someone at the right moment.")
    css = (Path(__file__).parent / "report.css").read_text()
    window = f'{fmt_day(F["start"], False)} – {fmt_day(F["end"], False)}'
    actions = actions_html.strip() or '<p class="muted">No actions written for this edition. Pass them with <code>--exec-notes</code>.</p>'
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Usage in brief</title><style>{css}{EXTRA_CSS}
.exec main{{max-width:820px}} .act{{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:40px 0 4px}}
.exec h2{{font-size:24px;line-height:1.25;margin:0 0 10px}} .exec .lede{{font-size:17px;line-height:1.55}}
.exec .figure{{margin:18px 0 6px}} .exec ol li{{margin:10px 0;line-height:1.5}}
</style></head><body class="exec"><main>
<header>
  <div class="eyebrow">Usage in brief · {window} · generated {esc(generated)}</div>
  <h1>Who pays, and what to do next</h1>
  <p class="muted">The short version of the usage report: three pictures and what they mean. People are real readers, with bots and the team taken out.</p>
</header>

<div class="act">1 · Situation</div>
<h2>People are finding the notes: steady at about {typical} engaged people a week.</h2>
<p class="lede">{n(S["engaged"])} people engaged with the site since {fmt_day(F["start"], False)}. {steady_line} More than half arrive from Google search.</p>
<div class="figure"><div class="legend"><span><i style="background:var(--fg)"></i>Engaged people per week</span>{'<span><i style="background:var(--accent-soft)"></i>This week so far</span>' if weeks and weeks[-1] not in full else ''}</div>{exec_weeks_chart(F)}</div>

<div class="act">2 · Complication</div>
<h2>Very few readers become practising customers: {paying} of {n(S["engaged"])}.</h2>
<p class="lede">Most readers never open a quiz, but the steepest drop comes after that: of the {n(S["first_quiz"])} who opened one, only {S["accounts_created"]} made an account ({round(100*S["accounts_created"]/max(S["first_quiz"],1))}%). {practised} practised on more than one day, and {paying} pay{pay_line}.</p>
<div class="figure">{funnel}<p class="small muted">The first two steps are GA4's people (browsers), the rest are accounts in the database. Each share is of everyone engaged. GA4 can count one phone as several people, so the first two rows run high and the later shares are lower bounds.</p></div>

<div class="act">3 · Resolution</div>
<h2>Timing matters: the people who come back are the ones studying now.</h2>
<p class="lede">{timing_line}</p>
<div class="figure">{timing}<p class="small muted">Accounts created since {fmt_day(F["start"], False)}, by how far off the exam they set was when they signed up. Small numbers: a direction, not a rate. An account counts as practising again if it practised on a later day before {fmt_day(F["end"], False)}.</p></div>
<h3>What to do next</h3>
{actions}
<p class="small muted" style="margin-top:40px">The full report, with every figure, the watchlist and how each number is made, is the detailed edition, generated with this one by <code>scripts/usage_report/run.py</code>.</p>
</main></body></html>"""


# ── the time-and-place edition ─────────────────────────────────────────────────

def place_heatmap(grid: list[list[float]]) -> str:
    """Weekday × local hour, each cell's shade its engaged hours."""
    mx = max((v for row in grid for v in row), default=0) or 1
    L, T, cw, ch = 44, 22, 29, 26
    W, H = L + 24 * cw + 4, T + 7 * ch + 6
    s = [f'<svg viewBox="0 0 {W} {H}" role="img" aria-label="Engaged hours by weekday and local hour" class="chart">']
    for h in range(0, 24, 3):
        s.append(f'<text x="{L + h*cw + cw/2:.1f}" y="{T-8}" class="tick" text-anchor="middle">{place_mod.hour_label(h)}</text>')
    for d, row in enumerate(grid):
        y = T + d * ch
        s.append(f'<text x="{L-8}" y="{y + ch/2 + 4:.1f}" class="tick" text-anchor="end">{place_mod.DAYS[d]}</text>')
        for h, v in enumerate(row):
            op = (v / mx) ** 0.6 if v else 0
            s.append(f'<rect x="{L + h*cw + 1:.1f}" y="{y+1}" width="{cw-2}" height="{ch-2}" rx="3" '
                     f'fill="{"var(--fg)" if v else "var(--surface)"}" fill-opacity="{max(op, 0.06) if v else 1:.2f}">'
                     f'<title>{place_mod.DAYS[d]} {place_mod.hour_label(h)}: {v:.1f} h</title></rect>')
    s.append("</svg>")
    return "".join(s)


def place_hour_bars(hours: list[float]) -> str:
    """Engaged hours by local hour of day."""
    mx = nice_max(int(max(hours + [1])) + 1)
    W, H, L, T, B = 760, 200, 40, 14, 26
    pw, ph = W - L - 8, H - T - B
    bw = pw / 24
    s = [f'<svg viewBox="0 0 {W} {H}" role="img" aria-label="Engaged hours by local hour" class="chart">']
    for v in (0, mx // 2, mx):
        y = T + ph - ph * v / mx
        s.append(f'<line x1="{L}" x2="{W-8}" y1="{y:.1f}" y2="{y:.1f}" class="grid"/>'
                 f'<text x="{L-6}" y="{y+4:.1f}" class="tick" text-anchor="end">{v} h</text>')
    for h, v in enumerate(hours):
        x, w = L + h * bw + bw * 0.15, bw * 0.7
        y = T + ph - ph * v / mx
        s.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{T+ph-y:.1f}" rx="3" class="bar-b">'
                 f'<title>{place_mod.hour_label(h)}: {v} h</title></rect>')
        if h % 3 == 0:
            s.append(f'<text x="{x+w/2:.1f}" y="{H-8}" class="tick" text-anchor="middle">{place_mod.hour_label(h)}</text>')
    s.append("</svg>")
    return "".join(s)


def render_place(F: dict, notes_html: str = "", generated: str = "") -> str:
    """Time and place: where readers are, how that is changing, and when they study."""
    css = (Path(__file__).parent / "report.css").read_text()
    window = f'{fmt_day(F["start"], False)} – {fmt_day(F["end"], False)}'
    conts = F.get("place_continents") or []
    top = conts[0][1] if conts else 1
    total_h = sum(h for _c, h in conts) or 1
    cont_bars = _hbars([(c, h / top, f'<tspan font-weight="700">{h:g} h</tspan> · {round(100*h/total_h)}%') for c, h in conts],
                       label_w=130)
    # continents, week by week (the last 12 weeks), on one scale each
    cw = F.get("place_continent_weeks") or []
    weeks = []
    for w in cw[-12:]:
        monday = dt.date.fromisocalendar(int(w["week"][:4]), int(w["week"][4:]), 1)
        weeks.append({**w, "monday": monday.isoformat()})
    partial = bool(weeks) and dt.date.fromisoformat(weeks[-1]["monday"]) + dt.timedelta(days=6) >= dt.date.fromisoformat(F["end"])
    mults = "".join(
        f'<div class="mult"><div class="mult-head"><span>{esc(c)}</span><b>{sum(w.get(c, 0) for w in weeks):.0f} h</b></div>'
        f'<div class="mult-sub">engaged hours a week; {len(weeks)} weeks in all</div>{activity_panel([{**w, c: round(w.get(c, 0))} for w in weeks], c, c, partial)}</div>'
        for c, h in conts[:4] if h >= 0.05 * total_h)
    peaks = F.get("place_country_peak") or {}
    cs = F.get("geo_countries") or []
    ctab = table(["Country", "People", "Engaged sessions", "Time", "Min per person", "Busiest local hour"],
                 [[esc(c), u, e, f"{h} h", round(h * 60 / u) if u else "–",
                   place_mod.hour_label(peaks[c]) if c in peaks else "–"] for c, u, e, h, _p in cs])
    city = table(["City", "People", "Engaged sessions", "Time"],
                 [[esc(c), u, e, f"{h} h"] for c, u, e, h in F.get("geo_cities") or []])
    ph = F.get("place_peak_hour")
    kpis = [(F.get("geo_n_countries", 0), "countries with an engaged reader"),
            (f'{F.get("geo_outside_na_pct", 0)}%', "of engaged time from outside the US and Canada"),
            (place_mod.hour_label(ph) if ph is not None else "–", "busiest hour, on the reader's own clock"),
            (f'{F.get("place_evening_pct", 0) + F.get("place_late_pct", 0)}%', "of engaged time after 6 pm local"),
            (f'{F.get("place_weekend_pct", 0)}%', "of engaged time on weekends")]
    kpi_html = '<div class="kpis">' + "".join(f'<div class="kpi"><b>{v}</b><span>{esc(t)}</span></div>' for v, t in kpis) + "</div>"
    lead_cont = ", ".join(f"{c} {round(100*h/total_h)}%" for c, h in conts[:3])
    notes = notes_html.strip() or ""
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Time and place</title><meta name="claude:search" content="A usage report on where a study site's readers are and when they study: engaged time by continent, country and city, each continent week by week, and a weekday by hour heatmap on readers' local clocks. Also called a geography and time-of-day analytics report."><style>{css}{EXTRA_CSS}
.place main{{max-width:900px}} .place .figure{{margin:16px 0 6px}}
.globe{{position:relative;margin:16px 0 8px;background:var(--surface);color:var(--fg);border-radius:var(--radius);overflow:hidden;touch-action:none}}
.globe canvas{{display:block;width:100%;cursor:grab}} .globe canvas:active{{cursor:grabbing}}
.tbar{{background:var(--surface);color:var(--fg);border-radius:var(--radius);padding:12px 14px;margin:0 0 8px;display:grid;gap:8px}}
.tbar-top{{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}} .tl-label{{font-size:13px;font-weight:600}}
.seg{{display:flex;gap:4px;flex-wrap:wrap}} .seg button{{font:inherit;font-size:13px;font-weight:600;min-height:36px;padding:0 12px;border-radius:999px;border:1.5px solid var(--fg);background:transparent;color:var(--fg);cursor:pointer}}
.seg button[aria-pressed="true"]{{background:var(--fg);color:var(--surface)}} .seg button:focus-visible,.tbar input:focus-visible{{outline:2px solid var(--fg);outline-offset:2px}}
.tbar canvas{{display:block;width:100%;cursor:ew-resize;touch-action:none}} .tbar input{{width:100%;accent-color:var(--fg)}} .tbar input:disabled{{opacity:.35}}
.zoom{{position:absolute;top:10px;right:10px;display:flex;flex-direction:column;gap:6px}}
.zoom button{{width:40px;height:40px;border-radius:999px;border:1.5px solid var(--fg);background:var(--surface);color:var(--fg);font:600 18px/1 var(--sans);cursor:pointer}}
.zoom button:disabled{{opacity:.3;cursor:default}} .zoom button:focus-visible{{outline:2px solid var(--fg);outline-offset:2px}}
.globe-tip{{position:absolute;pointer-events:none;background:var(--fg);color:var(--surface);font-size:13px;font-weight:600;padding:4px 8px;border-radius:6px;white-space:nowrap}}
</style></head><body class="place"><main>
<header>
  <div class="eyebrow">Time and place · {window} · generated {esc(generated)}</div>
  <h1>Where readers are, and when they study</h1>
  <p class="muted">Engaged readers only, with bots and the team taken out. Time is engaged time; hours are on each reader's own clock.</p>
</header>
{kpi_html}
{place_globe(F)}
{('<section class="notes">' + notes + '</section>') if notes else ''}

<section>
  <h2>Where the time comes from</h2>
  <p>By continent: {lead_cont}.</p>
  <div class="figure">{cont_bars}</div>
  <h3>Each continent, week by week</h3>
  <p class="small muted">Engaged hours a week over the last 12 weeks, each on its own scale{"; the last week is still in progress" if partial else ""}.</p>
  <div class="multiples">{mults}</div>
  <h3>Countries</h3>
  <p class="small muted">Ranked by engaged time. Minutes per person shows who comes back: a high figure is a few people reading often.</p>
  {ctab}
  <h3>Cities</h3>
  <p class="small muted">A city is where GA4 places the connection, so a phone network or a cloud host (Ashburn, Virginia) can stand in for the reader's town.</p>
  {city}
</section>

<section>
  <h2>When they study</h2>
  <p>On their own clocks, readers study most at {place_mod.hour_label(ph) if ph is not None else "–"} and on {place_mod.DAY_NAMES.get(F.get("place_peak_day"), "–")}. {F.get("place_evening_pct", 0)}% of engaged time falls between 6 pm and midnight, {F.get("place_late_pct", 0)}% between midnight and 6 am, {F.get("place_morning_pct", 0)}% in the morning and {F.get("place_afternoon_pct", 0)}% in the afternoon.</p>
  <div class="figure">{place_hour_bars(F.get("place_hours") or [0]*24)}</div>
  <h3>Weekday and hour</h3>
  <div class="figure">{place_heatmap(F.get("place_grid") or [[0]*24 for _ in range(7)])}</div>
  <p class="small muted">GA4 reports the hour in the property's time zone (Toronto); each hour is moved to the reader's clock by their country's zone, or their state or province where a country has several. {F.get("place_unplaced_pct", 0)}% of engaged time is from places with no zone on file and is left out of these two charts.</p>
</section>
<p class="small muted" style="margin-top:40px">The third edition of the usage report, generated with the others by <code>scripts/usage_report/run.py</code>. How each number is made: <code>docs/usage-report.md</code>.</p>
</main></body></html>"""


GLOBE_JS = r"""
{
const wrap = document.getElementById('globe'), cv = wrap.querySelector('canvas'), tip = wrap.querySelector('.globe-tip');
const TL = JSON.parse(document.getElementById('globe-timeline').textContent);
const N = TL.days.length, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bar = document.getElementById('tbar'), spark = bar.querySelector('canvas'), slider = document.getElementById('tl-start'), lab = document.getElementById('tl-label');
let geo = null, rot = [40, -18], held = 0, drag = null, last = performance.now(), W = 0, H = 0, proj = null, shown = [];
let win = 0, start = 0, PTS = [], big = 0.01, k = 1;
const KMAX = 24, pts = new Map(); let pinch = null;
const daily = new Array(N).fill(0);
TL.rows.forEach(r => { daily[r[1]] += r[2] / 3600; });
const fmt = iso => new Date(iso + 'T12:00:00').toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' });
const hrs = h => h >= 1 ? h.toFixed(1) + ' h' : Math.round(h * 60) + ' min';
function select() {
  const lo = win ? start : 0, hi = win ? Math.min(N - 1, start + win - 1) : N - 1;
  const by = new Map();
  TL.rows.forEach(([c, d, s, u]) => {
    if (d < lo || d > hi) return;
    const p = by.get(c) || { ...TL.cities[c], hours: 0, people: 0, days: 0 };
    p.hours += s / 3600; p.people += u; p.days += 1; by.set(c, p);
  });
  PTS = [...by.values()].sort((a, b) => b.hours - a.hours);
  big = Math.max(...PTS.map(p => p.hours), 0.01);
  const total = PTS.reduce((t, p) => t + p.hours, 0);
  lab.textContent = (win ? `${fmt(TL.days[lo])} – ${fmt(TL.days[hi])}` : `All time, ${fmt(TL.days[0])} – ${fmt(TL.days[N - 1])}`)
    + ` · ${hrs(total)} in ${PTS.length} ${PTS.length === 1 ? 'city' : 'cities'}`;
  slider.disabled = !win; slider.max = Math.max(0, N - (win || N)); slider.value = lo;
  bar.querySelectorAll('[data-w]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.w === win)));
  drawSpark(lo, hi); draw();
}
function drawSpark(lo, hi) {
  const dpr = window.devicePixelRatio || 1, w = spark.clientWidth, h = 56;
  spark.width = w * dpr; spark.height = h * dpr; spark.style.height = h + 'px';
  const ctx = spark.getContext('2d'), cs = getComputedStyle(bar), ink = cs.color;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
  const mx = Math.max(...daily, 0.01), bw = w / N;
  ctx.fillStyle = ink; ctx.globalAlpha = .07; ctx.fillRect(lo * bw, 0, (hi - lo + 1) * bw, h);
  daily.forEach((v, d) => {
    const bh = Math.max(v ? 2 : 0, (h - 6) * Math.sqrt(v / mx));
    ctx.globalAlpha = d >= lo && d <= hi ? .9 : .22;
    ctx.fillRect(d * bw + bw * .1, h - bh, Math.max(1, bw * .8), bh);
  });
  ctx.globalAlpha = 1;
}
const grat = d3.geoGraticule10();
const dec = f => { const o = []; let x = 0, y = 0; for (let i = 0; i + 1 < f.length; i += 2) { x += f[i]; y += f[i + 1]; o.push([x / 100, y / 100]); } return o; };
const ring = f => { const o = dec(f); if (o.length && (o[0][0] !== o[o.length - 1][0] || o[0][1] !== o[o.length - 1][1])) o.push(o[0].slice()); return o; };
const size = p => 2.5 + 15 * Math.sqrt(p.hours / big);
function resize() {
  const dpr = window.devicePixelRatio || 1;
  W = wrap.clientWidth; H = Math.min(W, 520);
  cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + 'px';
  cv.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
  select();
}
function draw() {
  if (!W) return;
  const ctx = cv.getContext('2d'), cs = getComputedStyle(wrap), ink = cs.color, ground = cs.backgroundColor;
  proj = d3.geoOrthographic().rotate(rot).translate([W / 2, H / 2]).scale((H / 2 - 8) * k).clipAngle(90);
  const path = d3.geoPath(proj, ctx), centre = [-rot[0], -rot[1]];
  ctx.clearRect(0, 0, W, H); ctx.lineJoin = 'round';
  ctx.beginPath(); path({ type: 'Sphere' }); ctx.globalAlpha = .04; ctx.fillStyle = ink; ctx.fill();
  ctx.globalAlpha = .5; ctx.strokeStyle = ink; ctx.lineWidth = 1; ctx.stroke();
  ctx.beginPath(); path(grat); ctx.globalAlpha = .07; ctx.lineWidth = .75; ctx.stroke();
  if (geo) {
    ctx.beginPath(); path(geo.land); ctx.globalAlpha = .2; ctx.fill(); ctx.globalAlpha = .6; ctx.lineWidth = .75; ctx.stroke();
    ctx.beginPath(); path(geo.lakes); ctx.globalAlpha = 1; ctx.fillStyle = ground; ctx.fill(); ctx.globalAlpha = .04; ctx.fillStyle = ink; ctx.fill();
    ctx.beginPath(); path(geo.borders); ctx.globalAlpha = .3; ctx.stroke();
  }
  shown = [];
  for (let i = PTS.length - 1; i >= 0; i--) {
    const p = PTS[i];
    if (d3.geoDistance([p.lng, p.lat], centre) > Math.PI / 2 - .02) continue;
    const [x, y] = proj([p.lng, p.lat]), r = size(p);
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.globalAlpha = .78; ctx.fillStyle = ink; ctx.fill();
    ctx.globalAlpha = 1; ctx.strokeStyle = ground; ctx.lineWidth = 1.25; ctx.stroke();
    shown.push({ i, x, y, r });
  }
  const taken = [];
  ctx.font = '600 12px ' + cs.fontFamily; ctx.textBaseline = 'middle';
  shown.slice().sort((a, b) => a.i - b.i).slice(0, Math.round(14 * Math.sqrt(k))).forEach(s => {
    const t = PTS[s.i].label, w = ctx.measureText(t).width, x = s.x + s.r + 5, y = s.y;
    const box = [x - 2, y - 8, x + w + 2, y + 8];
    if (x + w > W - 4 || taken.some(b => !(box[2] < b[0] || box[0] > b[2] || box[3] < b[1] || box[1] > b[3]))) return;
    taken.push(box);
    ctx.globalAlpha = 1; ctx.lineWidth = 3; ctx.strokeStyle = ground; ctx.strokeText(t, x, y); ctx.fillStyle = ink; ctx.fillText(t, x, y);
  });
}
function frame(now) {
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  if (!still && !drag && k < 1.05 && now > held) { rot = [rot[0] + 6 * dt, rot[1]]; draw(); }
  requestAnimationFrame(frame);
}
cv.addEventListener('pointerdown', e => {
  pts.set(e.pointerId, [e.clientX, e.clientY]); cv.setPointerCapture(e.pointerId); tip.hidden = true;
  if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), k }; drag = null; return; }
  drag = { x: e.clientX, y: e.clientY, rot: rot.slice() };
});
cv.addEventListener('pointermove', e => {
  if (pts.has(e.pointerId)) pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; zoomTo(pinch.k * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d); return; }
  if (drag) {
    const f = 180 / ((H || 1) * k);
    rot = [drag.rot[0] + (e.clientX - drag.x) * f, Math.max(-80, Math.min(80, drag.rot[1] - (e.clientY - drag.y) * f))];
    draw(); return;
  }
  const b = cv.getBoundingClientRect(), mx = e.clientX - b.left, my = e.clientY - b.top;
  const hit = shown.filter(s => Math.hypot(s.x - mx, s.y - my) <= Math.max(s.r, 6)).sort((a, b) => a.r - b.r)[0];
  if (!hit) { tip.hidden = true; return; }
  const p = PTS[hit.i];
  tip.textContent = `${p.label}: ${hrs(p.hours)} on ${p.days} ${p.days === 1 ? 'day' : 'days'}`;
  tip.hidden = false; tip.style.left = Math.min(mx + 12, W - tip.offsetWidth - 4) + 'px'; tip.style.top = (my + 12) + 'px';
});
const release = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; drag = null; held = performance.now() + 4000; };
cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', release);
// Zoom: the buttons, a pinch, Ctrl or ⌘ with the wheel, or a double-click on a place to fly in on it.
function zoomTo(z) { k = Math.max(1, Math.min(KMAX, z)); held = performance.now() + 4000; zoomOut.disabled = k <= 1; zoomIn.disabled = k >= KMAX; draw(); }
const zoomIn = wrap.querySelector('[data-zoom="in"]'), zoomOut = wrap.querySelector('[data-zoom="out"]');
zoomIn.addEventListener('click', () => zoomTo(k * 2));
zoomOut.addEventListener('click', () => zoomTo(k / 2));
wrap.querySelector('[data-zoom="reset"]').addEventListener('click', () => { rot = [40, -18]; zoomTo(1); });
cv.addEventListener('wheel', e => { if (!(e.ctrlKey || e.metaKey)) return; e.preventDefault(); zoomTo(k * Math.exp(-e.deltaY * 0.004)); }, { passive: false });
cv.addEventListener('dblclick', e => {
  const b = cv.getBoundingClientRect(), ll = proj && proj.invert([e.clientX - b.left, e.clientY - b.top]);
  if (ll && d3.geoDistance(ll, [-rot[0], -rot[1]]) < Math.PI / 2) rot = [-ll[0], Math.max(-80, Math.min(80, -ll[1]))];
  zoomTo(k * 2);
});
zoomOut.disabled = true;
cv.addEventListener('pointerleave', () => { if (!drag) tip.hidden = true; });
// The time bar: a window's length, then drag along the days (or use the slider) to place it.
bar.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => {
  win = +b.dataset.w; start = win ? Math.max(0, N - win) : 0; select();
}));
slider.addEventListener('input', () => { start = +slider.value; select(); });
let scrub = false;
const scrubTo = e => {
  if (!win) { win = 30; }
  const b = spark.getBoundingClientRect(), d = Math.floor((e.clientX - b.left) / b.width * N);
  start = Math.max(0, Math.min(N - win, d - Math.floor(win / 2))); select();
};
spark.addEventListener('pointerdown', e => { scrub = true; spark.setPointerCapture(e.pointerId); scrubTo(e); });
spark.addEventListener('pointermove', e => { if (scrub) scrubTo(e); });
spark.addEventListener('pointerup', () => { scrub = false; });
spark.addEventListener('pointercancel', () => { scrub = false; });
const ro = new ResizeObserver(resize); ro.observe(wrap);
fetch('place-map.json').then(r => r.json()).then(m => {
  geo = { land: { type: 'MultiPolygon', coordinates: m.land.map(r => [ring(r)]) },
          lakes: { type: 'MultiPolygon', coordinates: m.lakes.map(r => [ring(r)]) },
          borders: { type: 'MultiLineString', coordinates: m.borders.map(dec) } };
  draw();
}).catch(() => {});
requestAnimationFrame(frame);
}
"""


def place_globe(F: dict) -> str:
    """The app's Jobs and Community globe, turning, with each city a dot sized by its engaged time,
    and a time bar under it to show any 7, 30 or 90 days, or all of them."""
    tl = F.get("place_timeline")
    if not tl or not tl.get("rows"):
        return ""
    data = json.dumps(tl, separators=(",", ":")).replace("</", "<\\/")
    buttons = "".join(f'<button type="button" data-w="{w}" aria-pressed="{str(w == 0).lower()}">{t}</button>'
                      for w, t in ((7, "7 days"), (30, "30 days"), (90, "90 days"), (0, "All time")))
    return (f'<div class="globe" id="globe"><canvas aria-label="A globe of the cities readers are in, each dot sized by its engaged time"></canvas>'
            f'<div class="globe-tip" hidden></div>'
            f'<div class="zoom" role="group" aria-label="Zoom"><button type="button" data-zoom="in" aria-label="Zoom in">+</button>'
            f'<button type="button" data-zoom="out" aria-label="Zoom out">−</button>'
            f'<button type="button" data-zoom="reset" aria-label="Back to the whole globe">⟲</button></div></div>'
            f'<div class="tbar" id="tbar"><div class="tbar-top"><div class="seg" role="group" aria-label="Window">{buttons}</div>'
            f'<span class="tl-label" id="tl-label" aria-live="polite"></span></div>'
            f'<canvas aria-label="Engaged hours a day; drag to move the window"></canvas>'
            f'<input type="range" id="tl-start" min="0" value="0" aria-label="Where the window starts"></div>'
            f'<p class="small muted">Each dot is a city, sized by its engaged time in the window shown (the largest dot is the window\'s busiest city). '
            f'Pick a window, then drag along the days or the slider to move it; drag the globe to turn it, zoom with the buttons, a pinch, Ctrl or ⌘ and the wheel, or a double-click on a place, and hover a dot for its figures. '
            f'The globe is the app\'s own, from Jobs and Community (Natural Earth, public domain); cities are placed by the app\'s gazetteer. '
            f'{F.get("place_points_lost_pct", 0)}% of engaged time is from a city GA4 doesn\'t name or the gazetteer doesn\'t hold, and has no dot.</p>'
            f'<script type="application/json" id="globe-timeline">{data}</script>'
            f'<script src="https://cdnjs.cloudflare.com/ajax/libs/d3/7.9.0/d3.min.js"></script>'
            f'<script>{GLOBE_JS}</script>')
