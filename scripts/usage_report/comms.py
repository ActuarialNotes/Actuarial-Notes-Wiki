#!/usr/bin/env python3
"""
comms.py — the communications report: the email the app sends, and what readers send back.

  python3 scripts/usage_report/comms.py --mail mail.json
  python3 scripts/usage_report/comms.py --from-data usage-reports/<day>/comms.json   # re-render offline
  python3 scripts/usage_report/comms.py --mail mail.json --previous last.html        # what changed

Writes usage-reports/<end>/comms.json and comms.html (git-ignored). It shares the
usage report's private config and credentials, and only reads.

The database records some sends and not others, so `--mail` is the count for the
rest: Gmail message IDs per kind, read off the sending and receiving mailbox
(docs/communications-report.md, "Counting the email"). A Gmail ID holds the time
the message was made, so the IDs are the dates.
"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import html
import json
import re
import sys
from collections import Counter
from pathlib import Path
from zoneinfo import ZoneInfo

sys.path.insert(0, str(Path(__file__).resolve().parent))

import config  # noqa: E402

REPO = Path(__file__).resolve().parents[2]

# Every email the app can send. `record` is where a send is counted from.
KINDS = [
    ("signup", "Confirm your email address", "Someone creates an account", "mail"),
    ("password", "Reset your password", "Sent by hand from Supabase; the app has no Forgot password yet", "mail"),
    ("daily", "Daily study plan", "Each day, for Pro accounts that turned it on", "mail"),
    ("countdown", "Exam countdown", "An exam is 7 to 60 days away and the reader hasn't practiced since signing up", "db"),
    ("pro", "Pro extended", "You extend an account's Pro", "db"),
    ("reply", "Reply to a report", "You reply to a reader's content report", "db"),
]


# ── pull ──────────────────────────────────────────────────────────────────────


def pull(cfg, start: str, end: str) -> dict:
    import api
    tz = cfg.timezone
    # Hashed, so the team's addresses are never part of a query.
    team = ",".join("'" + hashlib.md5(e.strip().lower().encode()).hexdigest() + "'" for e in cfg.team_emails) or "''"
    is_team = f"coalesce(md5(lower(u.email)) in ({team}), false)"

    def sql(q):
        return api.sql(cfg.supabase_project, q)

    def window(col):
        return f"({col} at time zone '{tz}')::date between '{start}' and '{end}'"

    def sends(table, col):
        return sql(f"select {col}::text at, {is_team} team from {table} t join auth.users u on u.id=t.user_id where {window(col)}")

    feedback = sql(f"""
      select 'message' source, f.kind, f.body, f.page, f.created_at::text at, f.handled answered,
             f.user_id is not null signed_in, {is_team} team, f.reply_to is not null can_reply
      from app_feedback f left join auth.users u on u.id=f.user_id where {window('f.created_at')}
      union all
      select 'content report', coalesce(r.severity,'other'), r.body, r.content_path, r.created_at::text,
             r.replied_at is not null, r.user_id is not null, {is_team}, r.user_id is not null
      from content_reports r left join auth.users u on u.id=r.user_id where {window('r.created_at')}
      order by at""")
    for f in feedback:
        f["team_by_visit"] = bool(not f["signed_in"] and f["page"] and _team_visit(api, cfg, f))
    dry = sql("""select content from net._http_response
                 where status_code=200 and content like '%"would_send"%' order by created desc limit 1""")
    return {
        "start": start, "end": end, "timezone": tz, "feedback": feedback,
        "accounts": sql(f"""select (created_at at time zone '{tz}')::date::text d, email_confirmed_at is not null confirmed
                            from auth.users u where not {is_team} and {window('created_at')}"""),
        "sends": {"countdown": sends("exam_countdown_emails", "sent_at"), "pro": sends("pro_extensions", "emailed_at"),
                  "reply": sends("content_reports", "reply_emailed_at")},
        "daily_optins": sql(f"""select {is_team} team, last_sent_date is not null sent, last_sent_date::text last_sent,
              coalesce(s.tier='premium' and s.status in ('active','past_due')
                       and (s.current_period_end is null or s.current_period_end > now()), false) pro
            from user_email_prefs p join auth.users u on u.id=p.user_id
            left join user_subscriptions s on s.user_id=p.user_id where daily_plan_email"""),
        "countdown_dry_run": json.loads(dry[0]["content"]) if dry else None,
        "community_reports": sql(f"select count(*) n from community_reports where {window('created_at')}")[0]["n"],
        "exam_outcomes": sql(f"""select count(*) n from exam_outcomes o join auth.users u on u.id=o.user_id
                                 where not {is_team} and {window('answered_at')}""")[0]["n"],
    }


def _team_visit(api, cfg, f: dict) -> bool:
    """A signed-out message sent from a page only the team's tagged devices were on that minute."""
    at = parse_time(f["at"]).astimezone(ZoneInfo(cfg.timezone))
    rows = api.ga_report(cfg.ga_property, {
        "dateRanges": [{"startDate": at.date().isoformat(), "endDate": at.date().isoformat()}],
        "dimensions": [{"name": "testDataFilterName"}], "metrics": [{"name": "eventCount"}],
        "dimensionFilter": {"andGroup": {"expressions": [
            {"filter": {"fieldName": "dateHourMinute", "stringFilter": {"value": at.strftime("%Y%m%d%H%M")}}},
            {"filter": {"fieldName": "pagePath", "stringFilter": {"value": f["page"]}}}]}}})
    return bool(rows) and all(r[0] == "Internal Traffic" for r in rows)


# ── figures ───────────────────────────────────────────────────────────────────


def parse_time(s: str) -> dt.datetime:
    s = re.sub(r"([+-]\d\d)$", r"\1:00", s.replace(" ", "T"))
    s = re.sub(r"\.(\d+)", lambda m: "." + m.group(1)[:6].ljust(6, "0"), s)
    return dt.datetime.fromisoformat(s)


def gmail_day(message_id: str, tz: str) -> str:
    """The day a Gmail message was made: its ID is milliseconds since 1970, shifted 20 bits."""
    return dt.datetime.fromtimestamp((int(message_id, 16) >> 20) / 1000, ZoneInfo(tz)).date().isoformat()


def is_team(f: dict) -> bool:
    return bool(f["team"] or f.get("team_by_visit"))


def compute(data: dict) -> dict:
    tz, start, end = data["timezone"], data["start"], data["end"]
    days: dict[str, list[str]] = {}
    for kind, _, _, record in KINDS:
        if record == "mail":
            got = [gmail_day(i, tz) for i in sorted(set(data["mail"].get(kind, [])))]
        else:
            got = [parse_time(r["at"]).astimezone(ZoneInfo(tz)).date().isoformat() for r in data["sends"][kind]]
        days[kind] = sorted(d for d in got if start <= d <= end)
    monday = lambda d: (dt.date.fromisoformat(d) - dt.timedelta(dt.date.fromisoformat(d).weekday())).isoformat()  # noqa: E731
    weeks, w = [], dt.date.fromisoformat(monday(start))
    while w.isoformat() <= end:
        weeks.append(w.isoformat())
        w += dt.timedelta(7)
    by_week = {k: Counter(map(monday, v)) for k, v in days.items()}
    recent = (dt.date.fromisoformat(end) - dt.timedelta(29)).isoformat()
    fb = data["feedback"]
    readers = [f for f in fb if not is_team(f)]
    opt = data["daily_optins"]
    waiting = (data["countdown_dry_run"] or {}).get("would_send")
    daily = days["daily"]
    span = [(dt.date.fromisoformat(daily[0]) + dt.timedelta(k)).isoformat()
            for k in range((dt.date.fromisoformat(end) - dt.date.fromisoformat(daily[0])).days + 1)] if daily else []
    return {
        "start": start, "end": end, "weeks": weeks, "by_week": by_week, "feedback": fb,
        "daily_first": daily[0] if daily else None, "daily_missed": [d for d in span if d not in daily],
        "scalars": {
            "emails": sum(map(len, days.values())), **{f"sent_{k}": len(v) for k, v in days.items()},
            "emails_30d": sum(d >= recent for v in days.values() for d in v),
            "reader_accounts": len(data["accounts"]), "unconfirmed": sum(not a["confirmed"] for a in data["accounts"]),
            "daily_optins": len(opt), "daily_reader_optins": sum(not o["team"] for o in opt),
            "daily_readers_ever_sent": sum(not o["team"] and o["sent"] for o in opt),
            "daily_reader_optins_no_pro": sum(not o["team"] and not o["pro"] for o in opt),
            "daily_team_sent": sum(o["team"] and o["sent"] for o in opt),
            "countdown_waiting": None if waiting is None else len(waiting),
            "countdown_soonest": min((e["days"] for r in waiting or [] for e in r["exams"]), default=None),
            "feedback": len(fb), "feedback_readers": len(readers),
            "messages": sum(f["source"] == "message" for f in fb),
            "content_reports": sum(f["source"] == "content report" for f in fb),
            "unanswered": sum(not f["answered"] for f in fb), "unanswered_readers": sum(not f["answered"] for f in readers),
            "community_reports": data["community_reports"], "exam_outcomes": data["exam_outcomes"],
        },
    }


# ── page ──────────────────────────────────────────────────────────────────────

esc = lambda s: html.escape(str(s))  # noqa: E731


def day(d: str) -> str:
    return dt.date.fromisoformat(d).strftime("%b %-d")


def count(k: int, one: str, many: str | None = None) -> str:
    return f"{k:,} {one if k == 1 else many or one + 's'}"


def chart(F: dict) -> str:
    """Emails a week: account email (sign-up, password) at the foot, then study plans, then the rest."""
    groups = [("Account", ("signup", "password"), "a"), ("Daily study plan", ("daily",), "b"),
              ("Other", ("countdown", "pro", "reply"), "c")]
    rows = [[sum(F["by_week"][k][w] for k in ks) for _, ks, _ in groups] for w in F["weeks"]]
    top = max(map(sum, rows), default=0) or 1
    cols = []
    for k, (w, r) in enumerate(zip(F["weeks"], rows)):
        said = ", ".join(f"{v} {g[0].lower()}" for v, g in zip(r, groups) if v) or "none"
        segs = "".join(f'<i class="{g[2]}" style="height:{100 * v / top:.1f}%"></i>' for v, g in reversed(list(zip(r, groups))) if v)
        cols.append(f'<div class="col" title="Week of {day(w)}: {said}"><b>{sum(r) or ""}</b><div class="stack">{segs}</div>'
                    f'<span>{day(w) if k % 4 == 0 else ""}</span></div>')
    used = [g for j, g in enumerate(groups) if any(r[j] for r in rows)]
    key = "".join(f'<span><i class="{g[2]}"></i>{g[0]}</span>' for g in used)
    return f'<div class="card"><div class="key">{key}</div><div class="bars" role="img" aria-label="Emails sent each week">{"".join(cols)}</div></div>'


def kind_rows(F: dict) -> str:
    S = F["scalars"]
    who = {
        "signup": f"{count(S['reader_accounts'], 'reader account')} created. The rest went to addresses with no account now, or were resends",
        "password": "Nobody" if not S["sent_password"] else "Whoever asked",
        "daily": (f"The team only. {count(S['daily_reader_optins'], 'reader')} turned it on"
                  + (f"; not sent to the {S['daily_reader_optins_no_pro']} without Pro" if S["daily_reader_optins_no_pro"] else ""))
        if not S["daily_readers_ever_sent"] else f"{count(S['daily_readers_ever_sent'], 'reader')} and the team",
        "countdown": "Nobody: switched off" + (f". {count(S['countdown_waiting'], 'reader')} would get it today" if S["countdown_waiting"] else "")
        if not S["sent_countdown"] else "Early planners",
        "pro": "Nobody" if not S["sent_pro"] else "Accounts you extended",
        "reply": "Nobody: no report has been answered" if not S["sent_reply"] else "Readers whose report you answered",
    }
    return "".join(f'<tr><td><b>{esc(name)}</b><small>{esc(when)}</small></td><td class="n">{S["sent_" + k]}</td><td>{esc(who[k])}</td></tr>'
                   for k, name, when, _ in KINDS)


def feedback_rows(F: dict, tz: str) -> str:
    out = []
    for f in reversed(F["feedback"]):
        frm = "Team" if f["team"] else "Team, signed out" if f.get("team_by_visit") else "Reader" if f["signed_in"] else "Visitor"
        when = parse_time(f["at"]).astimezone(ZoneInfo(tz)).date().isoformat()
        page = re.sub(r"\.md$", "", f["page"] or "").replace("+", " ")
        out.append(f'<tr><td class="d">{day(when)}</td><td>“{esc(f["body"])}”<small>{esc(f["source"].capitalize())}, {esc(f["kind"])} · {esc(page)}</small></td>'
                   f'<td>{frm}</td><td>{"Yes" if f["answered"] else "No"}</td></tr>')
    return "".join(out)


def title(S: dict) -> str:
    mail = "Readers get one email from us" if not (S["daily_readers_ever_sent"] or S["sent_countdown"] or S["sent_pro"] or S["sent_reply"]) \
        else f"{count(S['emails'], 'email')} sent"
    back = "and none has written back" if not S["feedback_readers"] else f"and {count(S['feedback_readers'], 'message')} came back"
    return f"{mail}, {back}"


CSS = """
:root{color-scheme:light dark;--bg:light-dark(#f2f2f2,#000);--card:light-dark(#fff,#171717);--ink:light-dark(#000,#fff);
--mut:light-dark(#424242,#c7c7c7);--line:light-dark(#dedede,#333);--soft:light-dark(#b0b0b0,#666);--warn:light-dark(#b45309,#fbbf24)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-variant-numeric:tabular-nums}
main{max-width:880px;margin:auto;padding:36px 16px 72px;display:grid;gap:40px}
h1{font-size:clamp(30px,5.5vw,46px);line-height:1.05;letter-spacing:-.025em;margin:6px 0 0;text-wrap:balance}
h2{font-size:22px;line-height:1.2;letter-spacing:-.01em;margin:0}p{margin:0;max-width:68ch}
section,header{display:grid;gap:14px}.mut,small{color:var(--mut)}small{display:block;font-size:13px}
.card{background:var(--card);border-radius:8px;padding:16px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.kpis b{display:block;font-size:38px;line-height:1.1;letter-spacing:-.02em}.kpis span{font-size:13px;color:var(--mut)}
.bars{display:flex;gap:3px;margin-top:14px}.col{flex:1;display:grid;grid-template-rows:20px 170px 20px;text-align:center}.col b{font-size:13px}
.col span{font-size:13px;color:var(--mut);white-space:nowrap;width:0;overflow:visible;text-align:left}
.stack{display:flex;flex-direction:column;justify-content:flex-end;gap:1px;border-bottom:1px solid var(--line)}.stack i{display:block}
i.a{background:var(--ink)}i.b{background:var(--soft)}i.c{background:var(--warn)}
.key{display:flex;gap:18px;font-size:13px;color:var(--mut)}.key i{display:inline-block;width:10px;height:10px;margin-right:6px}
table{border-collapse:collapse;width:100%;font-size:15px}th{font-weight:500;font-size:13px;color:var(--mut)}th,td{text-align:left;vertical-align:top;padding:10px 8px;border-top:1px solid var(--line)}
thead th{border-top:0;padding-top:0}.n{text-align:right;font-weight:600}.d{white-space:nowrap}td{overflow-wrap:anywhere}td.d{overflow-wrap:normal}
ol,ul{margin:0;padding-left:22px;display:grid;gap:10px;max-width:70ch}
@media(max-width:600px){.bars{gap:2px}.col b{font-size:10px;letter-spacing:-.03em}table{font-size:14px}th,td{padding-inline:5px}}
"""


def render(data: dict, F: dict, notes: str, generated: str) -> str:
    S, tz = F["scalars"], data["timezone"]
    blob = json.dumps({"scalars": S}).replace("</", "<\\/")
    missed = F["daily_missed"]
    gap = f" No copy arrived on {', '.join(map(day, missed))}." if missed else ""
    other_team = S["daily_team_sent"] - 1
    if S["feedback_readers"]:
        said = f"{count(S['feedback_readers'], 'message')} from readers, {S['unanswered_readers']} not answered. The other {S['feedback'] - S['feedback_readers']} are the team's own."
    else:
        said = f"All {S['feedback']} messages in the app are the team's own tests." if S["feedback"] else "Nothing has been sent from the app."
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Communications report</title><meta name="claude:search" content="A report on an app's communications: emails sent each week by type, who they went to, and the feedback and content reports readers sent back, with what to do next. A companion to the usage report.">
<style>{CSS}</style></head><body><main>
<header><small>Communications report · {day(F['start'])} to {day(F['end'])} · generated {esc(generated)}</small><h1>{title(S)}</h1></header>
<div class="kpis"><div class="card"><b>{S['emails']}</b><span>emails counted</span></div>
<div class="card"><b>{S['emails_30d']}</b><span>of them in the last 30 days</span></div>
<div class="card"><b>{S['feedback_readers']}</b><span>messages and reports from readers</span></div>
<div class="card"><b>{S['unanswered']}</b><span>of {S['feedback']} in the inbox unanswered, tests included</span></div></div>
<section><h2>Emails sent each week</h2>{chart(F)}</section>
<section><h2>What we send</h2><div class="card"><table><thead><tr><th>Email</th><th class="n">Sent</th><th>Who got it</th></tr></thead><tbody>{kind_rows(F)}</tbody></table></div></section>
<section><h2>What readers send us</h2><p>{said}</p>
<div class="card"><table><thead><tr><th>Date</th><th>Message</th><th>From</th><th>Answered</th></tr></thead><tbody>{feedback_rows(F, tz)}</tbody></table></div>
<p class="mut">Reports about Community profiles: {S['community_reports']}. Readers who told us how their exam went: {S['exam_outcomes']}.</p></section>
{f'<section><h2>What to do</h2>{notes}</section>' if notes else ''}
<section><h2>How this is counted</h2><ul class="mut">
<li>Account email is counted from the Sent folder of the mailbox it goes out through.</li>
<li>The daily study plan has no send log, so it is counted from the copies in one team mailbox{f", since {day(F['daily_first'])}" if F['daily_first'] else ''}. {f'{count(other_team, "other team account")} also gets it and is not in the total, so the true figure is higher.' if other_team > 0 else ''}{gap}</li>
<li>Exam countdown, Pro extended and report replies are counted from the database, which records each send.</li>
<li>Stripe's receipts and mail written by hand are not included. Opens and bounces are not known.</li>
<li>A signed-out message counts as the team's when Google Analytics shows only the team's tagged devices on that page in that minute.</li></ul></section>
</main><script type="application/json" id="usage-figures">{blob}</script></body></html>"""


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--config")
    ap.add_argument("--start")
    ap.add_argument("--end")
    ap.add_argument("--mail", help='JSON: {"signup": [gmail message ids], "password": [...], "daily": [...]}')
    ap.add_argument("--notes", help="HTML fragment for the 'What to do' section")
    ap.add_argument("--previous", help="the last published page, to say what changed")
    ap.add_argument("--from-data", help="re-render from a saved comms.json instead of pulling")
    ap.add_argument("--out")
    a = ap.parse_args()
    if a.from_data:
        data = json.loads(Path(a.from_data).read_text())
    else:
        if not a.mail:
            raise SystemExit("--mail is needed: the database doesn't record sign-up or daily-plan sends "
                             "(docs/communications-report.md, \"Counting the email\").")
        cfg = config.load(a.config)
        end = a.end or dt.datetime.now(ZoneInfo(cfg.timezone)).date().isoformat()
        data = pull(cfg, a.start or cfg.window_start, end)
        data["mail"] = json.loads(Path(a.mail).read_text())
    F = compute(data)
    out = Path(a.out or REPO / "usage-reports" / data["end"])
    out.mkdir(parents=True, exist_ok=True)
    (out / "comms.json").write_text(json.dumps(data))
    now = dt.datetime.now(ZoneInfo(data["timezone"])).strftime("%Y-%m-%d %H:%M %Z")
    (out / "comms.html").write_text(render(data, F, Path(a.notes).read_text() if a.notes else "", now))
    print(f"Wrote {out / 'comms.html'}", file=sys.stderr)
    if a.previous:
        from run import diff, previous_scalars
        print(diff(previous_scalars(a.previous), F["scalars"]))
    else:
        print(json.dumps(F["scalars"], indent=1))


if __name__ == "__main__":
    main()
