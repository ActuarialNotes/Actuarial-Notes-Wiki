---
title: Check the Jobs list
when: weekly Thu
runs: here
order: 4
---

1. Read the last seven Jobs List runs. A source that failed in most of them has changed or blocked us:
   find out which, and fix its entry in `quiz/api/_jobs/` by the limits in `docs/jobs.md`.
2. The list's size against last week's. A fall of more than a fifth needs a reason.
3. Employers with no logo: `python3 scripts/job_logos.py --missing`. Look at each new one before it is
   kept.

**Done when** every source that fails is fixed or named in the report with the reason.
