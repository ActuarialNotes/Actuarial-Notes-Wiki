"""The routines system (docs/routines.md): schedules, what is due, and every routine file."""
import contextlib
import datetime as dt
import io
import json
import re
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import routines as R

D = dt.date
ROOT = Path(__file__).resolve().parent.parent
SITTINGS = [R.Sitting("FM", D(2027, 2, 4), D(2027, 2, 15), (D(2027, 4, 1),)),
            R.Sitting("CAS-5", D(2027, 4, 13), D(2027, 4, 20)),
            R.Sitting("GI101", D(2027, 4, 16), D(2027, 4, 16))]


def days(when, first, last, sittings=()):
    return [o.day for o in R.occurrences(when, first, last, list(sittings))]


def routine(rid, when, runs="here", order=3):
    return R.Routine(rid, rid, when, runs, order, "", "", R.group_of(when))


def ids(due):
    return [d.routine.id for d in due]


class Schedules(unittest.TestCase):
    def test_days_and_weeks(self):
        week = (D(2027, 1, 4), D(2027, 1, 10))
        self.assertEqual(len(days("daily", *week)), 7)
        self.assertEqual(len(days("weekdays", *week)), 5)
        self.assertEqual(days("weekly Mon, Thu", *week), [D(2027, 1, 4), D(2027, 1, 7)])

    def test_every_two_weeks_keeps_its_rhythm(self):
        self.assertEqual(days("every 14 days from 2027-01-05", D(2027, 1, 1), D(2027, 2, 5)),
                         [D(2027, 1, 5), D(2027, 1, 19), D(2027, 2, 2)])

    def test_short_months_use_their_last_day(self):
        self.assertEqual(days("monthly 31", D(2027, 1, 1), D(2027, 4, 30)),
                         [D(2027, 1, 31), D(2027, 2, 28), D(2027, 3, 31), D(2027, 4, 30)])

    def test_quarterly_wraps_round_the_year(self):
        self.assertEqual(days("quarterly 11-20", D(2027, 1, 1), D(2027, 12, 31)),
                         [D(2027, 2, 20), D(2027, 5, 20), D(2027, 8, 20), D(2027, 11, 20)])

    def test_yearly_and_precise_dates(self):
        self.assertEqual(days("yearly 10-08, 04-01", D(2027, 1, 1), D(2028, 5, 1)),
                         [D(2027, 4, 1), D(2027, 10, 8), D(2028, 4, 1)])
        self.assertEqual(days("on 2027-03-01, 2027-06-01", D(2027, 1, 1), D(2027, 4, 1)), [D(2027, 3, 1)])

    def test_a_schedule_it_cannot_read_raises(self):
        for bad in ("fortnightly", "daily 5", "monthly 32", "quarterly 13-01", "yearly 02-30",
                    "every 0 days from 2027-01-01", "sitting middle +1", "weekly Funday"):
            with self.subTest(bad), self.assertRaises(ValueError):
                days(bad, D(2027, 1, 1), D(2027, 12, 31))


class SittingDates(unittest.TestCase):
    def test_before_after_and_results(self):
        self.assertEqual(days("sitting start -28", D(2027, 1, 7), D(2027, 1, 7), SITTINGS), [D(2027, 1, 7)])
        self.assertEqual(days("sitting end +10", D(2027, 2, 1), D(2027, 3, 1), SITTINGS), [D(2027, 2, 25)])
        self.assertEqual(days("sitting results +1", D(2027, 1, 2), D(2027, 12, 1), SITTINGS), [D(2027, 4, 2)])

    def test_exams_in_the_same_week_are_one_run(self):
        (only,) = R.occurrences("sitting start -28", D(2027, 3, 10), D(2027, 3, 20), SITTINGS)
        self.assertEqual(only.day, D(2027, 3, 16))
        self.assertIn("CAS-5, GI101", only.what)

    def test_a_sitting_that_has_begun_needs_no_getting_ready(self):
        self.assertEqual(days("sitting start -28", D(2027, 1, 2), D(2027, 2, 4), SITTINGS), [])

    def test_a_sitting_already_close_at_the_start_is_not_missed(self):
        soon = [R.Sitting("P", D(2027, 1, 14), D(2027, 1, 25))]
        self.assertEqual(days("sitting start -28", R.START, R.START, soon), [R.START])

    def test_reads_the_apps_own_files(self):
        found = {(s.exam, str(s.start)): s for s in R.read_sittings()}
        self.assertEqual(found["FM", "2027-02-04"].end, D(2027, 2, 15))      # the later of two formats
        self.assertIn(D(2027, 2, 8), found["FM", "2026-12-03"].results)
        rows = R.SITTINGS.read_text(encoding="utf-8")
        unique = set(re.findall(r"^\s*\{ examId: '([^']+)',.*?startDate: '([\d-]+)'", rows, re.M))
        self.assertEqual(set(found), unique)

    def test_every_results_date_in_the_app_is_read(self):
        printed = set(re.findall(r"kind: 'results'.*?date: '([\d-]+)'", R.DETAILS.read_text(encoding="utf-8")))
        read = {str(d) for s in R.read_sittings() for d in s.results}
        self.assertEqual(printed, read)


class WhatIsDue(unittest.TestCase):
    MON = D(2027, 1, 11)

    def plan(self, routines, runs=(), today=MON, cap=2):
        return R.make_plan(routines, list(runs), today, SITTINGS, cap)

    def test_a_missed_routine_is_due_once_until_it_runs(self):
        weekly = routine("w", "weekly Mon")
        (due,) = self.plan([weekly], today=D(2027, 1, 27)).here
        self.assertEqual(due.since, D(2027, 1, 4))
        ran = R.Run("w", D(2027, 1, 27), "done")
        self.assertEqual(self.plan([weekly], [ran], D(2027, 1, 28)).here, [])
        self.assertEqual(ids(self.plan([weekly], [ran], D(2027, 2, 1)).here), ["w"])

    def test_done_today_is_done(self):
        for outcome in R.FINISHED:
            self.assertEqual(self.plan([routine("d", "daily")], [R.Run("d", self.MON, outcome)]).here, [])

    def test_nothing_is_overdue_from_before_the_start(self):
        self.assertEqual(self.plan([routine("y", "yearly 01-01")]).here, [])

    def test_a_launched_run_waits_then_comes_back(self):
        r, ran = routine("f", "daily", "session"), R.Run("f", self.MON, "launched")
        plan = self.plan([r], [ran], self.MON + dt.timedelta(1))
        self.assertEqual((plan.sessions, [u.id for u in plan.unfinished]), ([], ["f"]))
        (due,) = self.plan([r], [ran], self.MON + dt.timedelta(3)).sessions
        self.assertIn("never finished", due.again)

    def test_a_finish_on_the_launch_day_wins_in_either_order(self):
        r = routine("f", "daily", "session")
        both = [R.Run("f", self.MON, "done"), R.Run("f", self.MON, "launched")]
        for runs in (both, both[::-1]):
            plan = self.plan([r], runs, self.MON + dt.timedelta(1))
            self.assertEqual((ids(plan.sessions), plan.unfinished), (["f"], []))

    def test_a_blocked_run_is_quiet_for_a_week(self):
        r, ran = routine("b", "daily"), R.Run("b", self.MON, "blocked", "no key")
        plan = self.plan([r], [ran], self.MON + dt.timedelta(6))
        self.assertEqual((plan.here, [b.id for b in plan.blocked]), ([], ["b"]))
        self.assertEqual(ids(self.plan([r], [ran], self.MON + dt.timedelta(7)).here), ["b"])

    def test_sessions_are_capped_and_count_those_already_started(self):
        many = [routine(c, "daily", "session") for c in "abcd"]
        plan = self.plan(many)
        self.assertEqual((ids(plan.sessions), ids(plan.waiting)), (["a", "b"], ["c", "d"]))
        plan = self.plan(many, [R.Run("a", self.MON, "launched")])
        self.assertEqual((ids(plan.sessions), ids(plan.waiting)), (["b"], ["c", "d"]))

    def test_a_year_of_the_real_schedule_starves_nothing(self):
        """Run every weekday for a year: no session waits longer than two weeks for its turn."""
        routines, sittings, runs, longest = R.load_routines(), R.read_sittings(), [], {}
        for n in range(364):
            today = R.START + dt.timedelta(n)
            if today.weekday() > 4:
                continue
            plan = R.make_plan(routines, runs, today, sittings)
            for due in plan.here + plan.sessions:
                rid = due.routine.id
                longest[rid] = max(longest.get(rid, 0), (today - due.since).days)
                runs = [r for r in runs if r.id != rid] + [R.Run(rid, today, "done")]
        self.assertEqual(set(longest), {r.id for r in routines})
        self.assertLessEqual(max(longest.values()), 14, longest)


class Log(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.dir = Path(tmp.name) / ".routines"
        self.dir.mkdir()
        (self.dir / "w.md").write_text("---\ntitle: W\nwhen: weekly Mon\nruns: here\norder: 1\n---\n\n"
                                       "**Done when** it is.\n", encoding="utf-8")
        for name, value in (("DIR", self.dir), ("ROOT", Path(tmp.name))):
            patch = mock.patch.object(R, name, value)
            patch.start()
            self.addCleanup(patch.stop)

    def record(self, *args):
        with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
            return R.main(["record", *args, "--today", "2027-01-04"])

    def test_record_then_read_back(self):
        self.assertEqual(self.record("w", "done", "--note", "two changed", "--ref", "#12"), 0)
        ((_, (run,)),) = R.local_log().items()
        self.assertEqual((run.id, run.date, run.outcome, run.note, run.ref),
                         ("w", D(2027, 1, 4), "done", "two changed", "#12"))

    def test_refuses_an_address_an_unknown_routine_and_a_silent_block(self):
        self.assertEqual(self.record("w", "done", "--note", "wrote to a.reader@example.com"), 1)
        self.assertEqual(self.record("nope", "done"), 1)
        self.assertEqual(self.record("w", "blocked"), 1)
        self.assertEqual(R.local_log(), {})

    def test_open_pull_requests_count_but_a_fork_does_not(self):
        pulls = [{"head": {"sha": "ours", "repo": {"full_name": R.REPO}}},
                 {"head": {"sha": "fork", "repo": {"full_name": "someone/fork"}}},
                 {"head": {"sha": "gone", "repo": None}}]

        def gh(path, *_):
            if "/pulls?" in path:
                return json.dumps(pulls)
            self.assertIn("ref=ours", path)
            if path.endswith("/log/2027?ref=ours"):
                return json.dumps([{"name": "2027-01-04-aaaaaa.jsonl"}, {"name": "here.jsonl"}])
            return '{"id": "w", "date": "2027-01-04", "outcome": "done"}\n' if ".jsonl" in path else None

        with mock.patch.object(R, "gh", gh):
            got = R.pull_request_log(2027, {"log/2027/here.jsonl"})
        self.assertEqual([(k, v[0].id) for k, v in got.items()], [("log/2027/2027-01-04-aaaaaa.jsonl", "w")])

    def test_without_github_it_still_answers(self):
        with mock.patch.object(R, "gh", side_effect=subprocess.TimeoutExpired("gh", 30)), \
                contextlib.redirect_stderr(io.StringIO()) as said:
            self.assertEqual(R.all_runs(D(2027, 1, 4), offline=False), [])
        self.assertIn("open pull requests", said.getvalue())


class Files(unittest.TestCase):
    """The real `.routines/`: each file loads, and points at things that exist."""

    def test_every_file_is_well_formed(self):
        self.assertEqual(R.problems(), [])

    def test_every_path_and_script_a_routine_names_exists(self):
        # Named on purpose where it may not exist yet.
        absent = {".claude/commands/bugfix.md"}
        tracked = re.compile(r"`((?:\.claude|\.routines|\.syllabus|\.osfi|\.github|docs|scripts|quiz|supabase|api|"
                             r"Assumptions|Resources)/[\w./*-]*)`|python3 (scripts/\w+\.py)")
        for path in [*R.DIR.glob("*.md"), ROOT / ".claude/commands/daily.md"]:
            for a, b in tracked.findall(path.read_text(encoding="utf-8")):
                name = a or b
                with self.subTest(routine=path.stem, name=name):
                    self.assertTrue(name in absent or any(ROOT.glob(name.rstrip("/"))), name)

    def test_the_doc_lists_every_routine_with_its_schedule(self):
        doc = (ROOT / "docs/routines.md").read_text(encoding="utf-8")
        rows = {m[1]: m[2] for m in re.finditer(r"^\| `([\w-]+)` \| [^|]+ \| `([^`]+)` \|", doc, re.M)}
        self.assertEqual(rows, {r.id: r.when for r in R.load_routines()})


if __name__ == "__main__":
    unittest.main()
