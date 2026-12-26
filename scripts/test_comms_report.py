"""The communications report's figures and page, over made-up data."""
import datetime as dt
import json
import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent / "usage_report"))

import comms  # noqa: E402


def gmail_id(iso: str) -> str:
    ms = int(dt.datetime.fromisoformat(iso).timestamp() * 1000)
    return format(ms << 20, "x")


def data(**over) -> dict:
    fb = {"source": "message", "kind": "idea", "body": "<b>hi</b>", "page": "/you", "at": "2026-03-05 12:00:00.12+00",
          "answered": False, "signed_in": True, "team": False, "can_reply": True, "team_by_visit": False}
    base = {
        "start": "2026-03-01", "end": "2026-03-10", "timezone": "America/Toronto",
        "accounts": [{"d": "2026-03-02", "confirmed": True}, {"d": "2026-03-03", "confirmed": False}],
        "mail": {"signup": [gmail_id("2026-03-02T15:00:00+00:00"), gmail_id("2026-03-01T04:00:00+00:00")],
                 "daily": [gmail_id(f"2026-03-0{d}T15:00:00+00:00") for d in (6, 7, 9)]},
        "sends": {"countdown": [], "pro": [], "reply": [{"at": "2026-03-04 10:00:00+00", "team": False}]},
        "daily_optins": [{"team": True, "sent": True, "pro": True}, {"team": False, "sent": False, "pro": False}],
        "countdown_dry_run": {"would_send": [{"exams": [{"exam": "P", "days": 30}, {"exam": "FM", "days": 12}]}]},
        "community_reports": 0, "exam_outcomes": 0,
        "feedback": [fb, {**fb, "team": True}, {**fb, "signed_in": False, "team_by_visit": True}],
    }
    return {**base, **over}


class Comms(unittest.TestCase):
    def test_a_send_is_counted_on_its_local_day_inside_the_window(self):
        S = comms.compute(data())["scalars"]
        self.assertEqual(S["sent_signup"], 1)  # 04:00 UTC on March 1 is February 28 in Toronto
        self.assertEqual((S["emails"], S["sent_daily"], S["sent_reply"]), (5, 3, 1))

    def test_days_with_no_daily_plan_are_named(self):
        self.assertEqual(comms.compute(data())["daily_missed"], ["2026-03-08", "2026-03-10"])

    def test_the_teams_messages_are_not_readers(self):
        S = comms.compute(data())["scalars"]
        self.assertEqual((S["feedback"], S["feedback_readers"], S["unanswered_readers"]), (3, 1, 1))

    def test_the_countdown_dry_run_gives_the_nearest_exam(self):
        S = comms.compute(data())["scalars"]
        self.assertEqual((S["countdown_waiting"], S["countdown_soonest"]), (1, 12))
        self.assertIsNone(comms.compute(data(countdown_dry_run=None))["scalars"]["countdown_waiting"])

    def test_the_page_escapes_messages_and_carries_its_figures(self):
        d = data()
        F = comms.compute(d)
        page = comms.render(d, F, "", "now")
        self.assertNotIn("<b>hi</b>", page)
        blob = json.loads(re.search(r'id="usage-figures">(.*?)</script>', page, re.S)[1])
        self.assertEqual(blob["scalars"], F["scalars"])

    def test_an_empty_window_still_draws(self):
        d = data(feedback=[], mail={}, daily_optins=[], accounts=[],
                 sends={"countdown": [], "pro": [], "reply": []}, countdown_dry_run=None)
        self.assertIn("Nothing has been sent from the app", comms.render(d, comms.compute(d), "", "now"))


if __name__ == "__main__":
    unittest.main()
