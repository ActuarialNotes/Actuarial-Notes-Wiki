"""
figures.py — every number the usage report prints, computed from pull.py's dict.

Pure: no network, no clock. `compute(data)` returns a dict whose scalar values
(`scalars`) are also embedded in the published page, so the next run can say
what changed since this one (run.py --previous).
"""
from __future__ import annotations

import collections
import datetime as dt
from urllib.parse import unquote_plus

import place as place_mod

# ── small helpers ──────────────────────────────────────────────────────────────


def i(x) -> int:
    return int(float(x))


def pct(a: float, b: float) -> int:
    return round(100 * a / b) if b else 0


def hours(seconds: float) -> float:
    return round(seconds / 3600, 1)


def day(s: str) -> dt.date:
    return dt.date.fromisoformat(s[:4] + "-" + s[4:6] + "-" + s[6:]) if "-" not in s else dt.date.fromisoformat(s)


def topic_name(path_qs: str) -> str | None:
    """`/?topic=Exam%20MAS-I&mode=quiz` → `MAS-I`; the quiz builder's exam names."""
    if not path_qs.startswith("/?topic="):
        return None
    raw = unquote_plus(path_qs[len("/?topic="):].split("&")[0])
    return {"Probability": "P", "Financial Mathematics": "FM"}.get(raw, raw.removeprefix("Exam ").strip())


def exam_page_name(path: str) -> str:
    """`/wiki/exam/Exam+MAS-I+(CAS)` → `MAS-I`."""
    name = unquote_plus(path.removeprefix("/wiki/exam/"))
    name = name.removeprefix("Exam ")
    for body in (" (CAS)", " (SOA)", " (CIA)"):
        name = name.removesuffix(body)
    return name


# The page kinds a reader reads, by the app's content group and its address.
READ_KINDS = (("Study guides", "/wiki/exam/"), ("Concepts", "/wiki/concept/"),
              ("Questions", "/wiki/question/"), ("Resources", "/wiki/resource/"),
              ("Quiz", "/quiz"))
POPUP_KINDS = {"concept": "concepts", "resource": "resource pages", "pdf": "PDFs", "exam": "study guides", "guide": "guides"}


def page_name(path: str, prefix: str) -> str:
    """`/wiki/concept/Loss+Ratio` → `Loss Ratio`."""
    return unquote_plus(path.removeprefix(prefix)).strip("/")


def reading(g: dict) -> dict:
    """What people read: each kind of page, the concept popup, and the top pages."""
    paths = [(r[0], i(r[1]), i(r[2])) for r in g.get("read_paths") or []]
    groups = {r[0]: i(r[1]) for r in g.get("read_groups") or []}
    kinds = []
    for name, prefix in READ_KINDS:
        rows = [r for r in paths if r[0] == prefix or r[0].startswith(prefix.rstrip("/") + "/") or r[0] == prefix.rstrip("/")]
        secs = sum(r[2] for r in rows)
        people = groups.get(name) or max((r[1] for r in rows), default=0)
        if people or secs:
            kinds.append((name, people, hours(secs), round(secs / people / 60, 1) if people else 0))

    def top(prefix: str, k=10):
        rows = [(page_name(p, prefix), u, round(s / 60)) for p, u, s in paths if p.startswith(prefix) and len(p) > len(prefix)]
        merged = collections.defaultdict(lambda: [0, 0])
        for n, u, m in rows:
            merged[n][0] += u
            merged[n][1] += m
        return sorted(((n, v[0], v[1]) for n, v in merged.items()), key=lambda x: (-x[1], -x[2]))[:k]

    popup = [(POPUP_KINDS.get(r[0], r[0]), i(r[1]), i(r[2])) for r in g.get("popup_views") or [] if r[0] != "(not set)"]
    return {"read_kinds": kinds, "popup_views": sorted(popup, key=lambda x: -x[1]),
            "top_concepts": top("/wiki/concept/"), "top_resources": top("/wiki/resource/"),
            "top_questions": top("/wiki/question/")}


def geography(g: dict, k=15) -> dict:
    """Where people are: countries and cities, ranked by engaged time."""
    def rows(src, name):
        out = [(name(r), i(r[-3]), i(r[-2]), i(r[-1])) for r in src or []]
        return [r for r in out if "(not set)" not in r[0]]
    countries = sorted(rows(g.get("geo_country"), lambda r: r[0]), key=lambda r: (-r[3], -r[1]))
    cities = sorted(rows(g.get("geo_city"), lambda r: f"{r[1]}, {r[0]}"), key=lambda r: (-r[3], -r[1]))
    total = sum(r[3] for r in countries) or 1
    na = sum(r[3] for r in countries if r[0] in ("United States", "Canada"))
    return {"geo_countries": [(c, u, e, hours(t), round(100 * t / total)) for c, u, e, t in countries[:k]],
            "geo_cities": [(c, u, e, hours(t)) for c, u, e, t in cities[:k]],
            "geo_n_countries": sum(1 for r in countries if r[2] > 0),
            "geo_outside_na_pct": round(100 * (total - na) / total) if countries else 0}


# ── the computation ────────────────────────────────────────────────────────────

FUNNEL_GROUPS = [  # (label, GA4 channel groups) for the channel table
    ("Direct", ["Direct"]),
    ("Google & other search", ["Organic Search"]),
    ("LinkedIn & other social", ["Organic Social"]),
    ("AI assistants (ChatGPT)", ["AI Assistant"]),
]


def compute(data: dict) -> dict:
    g, db = data["ga"], data["db"]
    F: dict = {"start": data["start"], "end": data["end"]}
    S: dict = {}  # scalars, diffed between runs

    ev = {r[0]: (i(r[1]), i(r[2])) for r in g["events"]}
    users = lambda name: ev.get(name, (0, 0))[0]  # noqa: E731
    t = g["totals"][0] if g["totals"] else ["0"] * 6
    S["visitors"], S["sessions"], S["engaged_sessions"] = i(t[0]), i(t[2]), i(t[3])
    total_eng_s = i(t[4])
    for k in ["user_engagement", "first_visit", "first_quiz", "question_answered", "first_correct",
              "quiz_completed", "day2_return", "sign_up", "exception", "search", "concept_collected",
              "streak_extended", "quest_completed", "flashcard_reviewed", "craft_combined",
              "battle_started", "project_started", "store_outbound_clicked", "tutor_offer"]:
        S[k] = users(k)
    S["engaged"] = S.pop("user_engagement")
    S["answer_events"] = ev.get("question_answered", (0, 0))[1]
    S["craft_combinations"] = ev.get("craft_combined", (0, 0))[1]
    S["quiz_drop_pct"] = 100 - pct(S["question_answered"], S["first_quiz"])
    S["ga_users_all"] = sum(i(r[1]) for r in g["hosts"])
    S["e2e_users"] = sum(i(r[1]) for r in g["hosts"] if r[0] == g["e2e_host"])
    S["engaged_share_of_ga_pct"] = round(100 * S["engaged"] / S["ga_users_all"], 1) if S["ga_users_all"] else 0
    S["next_visit_pct"] = pct(S["day2_return"], S["first_visit"])

    # daily / weekly
    F["daily"] = [(day(r[0]).isoformat(), i(r[1])) for r in g["daily"]]
    eng_daily = {day(r[0]).isoformat(): i(r[1]) for r in g["daily_engaged"]}
    F["daily_engaged"] = eng_daily
    weeks = [(r[0], i(r[1])) for r in g["weekly_engaged"]]
    F["weekly_engaged"] = weeks
    if weeks:
        S["engaged_this_week"] = weeks[-1][1]
        S["engaged_last_week"] = weeks[-2][1] if len(weeks) > 1 else 0
        S["engaged_peak_week"] = max(w[1] for w in weeks)
        F["peak_week"] = max(weeks, key=lambda w: w[1])[0]

    F["weekly_activity"] = weekly_activity(g, db, data["start"], data["end"])
    S["pages_read"] = sum(w["pages"] for w in F["weekly_activity"])
    S["quiz_completed_events"] = ev.get("quiz_completed", (0, 0))[1]

    # funnel by device and channel
    def by(rows):
        d = collections.defaultdict(dict)
        for a, e, n in rows:
            d[a][e] = i(n)
        return d
    dev, ch = by(g["ev_device"]), by(g["ev_channel"])
    F["device_funnel"] = {k: (v.get("first_quiz", 0), v.get("question_answered", 0)) for k, v in dev.items()}
    dev_users = {r[0]: (i(r[1]), i(r[2])) for r in g["device"]}
    mob = dev_users.get("mobile", (0, 0))
    S["mobile_share_pct"] = pct(mob[0], sum(v[0] for v in dev_users.values()))
    S["mobile_time_pct"] = pct(mob[1], total_eng_s)
    for name in ("mobile", "desktop"):
        q, a = F["device_funnel"].get(name, (0, 0))
        S[f"{name}_quiz_drop_pct"] = 100 - pct(a, q)

    time_by_group = collections.Counter()
    source_users = collections.Counter()
    for grp, src, u, _sessions, _engaged, secs in g["channel"]:
        time_by_group[grp] += i(secs)
        source_users[src] += i(u)
    rows, used = [], set()
    for label, groups in FUNNEL_GROUPS:
        agg = collections.Counter()
        for grp in groups:
            used.add(grp)
            agg.update(ch.get(grp, {}))
        rows.append((label, agg, sum(time_by_group[x] for x in groups)))
    other = collections.Counter()
    for grp, v in ch.items():
        if grp not in used:
            other.update(v)
    rows.append(("Everything else", other, sum(v for k, v in time_by_group.items() if k not in used)))
    F["channels"] = [
        {"label": lab, "new": c.get("first_visit", 0), "engaged": c.get("user_engagement", 0),
         "quiz": c.get("first_quiz", 0), "answered": c.get("question_answered", 0),
         "returned": c.get("day2_return", 0), "hours": hours(secs)}
        for lab, c, secs in rows
    ]
    S["linkedin_visitors"] = source_users["linkedin.com"] + source_users["lnkd.in"]
    S["chatgpt_visitors"] = source_users["chatgpt.com"]
    S["chatgpt_engaged"] = ch.get("AI Assistant", {}).get("user_engagement", 0)
    srch = ch.get("Organic Search", {})
    S["search_new"], S["search_engaged"] = srch.get("first_visit", 0), srch.get("user_engagement", 0)
    S["search_quiz"] = srch.get("first_quiz", 0)
    li = [(day(r[0]).isoformat(), i(r[1])) for r in g["linkedin_daily"]]
    F["linkedin_top_days"] = sorted(li, key=lambda x: -x[1])[:3]

    # who and where
    nr = {r[0]: (i(r[1]), i(r[2])) for r in g["newret"]}
    ret = nr.get("returning", (0, 0))
    S["returning_share_pct"] = pct(ret[0], S["visitors"])
    S["returning_time_pct"] = pct(ret[1], total_eng_s)
    F["countries"] = [(r[0], i(r[1]), i(r[2])) for r in g["country"][:6]]
    top5 = sum(i(r[2]) for r in g["top_devices"][:5])
    S["top5_device_time_pct"] = pct(top5, total_eng_s)
    S["engaged_hours"] = hours(total_eng_s)

    # what people study
    topics = collections.Counter()
    for path, u in g["topics"]:
        name = topic_name(path)
        if name:
            topics[name] += i(u)
    F["topics"] = topics.most_common(12)
    exams = collections.defaultdict(lambda: [0, 0])
    for path, u, secs in g["exam_pages"]:
        e = exams[exam_page_name(path)]
        e[0] += i(u)
        e[1] += i(secs)
    F["exam_pages"] = sorted(((k, v[0], hours(v[1])) for k, v in exams.items()), key=lambda x: -x[1])[:12]
    F.update(reading(g))
    F.update(geography(g))
    F.update(place_mod.place(g))
    fq = [(r[0], i(r[1])) for r in g["first_quiz_pages"]]
    S["first_quiz_from_builder"] = sum(n for p, n in fq if p == "/")
    S["first_quiz_from_question_pages"] = sum(n for p, n in fq if p.startswith("/wiki/question/"))
    ql = g["question_landings"]
    S["question_landing_sessions"] = sum(i(r[1]) for r in ql)
    S["question_landing_engaged"] = sum(i(r[2]) for r in ql)
    S["question_landing_google"] = sum(i(r[1]) for r in ql if r[0] == "google")

    # errors
    F["exception_pages"] = [(r[0], i(r[1]), i(r[2])) for r in g["exceptions_page"][:5]]
    exb = {(r[0], r[1]): i(r[2]) for r in g["exceptions_browser"]}
    allb = {(r[0], r[1]): i(r[2]) for r in g["browser_users"]}
    F["exception_browsers"] = sorted(((f"{b} on {o}", n, allb.get((b, o), 0)) for (b, o), n in exb.items()),
                                     key=lambda x: -x[1])[:6]
    S["exception_pct"] = pct(S["exception"], S["engaged"])

    # cohort: first-visit day × days later
    size, back = {}, collections.defaultdict(dict)
    for c, n, a in g["cohort"]:
        if n == "0000":
            size[c] = i(a)
        elif i(a):
            back[c][i(n)] = i(a)
    F["cohort_size"], F["cohort_back"] = size, {k: dict(v) for k, v in back.items()}
    D = collections.Counter()
    for c in back.values():
        D.update(c)
    S["cohort_new"] = sum(size.values())
    for k in (1, 2, 3, 4):
        S[f"cohort_d{k}"] = D[k]
    S["cohort_d8plus"] = sum(v for k, v in D.items() if k >= 8)
    S["next_day_pct"] = round(100 * D[1] / S["cohort_new"], 1) if S["cohort_new"] else 0

    # machines and the team
    internal = g["internal"][0] if g["internal"] else ["0", "0"]
    S["internal_ids"] = i(internal[0])
    prod_eng = i(g["prod_engagement"][0][0]) if g["prod_engagement"] else 0
    S["internal_time_pct"] = pct(i(internal[1]), prod_eng)
    S["crawler_singapore"] = i(g["crawler_singapore"][0][0]) if g["crawler_singapore"] else 0
    S["crawler_linux"] = i(g["crawler_linux"][0][0]) if g["crawler_linux"] else 0
    F["chatgpt_days"] = sorted({day(r[0]).isoformat() for r in g["chatgpt"]})

    F.update(accounts(db, data["start"], data["end"], S))
    F["rolling"] = rolling(g, db, data["end"])
    for key, (now, _before) in F["rolling"]["figures"].items():
        S[f"last7_{key}"] = now
    F["watchlist"] = watchlist(F["account_rows"], F["paying"], db, data["end"])
    F["by_sitting"] = by_sitting(F["account_rows"], data["start"], data["end"])
    F["archetype_points"] = archetype_points(F["account_rows"], F["paying"], data["end"])
    F["weekly_funnel"] = weekly_funnel(g)
    F["revenue"] = revenue(db, data["end"])
    S["mrr"] = F["revenue"]["mrr"]
    F["state"] = state(F)
    F["scalars"] = S
    return F


# ── accounts (Supabase) ────────────────────────────────────────────────────────


def iso_week(d: dt.date) -> str:
    y, w, _ = d.isocalendar()
    return f"{y}{w:02d}"


def weekly_activity(g: dict, db: dict, start: str, end: str) -> list[dict]:
    """One row per Monday-to-Sunday week in the window: what people did.

    pages, answered and quizzes are GA4 event counts in the human segment (pages =
    page_view + content_view); saved is answers saved to reader accounts in Supabase,
    which includes readers GA4 never sees (Trap 3). The first and last weeks can be
    partial: the window cuts them.
    """
    ev: dict = collections.defaultdict(dict)
    for wk, name, count in g.get("weekly_events", []):
        ev[wk][name] = i(count)
    saved: dict = collections.Counter()
    for r in db.get("activity", []):
        if r["k"] == "ans" and start <= r["d"] <= end:
            saved[iso_week(day(r["d"]))] += int(r["n"])
    s, e = day(start), day(end)
    monday = s - dt.timedelta(days=s.weekday())
    out = []
    while monday <= e:
        wk = iso_week(monday)
        x = ev.get(wk, {})
        out.append({"week": wk, "monday": monday.isoformat(),
                    "pages": x.get("page_view", 0) + x.get("content_view", 0),
                    "answered": x.get("question_answered", 0), "saved": saved.get(wk, 0),
                    "quizzes": x.get("quiz_completed", 0)})
        monday += dt.timedelta(days=7)
    return out


def accounts(db: dict, start: str, end: str, S: dict) -> dict:
    meta = {a["uid"]: a for a in db["accounts"]}
    by = collections.defaultdict(lambda: collections.defaultdict(dict))
    for r in db["activity"]:
        by[r["uid"]][r["d"]][r["k"]] = r
    visit = lambda kinds: any(k != "sub" for k in kinds)  # noqa: E731  (a Stripe renewal isn't a visit)
    rows = []
    for uid, days in by.items():
        if uid not in meta:
            continue
        active = sorted(d for d, k in days.items() if d >= start and visit(k))
        if not active:
            continue  # nothing in the window: an old, idle account
        created = meta[uid]["created"]
        returns = [d for d in active if d > created]
        answers = sum(int(k["ans"]["n"]) for d, k in days.items() if "ans" in k and d >= start)
        correct = sum(int(k["ans"]["s"] or 0) for d, k in days.items() if "ans" in k and d >= start)
        exams = [x for k in days.values() if "exam" in k for x in (k["exam"]["xs"] or "").split("; ")]
        deck = sum(int(k["deck"]["n"]) for k in days.values() if "deck" in k)
        rows.append({
            "uid": uid, "masked": meta[uid]["masked"], "created": created,
            "confirmed": meta[uid]["confirmed"], "days": {d: days[d] for d in sorted(days) if d >= start},
            "returns": returns, "practised_returns": [d for d in returns if "ans" in days[d]],
            "answers": answers, "correct": correct, "exam_date": any(":" in x for x in exams),
            "deck": deck, "key": any("key" in k for k in days.values()),
            "beta": any("beta" in k for k in days.values()),
        })
    rows.sort(key=lambda r: (-r["answers"], -len(r["returns"]), r["created"]))
    created_in = [r for r in rows if r["created"] >= start]
    subs = db["subscriptions"]
    paying = [s for s in subs if s["tier"] == "premium" and s["status"] == "active" and s["stripe"]]
    A = {
        "accounts_shown": len(rows),
        "accounts_created": len(created_in),
        "accounts_practised": sum(1 for r in created_in if r["answers"]),
        "accounts_exam_date": sum(1 for r in created_in if r["exam_date"]),
        "accounts_big_deck_no_answers": sum(1 for r in created_in if r["deck"] >= 60 and not r["answers"]),
        "accounts_unconfirmed": sum(1 for r in created_in if not r["confirmed"]),
        "accounts_returned": sum(1 for r in rows if r["returns"]),
        "accounts_practised_on_return": sum(1 for r in rows if r["practised_returns"]),
        "accounts_never_back": sum(1 for r in rows if not r["returns"] and r["created"] < end),
        "accounts_pro_key": sum(1 for r in rows if r["key"]),
        "accounts_beta": sum(1 for r in rows if r["beta"]),
        "paying_subscribers": len(paying),
        "paying_without_answers": sum(1 for s in paying if not next((r["answers"] for r in rows if r["uid"] == s["uid"]), 0)),
        "db_answers": sum(r["answers"] for r in rows),
        "accounts_practised_2plus_days": sum(1 for r in rows if sum(1 for k in r["days"].values() if "ans" in k) >= 2),
        "practice_exams": sum((k["quiz"]["xs"] or "").count("mock-exam|") for r in rows for k in r["days"].values() if "quiz" in k),
        "pro_keys_total": int(db["pro_keys"]["total"]),
        "pro_keys_readers": int(db["pro_keys"]["by_readers"]),
        "content_reports": int(db["content_reports"]),
        "email_optins": sum(1 for e in db["email_optins"] if e["daily_plan_email"]),
        "email_optins_never_sent": sum(1 for e in db["email_optins"] if e["daily_plan_email"] and not e["last_sent"]),
        "team_accounts": int(db["team_accounts"]),
        "all_accounts": int(db["all_accounts"]),
    }
    S.update(A)
    lo14 = (day(end) - dt.timedelta(days=13)).isoformat()
    per_day = collections.defaultdict(lambda: [0, 0])
    for r in db["activity"]:
        if r["uid"] in meta and lo14 <= r["d"] <= end:
            if r["k"] == "quiz":
                per_day[r["d"]][0] += int(r["s"] or 0)
            elif r["k"] == "ans":
                per_day[r["d"]][1] += int(r["n"])
    gaps = {d: q - a for d, (q, a) in per_day.items() if q > a}
    S["answers_unsaved_last14"] = sum(gaps.values())
    A_gap_days = sorted(gaps)
    S["guest_answer_share_min_pct"] = max(0, 100 - pct(A["db_answers"], S["answer_events"])) if S.get("answer_events") else 0
    return {"account_rows": rows, "paying": paying, "unsaved_days": A_gap_days}


# ── week on week and the watchlist ─────────────────────────────────────────────

ROLLING_LABELS = [  # (key, what the header says under the number)
    ("engaged", "people engaged"),
    ("answered", "people answered a question"),
    ("returned", "came back on a later day"),
    ("accounts_practised", "accounts practised"),
    ("new_accounts", "new accounts"),
]


def rolling(g: dict, db: dict, end: str) -> dict:
    """The last seven full days against the seven before, as {key: (now, before)}.

    GA4 counts people (browser IDs) per window; the database counts accounts. Today
    is left out of both, so a morning run and an evening run compare the same days.
    """
    e = day(end)
    this = (e - dt.timedelta(days=7), e - dt.timedelta(days=1))
    prev = (e - dt.timedelta(days=14), e - dt.timedelta(days=8))
    ga = {k: {r[0]: i(r[1]) for r in rows} for k, rows in g.get("rolling", {}).items()}

    def db_counts(lo: dt.date, hi: dt.date) -> tuple[int, int]:
        lo_s, hi_s = lo.isoformat(), hi.isoformat()
        team_free = {a["uid"] for a in db["accounts"]}
        practised = {r["uid"] for r in db["activity"]
                     if r["k"] in ("ans", "quiz") and lo_s <= r["d"] <= hi_s and r["uid"] in team_free}
        new = sum(1 for a in db["accounts"] if lo_s <= a["created"] <= hi_s)
        return len(practised), new

    (p_now, n_now), (p_prev, n_prev) = db_counts(*this), db_counts(*prev)
    t, b = ga.get("this", {}), ga.get("prev", {})
    figures = {
        "engaged": (t.get("user_engagement", 0), b.get("user_engagement", 0)),
        "answered": (t.get("question_answered", 0), b.get("question_answered", 0)),
        "returned": (t.get("day2_return", 0), b.get("day2_return", 0)),
        "accounts_practised": (p_now, p_prev),
        "new_accounts": (n_now, n_prev),
    }
    return {"figures": figures, "this": [d.isoformat() for d in this], "prev": [d.isoformat() for d in prev]}


def _days(r: dict, lo: str, hi: str) -> dict:
    return {d: k for d, k in r["days"].items() if lo <= d <= hi}


def _exam_dates(r: dict) -> list[tuple[str, str]]:
    """The exams with dates on the account's latest saved exam list, as (exam, date)."""
    saved = [k["exam"]["xs"] for _d, k in sorted(r["days"].items()) if "exam" in k and k["exam"]["xs"]]
    if not saved:
        return []
    out = []
    for x in saved[-1].split("; "):
        if ":" in x:
            name, date = x.split(":", 1)
            name = name.removeprefix("CAS-")
            out.append(("DISC-" + name if name in ("IA", "RM", "DA") else name, date))
    return out


SOA_EXAMS = {"P", "FM", "FAM", "SRM", "ALTAM", "ASTAM", "PA", "ATPA"}
ARCHETYPES = ("CAS closer", "SOA crammer", "Early planner", "Browser")


def archetype(exams: list[tuple[str, str]], created: str, practised_days: int, end: str, horizon: int = 60) -> str:
    """Which of the archetypes in docs/usage-report.md an account is.

    The exam it is measured against is the nearest one to come, else the latest
    one past. No dated exam: a Browser. Signed up more than `horizon` days before
    that exam and practised on one day at most: an Early planner. Otherwise its
    exam's body decides: an SOA exam makes an SOA crammer, anything else (the
    CAS exams and the DISCs) a CAS closer.
    """
    if not exams:
        return "Browser"
    ahead = sorted((d, x) for x, d in exams if d >= end)
    date, exam = ahead[0] if ahead else max((d, x) for x, d in exams)
    if created and (day(date) - day(created[:10])).days > horizon and practised_days <= 1:
        return "Early planner"
    return "SOA crammer" if exam in SOA_EXAMS or exam.startswith("FSA") else "CAS closer"


def archetype_points(rows: list[dict], paying: list[dict], end: str) -> list[dict]:
    """Every account as a point for the archetype chart: days from sign-up to its
    exam (None with no dated exam), questions answered, days practised, archetype."""
    paying_ids = {s["uid"] for s in paying}
    out = []
    for r in rows:
        exams = _exam_dates(r)
        practised = sum(1 for k in r["days"].values() if "quiz" in k or "ans" in k)
        lead = None
        if exams:
            ahead = sorted((d, x) for x, d in exams if d >= end)
            date = ahead[0][0] if ahead else max(d for _x, d in exams)
            lead = (day(date) - day(r["created"][:10])).days
        out.append({"uid": r["uid"], "masked": r["masked"], "lead": lead, "practised_days": practised,
                    "answers": sum(int(k["quiz"]["s"] or 0) for k in r["days"].values() if "quiz" in k),
                    "paying": r["uid"] in paying_ids,
                    "archetype": archetype(exams, r["created"], practised, end)})
    return out


def watchlist(rows: list[dict], paying: list[dict], db: dict, end: str, horizon: int = 60) -> list[dict]:
    """The accounts worth a look today: active in the last seven days (today
    included), paying or on a Pro key, or with an exam in the next `horizon` days.

    Each row carries what the daily notes used to work out by hand: answers and
    accuracy this week, the last day it answered, the nearest exam and its
    countdown, and how many days it has ever practised on.
    """
    e = day(end)
    lo = (e - dt.timedelta(days=6)).isoformat()
    paying_ids = {s["uid"]: s for s in paying}
    pro_ids = {s["uid"] for s in db["subscriptions"] if s["tier"] == "premium" and s["status"] == "active"}
    out = []
    for r in rows:
        week = _days(r, lo, end)
        visits = [d for d, k in week.items() if any(x != "sub" for x in k)]
        # Questions in finished quizzes (quiz_sessions), not question_responses: the
        # latter stopped saving from Nov 30 to Dec 7 2026 while quizzes kept saving.
        answered = sum(int(k["quiz"]["s"] or 0) for k in week.values() if "quiz" in k)
        right = sum(int(k["qc"]["s"] or 0) for k in week.values() if "qc" in k)
        practised_days = sorted(d for d, k in r["days"].items() if "quiz" in k or "ans" in k)
        all_exams = _exam_dates(r)
        lo30 = (e - dt.timedelta(days=30)).isoformat()
        sat = max(((x, d) for x, d in all_exams if lo30 <= d < end), key=lambda t: t[1], default=None)
        exams = [(x, d) for x, d in all_exams if d >= end]
        exams.sort(key=lambda t: t[1])
        nearest = exams[0] if exams else None
        countdown = (day(nearest[1]) - e).days if nearest else None
        exam_soon = countdown is not None and countdown <= horizon
        is_paying, is_pro = r["uid"] in paying_ids, r["uid"] in pro_ids
        if not (visits or is_paying or is_pro or exam_soon or sat):
            continue
        practice_exams = sum(x.count("mock-exam|") for k in r["days"].values() if "quiz" in k
                             for x in [k["quiz"]["xs"] or ""])
        tags = []
        if is_paying:
            tags.append("Paying")
        elif is_pro:
            tags.append("Pro key" if r["key"] else "Pro")
        if r["created"] >= lo:
            tags.append("New")
        out.append({
            "uid": r["uid"], "masked": r["masked"], "tags": tags, "created": r["created"],
            "archetype": archetype(all_exams, r["created"], len(practised_days), end, horizon),
            "week_days": len(visits), "week_answers": answered, "week_right": right,
            "answers": sum(int(k["quiz"]["s"] or 0) for k in r["days"].values() if "quiz" in k),
            "correct": sum(int(k["qc"]["s"] or 0) for k in r["days"].values() if "qc" in k),
            "last_answered": practised_days[-1] if practised_days else None,
            "last_seen": max([d for d, k in r["days"].items() if any(x != "sub" for x in k)] or [r["created"]]),
            "practised_days": len(practised_days), "practice_exams": practice_exams,
            "exam": nearest[0] if nearest else None, "exam_date": nearest[1] if nearest else None,
            "countdown": countdown,
            "renews": paying_ids[r["uid"]].get("period_end") if is_paying else None,
            "sat": sat,
            "after_sat": (sorted(d for d, k in r["days"].items() if d > sat[1] and any(x != "sub" for x in k))
                          if sat else []),
        })
    seen = {w["uid"] for w in out}
    meta = {a["uid"]: a for a in db["accounts"]}
    for uid, sub in paying_ids.items():  # a paying subscriber with nothing in the window still belongs here
        if uid in seen:
            continue
        last = max([x["d"] for x in db["activity"] if x["uid"] == uid and x["k"] != "sub"] or [""]) or None
        out.append({
            "uid": uid, "masked": meta.get(uid, {}).get("masked", uid), "tags": ["Paying"],
            "created": meta.get(uid, {}).get("created", ""), "week_days": 0, "week_answers": 0, "week_right": 0,
            "answers": 0, "correct": 0, "last_answered": None, "last_seen": last, "practised_days": 0,
            "practice_exams": 0, "exam": None, "exam_date": None, "countdown": None, "renews": sub.get("period_end"),
            "sat": None, "after_sat": [], "archetype": None,
        })
    # This week's practice first, then the rest of the week's visitors, then the quiet ones.
    out.sort(key=lambda w: (-w["week_answers"], -w["week_days"], w["countdown"] if w["countdown"] is not None else 999))
    return out


# ── accounts by how far off their exam was ────────────────────────────────────

SITTING_BUCKETS = [  # (label, lowest days, highest days); None = no date set
    ("Within 2 weeks", 0, 14),
    ("2 weeks to 2 months", 15, 60),
    ("More than 2 months", 61, 10**6),
    ("No exam date", None, None),
]


def _practised(k: dict) -> bool:
    return "quiz" in k or "ans" in k


def by_sitting(rows: list[dict], start: str, end: str) -> list[dict]:
    """Accounts created in the window, grouped by how many days their nearest
    exam was from the day they signed up: how many practised that day, came
    back on a later day, and practised on a later day. An account created
    today has had no later day yet, so it counts only towards the first day.
    The exam date is the nearest one on any exam list the account saved.
    """
    out = {lab: {"label": lab, "accounts": 0, "first_day": 0, "eligible": 0, "returned": 0, "practised_later": 0}
           for lab, *_ in SITTING_BUCKETS}
    for r in rows:
        created = r["created"]
        if not (start <= created <= end):
            continue
        dates = sorted(x.split(":", 1)[1] for k in r["days"].values() if "exam" in k
                       for x in (k["exam"]["xs"] or "").split("; ") if ":" in x)
        ahead = [d for d in dates if d >= created]
        gap = (day(ahead[0]) - day(created)).days if ahead else None
        lab = next(lab for lab, lo, hi in SITTING_BUCKETS
                   if (gap is None and lo is None) or (gap is not None and lo is not None and lo <= gap <= hi))
        b = out[lab]
        b["accounts"] += 1
        b["first_day"] += _practised(r["days"].get(created, {}))
        if created < end:
            later = {d: k for d, k in r["days"].items() if d > created and any(x != "sub" for x in k)}
            b["eligible"] += 1
            b["returned"] += bool(later)
            b["practised_later"] += any(_practised(k) for k in later.values())
    return [out[lab] for lab, *_ in SITTING_BUCKETS]


# ── checks ─────────────────────────────────────────────────────────────────────

def checks(S: dict, prev: dict | None) -> list[dict]:
    """The data-quality checks, each {name, ok, text}. Those comparing with the
    previous run are left out when there is none."""
    out = []
    if prev:
        dv = S.get("visitors", 0) - prev.get("visitors", 0)
        de = S.get("engaged", 0) - prev.get("engaged", 0)
        ok = 0 <= de <= dv <= 2 * de + 25
        out.append({"name": "Visitors and engaged people moved together", "ok": ok,
                    "text": f"+{dv} visitors, +{de} engaged" + ("" if ok else ": visitors rose far faster than engaged "
                                                                       "people, which is what a new bot looks like")})
        dx = S.get("exception", 0) - prev.get("exception", 0)
        out.append({"name": "JavaScript errors", "ok": dx <= 5,
                    "text": (f"{dx} more {'person' if dx == 1 else 'people'} hit one" if dx > 0 else "none new")
                            + f" ({S.get('exception', 0)} people in all)"})
        dc = S.get("crawler_singapore", 0) - prev.get("crawler_singapore", 0)
        out.append({"name": "Singapore crawler filtered", "ok": True,
                    "text": f"+{dc} since the last run" + (", so it is still running" if dc else "")})
        dt_ = S.get("internal_ids", 0) - prev.get("internal_ids", 0)
        out.append({"name": "Team devices tagged", "ok": True,
                    "text": f"{S.get('internal_ids', 0)}" + (f" (+{dt_})" if dt_ else "")})
    u = S.get("answers_unsaved_last14", 0)
    out.append({"name": "Answers saved", "ok": u == 0,
                "text": "every question in a finished quiz was saved" if u == 0
                else f"{u} questions in finished quizzes weren't saved as answers in the last 14 days"})
    return out


# ── new visitors' funnel, week by week ─────────────────────────────────────────

def weekly_funnel(g: dict) -> list[dict]:
    """Per ISO week: people who first visited, opened a first quiz, answered, and
    came back on a later day. GA4 counts each person once per week per event, and a
    return is counted in the week it happens, so the rates are approximate."""
    wk: dict = collections.defaultdict(dict)
    for w, name, users in g.get("weekly_funnel", []):
        wk[w][name] = i(users)
    out = []
    for w in sorted(wk):
        x = wk[w]
        y, n_ = int(w[:4]), int(w[4:])
        monday = dt.date.fromisocalendar(y, n_, 1).isoformat()
        out.append({"week": w, "monday": monday, "new": x.get("first_visit", 0), "quiz": x.get("first_quiz", 0),
                    "answered": x.get("question_answered", 0), "returned": x.get("day2_return", 0)})
    return out


# ── revenue ────────────────────────────────────────────────────────────────────

PLAN_PRICE = 10  # USD a month: the one Pro plan, as the Upgrade page prices it (Stripe's amount isn't in the database)


def revenue(db: dict, end: str) -> dict:
    subs = [s for s in db["subscriptions"] if s["stripe"]]
    paying = [s for s in subs if s["tier"] == "premium" and s["status"] == "active"]
    lapsed = [s for s in subs if not (s["tier"] == "premium" and s["status"] == "active")]
    e = day(end)
    soon = sorted((s for s in paying if s.get("period_end") and day(s["period_end"]) <= e + dt.timedelta(days=30)),
                  key=lambda s: s["period_end"])
    return {"paying": len(paying), "mrr": PLAN_PRICE * sum(1 for s in paying if not s.get("cancelling")),
            "cancelling": [s["uid"] for s in paying if s.get("cancelling")],
            "renewals": [(s["uid"], s["period_end"]) for s in soon], "lapsed": [s["uid"] for s in lapsed],
            "price": PLAN_PRICE}


# ── state carried to the next run, and the facts worked out from it ───────────

def state(F: dict) -> dict:
    """What the next run needs to say what changed: each account's finished-quiz
    questions and right answers, the paying subscribers, the watchlist's exam dates."""
    acc = {}
    for r in F["account_rows"]:
        q = sum(int(k["quiz"]["s"] or 0) for k in r["days"].values() if "quiz" in k)
        c = sum(int(k["qc"]["s"] or 0) for k in r["days"].values() if "qc" in k)
        acc[r["uid"]] = [q, c]
    return {"end": F["end"], "accounts": acc, "paying": sorted(s["uid"] for s in F["paying"])}


def _d(iso: str) -> str:
    x = day(iso)
    return f"{x:%b} {x.day}"


def auto_facts(F: dict, prev_blob: dict | None) -> list[str]:
    """The factual half of the notes, as plain sentences (HTML-escaped by the caller
    except for <b>): what changed since the previous run's state, or, with none,
    since yesterday began."""
    S, end = F["scalars"], F["end"]
    names = {r["uid"]: r["masked"] for r in F["account_rows"]}
    meta_created = {r["uid"]: r["created"] for r in F["account_rows"]}
    prev_state = (prev_blob or {}).get("state")
    out = []
    if prev_state:
        since = f"since the last run ({prev_blob.get('generated', prev_state.get('end', ''))})"
        before = prev_state["accounts"]
        new = [u for u in names if u not in before and meta_created.get(u, "") >= prev_state["end"]]
    else:
        since = "since yesterday began"
        y = (day(end) - dt.timedelta(days=1)).isoformat()
        before = {}
        for r in F["account_rows"]:
            q = sum(int(k["quiz"]["s"] or 0) for d, k in r["days"].items() if "quiz" in k and d < y)
            c = sum(int(k["qc"]["s"] or 0) for d, k in r["days"].items() if "qc" in k and d < y)
            before[r["uid"]] = [q, c]
        new = [u for u, c in meta_created.items() if c >= y]
    now = F["state"]["accounts"]

    if new:
        bits = []
        for u in new:
            q = now.get(u, [0, 0])[0]
            w = next((x for x in F["watchlist"] if x["uid"] == u), None)
            exam = f", exam {w['exam']} in {w['countdown']} day{'s' if w['countdown'] != 1 else ''}" if w and w.get("exam") else ""
            bits.append(f"{names[u]} ({'answered ' + str(q) if q else 'no answers yet'}{exam})")
        out.append(f"<b>{len(new)} new account{'s' if len(new) != 1 else ''}</b> {since}: " + "; ".join(bits) + ".")
    else:
        out.append(f"<b>No new accounts</b> {since}.")

    moved = []
    for u, (q, c) in now.items():
        q0, c0 = before.get(u, [0, 0])
        if q > q0 and u not in new:
            dq, dc = q - q0, c - c0
            moved.append((dq, f"{names.get(u, u)} {dq} ({round(100 * dc / dq)}% right)"))
    if moved:
        moved.sort(key=lambda m: -m[0])
        out.append(f"<b>Practised</b> {since}, questions in finished quizzes: " + "; ".join(m[1] for m in moved) + ".")
    else:
        out.append(f"<b>No account practised</b> {since}.")

    if prev_state:
        was, is_ = set(prev_state.get("paying", [])), {s["uid"] for s in F["paying"]}
        for u in sorted(is_ - was):
            out.append(f"<b>New paying subscriber:</b> {names.get(u, u)}.")
        for u in sorted(was - is_):
            out.append(f"<b>Subscription ended:</b> {names.get(u, u)}.")
    for u in F["revenue"]["cancelling"]:
        out.append(f"<b>Set to cancel:</b> {names.get(u, u)} won't renew.")

    for w in F["watchlist"]:
        if w.get("sat") and w["sat"][1] >= (day(end) - dt.timedelta(days=3)).isoformat():
            out.append(f"<b>{w['masked']} sat {w['sat'][0]}</b> on {_d(w['sat'][1])}.")
        if w.get("countdown") is not None and w["countdown"] <= 14 and w["last_answered"] \
                and (day(end) - day(w["last_answered"])).days >= 3:
            out.append(f"<b>{w['masked']} has gone quiet:</b> last practised {_d(w['last_answered'])}, "
                       f"{w['exam']} " + ("today." if w["countdown"] == 0 else "tomorrow." if w["countdown"] == 1
                                          else f"in {w['countdown']} days."))

    figs = F.get("rolling", {}).get("figures", {})
    if figs:
        e_now, e_before = figs.get("engaged", (0, 0))
        out.append(f"<b>{e_now} engaged people</b> in the last seven full days, against {e_before} the seven before.")
    return out
