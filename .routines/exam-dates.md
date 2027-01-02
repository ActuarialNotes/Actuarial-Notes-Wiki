---
title: Check exam dates and registration
when: weekly Tue
runs: here
order: 2
---

1. Read the publishers' own pages: the SOA's exam schedule and results schedule, the CAS's exam schedule,
   registration notices and PCPA page, and the CIA's exam pages. The addresses are the `sources` in
   `quiz/src/data/examSittingDetails.ts`.
2. Compare them with `quiz/src/data/examSittings.ts` and `examSittingDetails.ts`: windows, registration
   opening and closing, refund deadlines, results dates. Look first for what the files leave blank,
   such as the CAS's 2027 registration deadlines.
3. Transcribe what changed, with its source. A date the publisher hasn't printed stays blank. Where two of
   a publisher's pages disagree, keep both facts in a note, as the files already do.
4. In `quiz/`: `npx vitest run src/data/examSittings.test.ts src/data/examSittingDetails.test.ts`.

**Done when** both files match the publishers' pages, or the report names what couldn't be read.
A changed date moves the routines tied to sittings on its own.
