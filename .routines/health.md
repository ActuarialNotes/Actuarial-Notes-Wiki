---
title: Check that everything is running
when: daily
runs: here
order: 1
needs: Supabase
---

1. CI on `main`: `gh api 'repos/ActuarialNotes/Actuarial-Notes-Wiki/actions/runs?branch=main&per_page=40'`.
   Read the newest finished run of each workflow. A cancelled run was replaced by a later push, so it
   says nothing. For a failure, read the failed job's log and find the cause.
2. The nightly jobs ran: Jobs List, Listen recordings and Podcast segments each have a run from the
   last day, and it passed.
3. The site answers: `/`, `/sitemap.xml`, `/updates`, `/api/jobs-feed` and one exam page on
   `https://quiz.actuarialnotes.com` return 200, and the newest commit on `main` has a successful
   Vercel status.
4. The two email jobs ran: in Supabase, `cron.job_run_details` for the last day has 24
   `daily-plan-email-hourly` rows and one `exam-countdown-email-daily`, all `succeeded`.
5. Fix a failure whose cause is clear and small, with the test that shows it, on today's branch.
   Never skip or loosen a test. Anything larger goes in the report with its cause.

**Done when** each of the four is green, or its cause is known and it is fixed or in the report.
