"""Tests for scripts/usage_report: the pure parts (figures, render, the run diff).

Run: python3 -m unittest discover -s scripts -p 'test_usage_report.py'
No network: the data below is synthetic and names no one.
"""
from __future__ import annotations

import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent / "usage_report"))

import figures  # noqa: E402
import render  # noqa: E402
import run  # noqa: E402
from config import Config, TeamDevice  # noqa: E402
from segments import human  # noqa: E402


def synthetic() -> dict:
    ga = {
        "totals": [["100", "90", "150", "80", "36000", "400"]],
        "daily": [["20261101", "60", "40"], ["20261102", "40", "30"]],
        "daily_engaged": [["20261101", "30"], ["20261102", "20"]],
        "weekly_engaged": [["202644", "30"], ["202645", "20"]],
        "weekly_events": [["202644", "page_view", "50"], ["202644", "content_view", "7"],
                          ["202645", "question_answered", "40"], ["202645", "quiz_completed", "3"]],
        "events": [["user_engagement", "50", "60"], ["first_visit", "90", "90"], ["first_quiz", "20", "20"],
                   ["question_answered", "8", "40"], ["quiz_completed", "3", "3"], ["day2_return", "9", "9"],
                   ["exception", "5", "6"], ["sign_up", "1", "1"]],
        "ev_channel": [["Organic Search", "first_visit", "40"], ["Organic Search", "user_engagement", "30"],
                       ["Organic Search", "first_quiz", "2"], ["Direct", "first_visit", "50"],
                       ["Referral", "first_visit", "3"]],
        "ev_device": [["mobile", "first_quiz", "10"], ["mobile", "question_answered", "3"],
                      ["desktop", "first_quiz", "10"], ["desktop", "question_answered", "5"]],
        "channel": [["Organic Search", "google", "40", "50", "45", "18000"], ["Direct", "(direct)", "50", "90", "30", "9000"],
                    ["Organic Social", "linkedin.com", "8", "9", "5", "3600"], ["AI Assistant", "chatgpt.com", "2", "2", "1", "60"]],
        "device": [["mobile", "40", "7200"], ["desktop", "60", "28800"]],
        "newret": [["new", "90", "12000"], ["returning", "10", "24000"]],
        "country": [["Canada", "50", "40"], ["United States", "30", "20"]],
        "topics": [["/?topic=Exam%20MAS-I", "5"], ["/?topic=Exam+MAS-I&mode=quiz", "2"], ["/?topic=Probability", "4"]],
        "exam_pages": [["/wiki/exam/Exam+MAS-I+(CAS)", "6", "7200"], ["/wiki/exam/Exam+P-1+(SOA)", "3", "60"]],
        "first_quiz_pages": [["/", "15"], ["/wiki/question/p-1", "1"], ["/wiki/question/fm-2", "1"]],
        "question_landings": [["google", "3", "2", "3"]],
        "top_devices": [["A", "1x1", "18000"], ["B", "1x1", "3600"]],
        "exceptions_page": [["/", "4", "3"]],
        "exceptions_browser": [["Safari", "Macintosh", "3"]],
        "browser_users": [["Safari", "Macintosh", "4"], ["Chrome", "Windows", "60"]],
        "linkedin_daily": [["20261101", "6"], ["20261102", "2"]],
        "chatgpt": [["20261102", "Nigeria", "2", "1"]],
        "cohort": [["2026-11-01", "0000", "60"], ["2026-11-01", "0001", "3"], ["2026-11-02", "0000", "30"],
                   ["2026-10-01", "0000", "5"]],
        "hosts": [["quiz.actuarialnotes.com", "900"], ["127.0.0.1", "1000"]],
        "internal": [["7", "3600"]],
        "prod_engagement": [["72000"]],
        "crawler_singapore": [["700"]],
        "crawler_linux": [["20"]],
        "e2e_host": "127.0.0.1",
        "bot_resolutions": [],
        "weekly_funnel": [["202644", "first_visit", "10"], ["202644", "first_quiz", "4"], ["202644", "question_answered", "2"]],
        "rolling": {"this": [["user_engagement", "12"], ["question_answered", "3"]],
                    "prev": [["user_engagement", "9"], ["question_answered", "3"]]},
    }
    act = lambda uid, d, k, n=1, s=1, xs=None: {"uid": uid, "d": d, "k": k, "n": n, "s": s, "xs": xs}  # noqa: E731
    db = {
        "accounts": [{"uid": "aaaa1111", "masked": "ab***@example.com", "created": "2026-11-01", "confirmed": True},
                     {"uid": "bbbb2222", "masked": "cd***@example.com", "created": "2026-11-01", "confirmed": True},
                     {"uid": "cccc3333", "masked": "ef***@example.com", "created": "2026-06-01", "confirmed": True}],
        "activity": [act("aaaa1111", "2026-11-01", "signup"), act("aaaa1111", "2026-11-02", "ans", 10, 7),
                     act("aaaa1111", "2026-11-02", "quiz", 1, 10, "mock-exam|Time Series|7/10"),
                     act("aaaa1111", "2026-11-02", "qc", 1, 7),
                     act("aaaa1111", "2026-11-02", "exam", xs="MAS-I:2026-11-20; CAS-IA:2026-12-15"),
                     act("bbbb2222", "2026-11-01", "signup"), act("bbbb2222", "2026-11-02", "sub", xs="premium/active"),
                     act("cccc3333", "2026-06-01", "signup")],
        "subscriptions": [{"uid": "bbbb2222", "tier": "premium", "status": "active", "period_end": "2026-11-15", "stripe": True}],
        "pro_keys": {"total": 25, "redeemed": 2, "by_readers": 1},
        "content_reports": 0,
        "email_optins": [{"uid": "aaaa1111", "daily_plan_email": True, "last_sent": None}],
        "team_accounts": 3,
        "all_accounts": 6,
    }
    return {"start": "2026-11-01", "end": "2026-11-02", "ga": ga, "db": db}


class Helpers(unittest.TestCase):
    def test_topic_name(self):
        self.assertEqual(figures.topic_name("/?topic=Exam%20MAS-I&mode=quiz"), "MAS-I")
        self.assertEqual(figures.topic_name("/?topic=Exam+MAS-I"), "MAS-I")
        self.assertEqual(figures.topic_name("/?topic=Financial+Mathematics"), "FM")
        self.assertIsNone(figures.topic_name("/wiki"))

    def test_exam_page_name(self):
        self.assertEqual(figures.exam_page_name("/wiki/exam/Exam+MAS-I+(CAS)"), "MAS-I")
        self.assertEqual(figures.exam_page_name("/wiki/exam/Exam+P-1+(SOA)"), "P-1")


class Compute(unittest.TestCase):
    def setUp(self):
        self.F = figures.compute(synthetic())
        self.S = self.F["scalars"]

    def test_funnel(self):
        self.assertEqual(self.S["engaged"], 50)
        self.assertEqual(self.S["quiz_drop_pct"], 60)          # 8 of 20 answered
        self.assertEqual(self.S["mobile_quiz_drop_pct"], 70)
        self.assertEqual(self.S["first_quiz_from_question_pages"], 2)

    def test_topics_merge_url_variants(self):
        self.assertEqual(dict(self.F["topics"])["MAS-I"], 7)

    def test_cohort_counts(self):
        self.assertEqual(self.S["cohort_new"], 95)
        self.assertEqual(self.S["cohort_d1"], 3)

    def test_weekly_activity(self):
        w = self.F["weekly_activity"]
        # Nov 1 2026 is a Sunday (ISO week 44), Nov 2 a Monday (week 45)
        self.assertEqual([x["week"] for x in w], ["202644", "202645"])
        self.assertEqual(w[0]["pages"], 57)  # page_view + content_view
        self.assertEqual((w[1]["answered"], w[1]["saved"], w[1]["quizzes"]), (40, 10, 3))
        self.assertEqual(self.F["scalars"]["pages_read"], 57)
        self.assertIn("What they did, week by week", render.render(self.F, "", "2026-11-02 10:00 EST"))

    def test_journeys(self):
        rows = render.journey_rows(self.F)
        self.assertEqual(rows[0]["uid"], "aaaa1111")  # most answers first
        page = render.render(self.F, "", "2026-11-02 10:00 EST")
        self.assertIn("3. Account journeys", page)
        self.assertIn('class="lane-practice"', page)
        self.assertNotIn("x@example.com", page)

    def test_journey_folds_app_open_days(self):
        r = {"uid": "u1", "masked": "zz***@example.com", "created": "2026-11-01", "confirmed": True,
             "answers": 3, "correct": 2, "active": ["2026-11-01", "2026-11-02", "2026-11-03", "2026-11-04"],
             "days": {"2026-11-01": {"signup": {}}, "2026-11-02": {"login": {}}, "2026-11-03": {"sess": {}},
                      "2026-11-04": {"ans": {"n": 3, "s": 2}}}}
        out = render.journey_details([r])
        self.assertIn("Opened the app on 2 days without saving anything (Nov 2–Nov 3)", out)
        self.assertIn("Answered <b>3</b> questions", out)

    def test_accounts(self):
        S = self.S
        self.assertEqual(S["accounts_shown"], 2)                 # the June account is idle in the window
        self.assertEqual(S["accounts_created"], 2)
        self.assertEqual(S["accounts_practised"], 1)
        self.assertEqual(S["accounts_returned"], 1)              # the Stripe renewal is not a return visit
        self.assertEqual(S["paying_subscribers"], 1)
        self.assertEqual(S["paying_without_answers"], 1)
        self.assertEqual(S["db_answers"], 10)
        self.assertEqual(S["guest_answer_share_min_pct"], 75)    # 40 GA answers, 10 in the database

    def test_rolling(self):
        f = self.F["rolling"]["figures"]
        self.assertEqual(f["engaged"], (12, 9))
        self.assertEqual(f["answered"], (3, 3))
        self.assertEqual(self.F["rolling"]["this"], ["2026-10-26", "2026-11-01"])  # today left out
        self.assertEqual(f["new_accounts"], (2, 0))

    def test_watchlist(self):
        w = {r["uid"]: r for r in self.F["watchlist"]}
        a = w["aaaa1111"]
        self.assertEqual((a["week_answers"], a["week_right"], a["practice_exams"]), (10, 7, 1))
        self.assertEqual((a["exam"], a["countdown"]), ("MAS-I", 18))  # nearest dated exam, CAS- dropped
        self.assertIn("Paying", w["bbbb2222"]["tags"])
        self.assertNotIn("cccc3333", w)                           # idle, not paying, no exam

    def test_by_sitting(self):
        b = {x["label"]: x for x in self.F["by_sitting"]}
        a = b["2 weeks to 2 months"]                              # signed up Nov 1, MAS-I on Nov 20: 19 days
        self.assertEqual((a["accounts"], a["first_day"], a["eligible"], a["returned"], a["practised_later"]), (1, 0, 1, 1, 1))
        self.assertEqual(b["No exam date"]["accounts"], 1)        # the Stripe account
        self.assertEqual(b["No exam date"]["returned"], 0)        # a renewal is not a visit

    def test_checks(self):
        prev = dict(self.S, visitors=self.S["visitors"] - 100, engaged=self.S["engaged"] - 10)
        c = {x["name"]: x for x in figures.checks(self.S, prev)}
        self.assertFalse(c["Visitors and engaged people moved together"]["ok"])  # +100 visitors, +10 engaged
        self.assertTrue(c["Answers saved"]["ok"])
        self.assertEqual([x["name"] for x in figures.checks(self.S, None)], ["Answers saved"])

    def test_archetype(self):
        a = figures.archetype
        self.assertEqual(a([], "2026-11-01", 3, "2026-12-01"), "Browser")
        self.assertEqual(a([("DISC-IA", "2026-12-15")], "2026-12-07", 4, "2026-12-13"), "CAS closer")
        self.assertEqual(a([("FM", "2026-12-14")], "2026-12-08", 4, "2026-12-13"), "SOA crammer")
        self.assertEqual(a([("P", "2027-01-21")], "2026-11-08", 0, "2026-12-13"), "Early planner")
        self.assertEqual(a([("P", "2027-01-21")], "2026-11-08", 2, "2026-12-13"), "SOA crammer")   # practising: no longer an early planner
        self.assertEqual(a([("5", "2026-10-27")], "2026-09-15", 0, "2026-12-13"), "CAS closer")   # past exam only
        self.assertTrue(all(w.get("archetype") in figures.ARCHETYPES for w in self.F["watchlist"] if w["tags"] != ["Paying"] or w["created"]))

    def test_brief(self):
        page = render.render_exec(self.F, "<ol><li>Act.</li></ol>", "now")
        self.assertEqual(page.count('class="act"'), 3)
        self.assertIn("Act.", page)

    def test_weekly_funnel(self):
        w = self.F["weekly_funnel"][0]
        self.assertEqual((w["monday"], w["new"], w["quiz"], w["answered"], w["returned"]), ("2026-10-26", 10, 4, 2, 0))

    def test_globe_timeline(self):
        import place
        places = {"CM||douala": [406, 971], "NG||lagos": [645, 339]}
        rows = [["CM", "Littoral", "Douala IIIe", "20261201", "1", "3600"], ["NG", "Lagos", "Lagos", "20261203", "2", "60"],
                ["NG", "Lagos", "Lagos", "20261203", "1", "0"], ["XX", "", "Nowhere", "20261202", "1", "30"]]
        T = place.locate_daily(rows, places, {})
        self.assertEqual(T["days"], ["2026-12-01", "2026-12-02", "2026-12-03"])   # every calendar day
        self.assertEqual([c["label"] for c in T["cities"]], ["Douala", "Lagos"])
        self.assertEqual(T["rows"], [[0, 0, 3600, 1], [1, 2, 60, 2]])
        self.assertEqual(place.locate_daily([], places, {})["rows"], [])

    def test_globe_points(self):
        import place
        self.assertEqual(place.fold_name("Saint-Jérôme"), "st jerome")
        regions = place.region_codes("NJ: 'New Jersey', ON: 'Ontario',")
        places = {"US|NJ|newark": [4073, -7417], "CM||douala": [406, 971], "CA|ON|toronto": [4370, -7942]}
        rows = [["US", "New Jersey", "Newark", "2", "3", "3600"], ["CM", "Littoral Region", "Douala IIIe", "1", "4", "7200"],
                ["CA", "Ontario", "Toronto", "5", "5", "0"], ["NG", "(not set)", "(not set)", "1", "1", "3600"]]
        pts, lost = place.locate(rows, places, regions)
        self.assertEqual([p["label"] for p in pts], ["Douala", "Newark"])
        self.assertEqual((pts[0]["lat"], pts[0]["lng"], pts[0]["hours"]), (4.06, 9.71, 2.0))
        self.assertEqual(lost, 25)

    def test_place(self):
        import place
        self.assertEqual(place.zone_for("United States", "California"), "America/Los_Angeles")
        self.assertEqual(place.zone_for("United States", "Ohio"), "America/New_York")
        self.assertEqual(place.zone_for("Canada", "Manitoba"), "America/Winnipeg")
        self.assertIsNone(place.zone_for("Atlantis", ""))
        # 9 am Toronto on a Monday in December is 3 pm in Lagos
        self.assertEqual(place.local_time("2026121409", "Africa/Lagos", "America/Toronto").hour, 15)
        g = {"when_where": [["Nigeria", "Lagos", "2026121409", "1", "3600"], ["Atlantis", "", "2026121409", "1", "3600"]],
             "continent_week": [["202651", "Africa", "2", "3", "7200"], ["202651", "(not set)", "1", "1", "60"]]}
        P = place.place(g)
        self.assertEqual(P["place_peak_hour"], 15)
        self.assertEqual(P["place_peak_day"], "Mon")
        self.assertEqual(P["place_unplaced_pct"], 50)
        self.assertEqual(P["place_continents"], [("Africa", 2.0)])
        self.assertEqual(place.place({})["place_peak_hour"], None)

    def test_geography(self):
        g = {"geo_country": [["Canada", "5", "8", "3600"], ["Nigeria", "2", "3", "7200"], ["(not set)", "9", "0", "10"],
                             ["Singapore", "40", "0", "0"]],
             "geo_city": [["Nigeria", "Lagos", "2", "3", "7200"], ["Canada", "(not set)", "1", "1", "60"]]}
        G = figures.geography(g)
        self.assertEqual(G["geo_countries"][0][0], "Nigeria")
        self.assertEqual(G["geo_countries"][0][4], 67)
        self.assertEqual(G["geo_n_countries"], 2)
        self.assertEqual(G["geo_outside_na_pct"], 67)
        self.assertEqual([c[0] for c in G["geo_cities"]], ["Lagos, Nigeria"])
        self.assertEqual(figures.geography({})["geo_countries"], [])

    def test_reading(self):
        g = {"read_paths": [["/wiki/concept/Loss+Ratio", "5", "120"], ["/wiki/concept/Exposure", "2", "30"],
                            ["/wiki/exam/Exam+P-1+(SOA)", "4", "600"], ["/quiz", "3", "900"], ["/", "9", "60"]],
             "read_groups": [["Concepts", "6"], ["Study guides", "4"]],
             "popup_views": [["concept", "7", "40"], ["(not set)", "1", "1"], ["pdf", "2", "3"]]}
        R = figures.reading(g)
        kinds = {k[0]: k for k in R["read_kinds"]}
        self.assertEqual(kinds["Concepts"][1], 6)          # people from the content group
        self.assertEqual(kinds["Quiz"][1], 3)              # no group: the busiest page
        self.assertNotIn("Resources", kinds)
        self.assertEqual(R["top_concepts"][0], ("Loss Ratio", 5, 2))
        self.assertEqual(R["popup_views"], [("concepts", 7, 40), ("PDFs", 2, 3)])
        self.assertEqual(figures.reading({})["read_kinds"], [])

    def test_revenue(self):
        R = self.F["revenue"]
        self.assertEqual((R["paying"], R["mrr"]), (1, 10))
        self.assertEqual(R["renewals"], [("bbbb2222", "2026-11-15")])

    def test_auto_facts(self):
        facts = figures.auto_facts(self.F, None)                  # no previous state: since yesterday began
        self.assertTrue(any("2 new accounts" in f for f in facts))
        prev = {"generated": "x", "state": {"end": "2026-11-02", "accounts": {"aaaa1111": [4, 3]}, "paying": []}}
        facts = figures.auto_facts(self.F, prev)
        self.assertTrue(any("ab***@example.com 6 (67% right)" in f for f in facts))   # 10-4 questions, 7-3 right
        self.assertTrue(any("New paying subscriber" in f for f in facts))

    def test_unsaved_answers(self):
        self.assertEqual(self.S["answers_unsaved_last14"], 0)     # 10 in the quiz, 10 saved

    def test_render_embeds_scalars_and_masks(self):
        page = render.render(self.F, "<p>note</p>", "2026-11-02 12:00 EST")
        self.assertIn('id="usage-figures"', page)
        self.assertIn("ab***@example.com", page)
        self.assertIn("<p>note</p>", page)
        self.assertNotIn("None", page.split("<main>")[1])

    def test_previous_roundtrip_and_diff(self):
        page = render.render(self.F, "", "2026-11-02 12:00 EST")
        with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False) as f:
            f.write(page)
        prev = run.previous_scalars(f.name)
        self.assertEqual(prev, json.loads(json.dumps(self.S)))
        changed = dict(self.S, engaged=51)
        self.assertIn("| Engaged people | 50 | 51 |", run.diff(prev, changed))
        self.assertEqual(run.diff(prev, prev), "No figure changed.")


class Segments(unittest.TestCase):
    def test_team_devices_become_exclusions(self):
        cfg = Config(ga_property="1", supabase_project="x", team_emails=[],
                     team_devices=[TeamDevice(city="Somewhere", resolutions=["100x200"])])
        text = json.dumps(human(cfg))
        self.assertIn("Somewhere", text)
        self.assertIn('"google"', text)  # arrivals from Google are kept by default


if __name__ == "__main__":
    unittest.main()
