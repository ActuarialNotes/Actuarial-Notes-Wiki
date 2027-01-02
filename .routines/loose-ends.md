---
title: Follow up on what is still open
when: daily
runs: here
order: 1
---

1. Open pull requests: `gh api 'repos/ActuarialNotes/Actuarial-Notes-Wiki/pulls?state=open&per_page=100'`.
   For each, say in one line whether it is ready to merge, red, in conflict, or waiting on an answer.
   Put first the ones a routine opened. Leave other sessions' branches alone: report, don't push.
2. Runs under *Started, not finished* in `python3 scripts/routines.py due`: look the session up
   (`get_session`, or its pull request). One that failed or stalled is reported with the reason.
3. Scheduled tasks for this project (`list_triggers`): one whose last run failed, or that stopped early
   because something it needs is missing, is reported.
4. Questions left for the maintainer in the last few days' reports and still unanswered: repeat them
   once, oldest first.

**Done when** the report has one list of what waits on the maintainer, most useful first.
