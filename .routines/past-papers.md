---
title: Look for new past papers
when: monthly 5
runs: here
order: 4
---

1. Open each page in `scripts/question_sources.json` (`page`) and list documents posted since its
   `read` date: papers, solutions, examiners' reports, sample questions.
2. `python3 scripts/question_sources.py hash` on the sample sets: the SOA re-issues them at the same
   address.
3. Transcribe new addresses into the appendices of `docs/question-sources.md`, then
   `python3 scripts/question_sources.py build` and `check`. Add a released paper to
   `quiz/src/data/pastExams.ts` too.
4. Don't convert here. Name each new paper, its exam and its question count, and recommend which to
   convert next with `soa-exam-converter` or `cas-exam-converter`.

**Done when** every source page was read this month and the new papers are listed.
