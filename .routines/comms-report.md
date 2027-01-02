---
title: Review the emails sent
when: monthly 14
runs: here
order: 5
needs: Supabase, Gmail, USAGE_REPORT_CONFIG
---

Follow `docs/communications-report.md`. Read the sending mailbox, and send nothing.

Then look at the newest copy of each email as a reader sees it: the links open, the name and dates are
right, and the way to stop receiving it works.

If `USAGE_REPORT_CONFIG` isn't set, record the run `blocked` with that reason.

**Done when** the report says how many of each email went out, and what was wrong with any of them.
