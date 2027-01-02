# Routines: the work that comes back

Some work is never finished: exam dates move, syllabi are reposted, readers write in, prices go stale.
Each of those jobs is a **routine**, one file in `.routines/` that says when it runs and what to do.
The maintainer runs one prompt a day, `/daily`, and it runs what is due. Built 2027-01-02.

## Each day

Type `/daily` in a Claude Code session on this repository.

1. It asks `scripts/routines.py due` what is due.
2. Small routines run in that session. Big ones (a fact-check batch, the weekly update) each start a
   session of their own, at most 2 a day, with their own pull request. The rest wait for the next day.
3. It opens one pull request for the day's changes and log.
4. It reports, starting with what only the maintainer can do.

`/daily plan` shows what is due without running it. `/daily syllabi` runs one routine now.
`/daily skip jobs` leaves one until its next date.

**A missed day costs nothing.** A routine stays due until it runs, and then runs once, however many
dates went by.

**It never** merges, pushes to `main`, sends a reader anything, writes to the production database, or
settles a decision that is the maintainer's. Replies are drafts. The full list is in
`.claude/commands/daily.md`.

## The schedule

### Daily

| Routine | What it does | When | Runs |
|---|---|---|---|
| `feedback` | Read feedback and draft replies | `daily` | in the day’s session |
| `health` | Check that everything is running | `daily` | in the day’s session |
| `loose-ends` | Follow up on what is still open | `daily` | in the day’s session |
| `fact-check` | Fact check the next batch | `weekdays` | own session |
| `usage-report` | Update the usage report | `daily` | in the day’s session |

### Weekly

| Routine | What it does | When | Runs |
|---|---|---|---|
| `exam-dates` | Check exam dates and registration | `weekly Tue` | in the day’s session |
| `syllabi` | Check for new syllabi | `weekly Mon` | in the day’s session |
| `bug-sweep` | Check the bug sweep ran | `weekly Tue` | in the day’s session |
| `weekly-update` | Write the weekly update | `weekly Mon` | own session |
| `community-events` | Refresh the community events | `weekly Fri` | in the day’s session |
| `dependencies` | Review dependency updates | `weekly Wed` | in the day’s session |
| `jobs` | Check the Jobs list | `weekly Thu` | in the day’s session |
| `question-gaps` | Write questions for concepts with none | `weekly Wed` | own session |
| `generated-pages` | Regenerate reports and sync the record | `weekly Sun` | in the day’s session |

### Every two weeks

| Routine | What it does | When | Runs |
|---|---|---|---|
| `roadmap-review` | Review the roadmap | `every 14 days from 2027-01-05` | in the day’s session |

### Monthly

| Routine | What it does | When | Runs |
|---|---|---|---|
| `datasets` | Update the published data | `monthly 22` | in the day’s session |
| `exam-readiness` | See which exams are nearest to ready | `monthly 16` | in the day’s session |
| `pro-accounts` | Review Pro and payments | `monthly 18` | in the day’s session |
| `supabase-health` | Check the database | `monthly 8` | in the day’s session |
| `analytics-review` | Read the month in numbers | `monthly 4` | in the day’s session |
| `past-papers` | Look for new past papers | `monthly 5` | in the day’s session |
| `performance` | Measure the app’s speed | `monthly 10` | in the day’s session |
| `comms-report` | Review the emails sent | `monthly 14` | in the day’s session |
| `seo` | Check how pages are found | `monthly 12` | in the day’s session |

### Quarterly

| Routine | What it does | When | Runs |
|---|---|---|---|
| `security-review` | Review security and access | `quarterly 02-15` | own session |
| `osfi-filings` | Bring in OSFI’s new quarter | `quarterly 02-28` | in the day’s session |
| `assumptions` | Check the Assumptions Bank’s editions | `quarterly 01-25` | in the day’s session |
| `source-editions` | Look for new editions of standards and readings | `quarterly 02-10` | own session |
| `store-prices` | Re-read the Store’s prices | `quarterly 01-20` | own session |
| `ux-review` | Walk through the app as a reader | `quarterly 03-20` | own session |
| `answerability` | Test whether the pages answer the questions | `quarterly 03-25` | own session |
| `links` | Check outside links | `quarterly 03-05` | own session |

### Yearly

| Routine | What it does | When | Runs |
|---|---|---|---|
| `next-year-schedule` | Add next year’s exam schedule | `yearly 10-08, 11-08` | in the day’s session |
| `policies-and-keys` | Review policies, keys and domains | `yearly 01-28` | in the day’s session |
| `exam-fees` | Update exam fees | `yearly 01-06, 07-06` | in the day’s session |
| `year-review` | Review the year and plan the next | `yearly 12-08` | own session |
| `credential-paths` | Check what each credential requires | `yearly 06-15` | own session |
| `actuarial-bodies` | Refresh the list of actuarial bodies | `yearly 07-05` | in the day’s session |

### Precise dates

| Routine | What it does | When | Runs |
|---|---|---|---|
| `results-day` | Show new pass rates | `sitting results +1` | in the day’s session |
| `sitting-ready` | Get an exam ready for its sitting | `sitting start -28` | in the day’s session |
| `sitting-debrief` | Learn from a sitting that just ended | `sitting end +10` | in the day’s session |

Routines with precise dates follow the exam calendar. They are worked out from
`quiz/src/data/examSittings.ts` and `examSittingDetails.ts`, so correcting a date there moves the
routine. Exams sat in the same week are one run.

What already runs by itself isn't repeated here: the Jobs list, Listen recordings and podcast clips
(GitHub Actions), and the study plan and exam countdown emails (Supabase). `health` checks that they ran.

## A routine's file

```markdown
---
title: Check for new syllabi
when: weekly Mon
runs: here            (or `session`, for a run that needs its own pull request)
order: 2              (1 goes first)
needs: Supabase       (optional)
---

1. The steps…

**Done when** what must be true at the end.
```

| `when:` | Runs |
|---|---|
| `daily`, `weekdays` | Every day; Monday to Friday |
| `weekly Mon` or `weekly Mon, Thu` | On those days |
| `every 14 days from 2027-01-05` | Every so many days, counted from a date |
| `monthly 5` | On that day, or the last of a shorter month |
| `quarterly 01-20` | On that date, and every third month after it |
| `yearly 10-08` or `yearly 01-06, 07-06` | On those dates each year |
| `on 2027-03-01, 2027-06-01` | On those dates only |
| `sitting start -28` | That many days before exams are sat |
| `sitting end +10`, `sitting results +1` | After the last day; after the results date a publisher printed |

To add one, write its file, add its row above, and run `python3 scripts/routines.py check`. To stop one,
delete its file and its row. `scripts/test_routines.py` holds the rows to the files, checks that
every path a routine names exists, and runs a whole year of the schedule to see that nothing waits more
than two weeks.

## The log

Every run leaves a line in `.routines/log/<year>/`: the routine, the date, the outcome and a short note.
Each session writes a file of its own, so two branches never conflict.

| Outcome | What happens next |
|---|---|
| `done`, `nothing`, `skipped` | Due again on its next date |
| `launched` | A session is on it. Due again after 3 days if that session never finishes |
| `blocked` | Something is missing. Due again after 7 days |

`due` also reads the log on the repository's open pull requests, so yesterday's run counts before it is
merged. Close that pull request without merging and its routines are due again.

**The repository is public.** The log and every commit leave out readers' words, names and addresses, the
usage figures, and any security hole that is still open. Those go in the chat.

## Commands

```bash
python3 scripts/routines.py due                     # today; --today 2027-02-15 for another day
python3 scripts/routines.py list                    # every routine, its last run and its next
python3 scripts/routines.py calendar --days 31      # the month ahead, without the daily ones
python3 scripts/routines.py show feedback
python3 scripts/routines.py record jobs nothing --note "all sources read"
```

"Today" is Toronto's date.
