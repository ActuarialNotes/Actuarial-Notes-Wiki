---
title: Update exam fees
when: yearly 01-06, 07-06
runs: here
order: 3
---

1. Read the SOA's and the CAS's fee pages, and the CIA's.
2. Move each amount and its `checked` date together in `quiz/src/data/examFees.ts`. What the page doesn't
   print stays out.
3. In `quiz/`: `npx vitest run src/data/examFees.test.ts`.

**Done when** every fee shown was read on its own page today.
