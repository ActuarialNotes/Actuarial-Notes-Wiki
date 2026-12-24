# Getting exams to beta: where the work stands

Written 2026-12-24 on `claude/serene-knuth-wco12k`. The plan is `docs/content-plan.md` (§1.1a is the
beta bar, its phase table the order of work); this file holds only what isn't written there. Strike an
item here when it is done, and delete the file when none is left.

## Done on this branch

- In beta: the 23 SOA fellowship courses, PCPA, Exam 6I, and the CIA's F1PC, F2PC, F3PC, F1ILA, F2ILA, F3ILA, F1GB, F2GB and F3GB.
- The question bank downloads one exam at a time (`quiz/src/lib/questionBanks.ts`, `questionIndex.ts`,
  `parsedQuestions.ts`).

## Decided

- A second agent's check is enough to verify a CIA question that carries our own translation, error
  note or solution (maintainer, 24 Dec). The text keeps its label saying no person has checked it.
- Converting new questions comes before fact checking Exam 6U.
- **Not decided:** whether to convert the CIA's Spring 2025 papers. Ask first.

## Where it was paused (24 Dec 2026)

- **F3RET** passes B1 to B6 and is written and fact checked. It has not been promoted. Do that next.
- **F1RET** is written. Its CIA paper, concept pages and exam page still need the fact check, by an
  agent that didn't write them. So do the borrowed questions' fit reads: the check of 001 to 050 is
  recorded, but it was stopped before it reported.
- **F2RET** (10 questions) and **F1FIE** (7 questions) are only started. Four F1FIE concept pages
  (Feynman-Kac Theorem, Foreign Exchange Market, Jensen's Inequality, Security (Finance)) were saved
  as their author was stopped; read them before relying on them.
- F1GB, F2GB and F3GB are in beta, but their questions haven't been opened in the app yet. Build with
  the browser tests' environment variables first: without them the app draws a blank page.

## Next, in order

1. **The other CIA papers**, at most four exams at once: F3RET, F1RET, F2RET and F1FIE
   (being written or checked), then F2FIE and the Capstone. All are converted. Each needs its missing concept pages (many exist under another name: search before writing),
   three questions a concept (borrow through `scripts/shared_questions.json`, then write), then a fact
   check by an agent that wrote none of it. `publication_readiness.py --beta <exam>` counts what is left.
2. **Exam 6U**: fact check paused at 275 of 372. Open majors: `cas6u-2015s-q17`, `cas6u-2015s-q20`
   (a and b), `cas6u-2014f-q25`. Proposed off-syllabus: `cas6u-2015f-q20`, `cas6u-2015s-q10`. Concepts
   under three questions still need them.
3. Re-run `scripts/question_image_tones.py` (scans were added).

## Checking the CIA papers: answers to doubt

F1RET 4e, 6c, 7c, 7d(i), 9d. F2RET 1a, 1d(ii), 7c(i), 7d, 8c(ii). F3RET 1c, 4e(i), 6d(ii), 7a.
Capstone 1e(ii), 2a, 2e(ii), 3a, 4b(ii), 7d. F2FIE 1a, 1c, 2b, 8d.

## For a person to read

- Every concept page this branch adds (`git diff --name-only --diff-filter=A origin/main -- Concepts`;
  run it before merging).
- Our own solutions: `ila101-2025nov-q6` (b), `ila201u-2026mar-q2` (a), `inv101-qfipm-2024f-q5` (c),
  `inv101-qfipm-2024f-q8` (c), `inv101-qfipm-2023f-q4` (a to c), INV 201's Spring 2022 question 12 (a),
  `cas6i-sample-57`'s two reasons, and the CIA answers labelled *Solution by Actuarial Notes*.
- Judgment answers: `cp321-an-026` (c), `cp321-an-028` (b). `f3pc-an-102` and `f3pc-an-103` were
  verified with less certainty than the rest.
- Alberta's Act wouldn't load, so its section numbers rest on the AIRB's guideline.

## Smaller open items

- Links on Capital Measures and Solvency Standard reading "required capital" open Capital Required,
  which covers only Canada's MCT.
- Stale fact checks: Capital Available, Capital Required, Return on Capital, Insurance Market
  Imperfections, Risk-Adjusted Performance, Risk-Adjusted Pricing, Strategic Management Process.
- Exam 9: 157 answerability quotes have moved; `cas7-2015-q29:r1` is on no page in reach.
- F1PC Q8(c): the participant's ULAE column, typed beside the question's table, is not shown
  (`FILLED_ABOVE` in `cia_extract.py`). F1PC is read by the older reader and is verified, so fixing it
  means checking Q8 again.
- F2GB Q6 and F3RET Q4(d) were laid out by hand after conversion (23 Dec): don't apply a fresh
  regeneration to either file, which would undo it. The converter splits a bulleted list and a table's
  last row on the first, and drops labels beside the table (survival 99%, EPV 101.64) on the second.
- Errors in participants' answers with no note yet: F1PC Q4, Q7, Q10; F2PC Q2, Q3. F3PC Q8 prints the
  return's line names apart from their figures.
- The CIA's annuity guidance 225103e has been replaced by 226099e.
- Exam 6C Fall 2012 (37 questions, unverified): doubts on Q13d (TRIA), whether Q5, Q6 and Q31 are on the
  syllabus, and unlinked topics on Q3 and Q12.

## Browser tests

In a cloud container without the real Supabase values, six specs fail on `main` too: `collect`,
`exam-fm-project`, `exam-p-project`, `mas-i-project`, `home` ("boots the signed-out landing page") and
`quiz-history` ("Today has a Quiz history card"). Any other failure is this branch's.
