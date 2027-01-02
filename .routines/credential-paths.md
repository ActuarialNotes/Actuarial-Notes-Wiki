---
title: Check what each credential requires
when: yearly 06-15
runs: session
order: 4
---

1. Read the SOA's, CAS's and CIA's requirements pages, their waiver and credit tables, and changes announced
   for next year.
2. Compare with `quiz/src/data/tracks.ts`, `credentialPaths.ts`, `examCredits.ts` and `retiredExams.ts`.
3. `python3 scripts/cia_programs.py --check`, for the CIA's accredited programs.
4. Transcribe what changed, with its source, and run those files' tests.

**Done when** a pull request is open, or all three bodies' pages match the app.
