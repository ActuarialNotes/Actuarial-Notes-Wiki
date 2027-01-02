---
title: Update the usage report
when: daily
runs: here
order: 3
needs: GA4, Supabase, USAGE_REPORT_CONFIG
---

Follow *Daily routine* in `docs/usage-report.md` from start to finish. The published page is private, and
so are its figures: nothing from it goes in a commit or the log.

If `USAGE_REPORT_CONFIG` isn't set, record the run `blocked` with that reason and go on. It is set once,
by the maintainer, on the cloud environment (*Configuration* in that doc).

**Done when** the page is republished at the same link and the report names what moved, in two or three
lines.
