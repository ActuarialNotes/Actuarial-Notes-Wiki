# Getting exams to beta: where the work stands

Written 2026-12-24 on `claude/serene-knuth-wco12k`. The plan is `docs/content-plan.md` (§1.1a is the
beta bar, its phase table the order of work); this file holds only what isn't written there. Strike an
item here when it is done, and delete the file when none is left.

## Done on this branch

- In beta: the 23 SOA fellowship courses, PCPA, Exam 6I, and the CIA's F1PC, F2PC, F3PC, F1ILA, F2ILA, F3ILA, F1GB, F2GB, F3GB, F1RET, F2RET, F3RET and F1FIE.
- The question bank downloads one exam at a time (`quiz/src/lib/questionBanks.ts`, `questionIndex.ts`,
  `parsedQuestions.ts`).

## Decided

- A second agent's check is enough to verify a CIA question that carries our own translation, error
  note or solution (maintainer, 24 Dec). The text keeps its label saying no person has checked it.
- Converting new questions comes before fact checking Exam 6U.
- **Not decided:** whether to convert the CIA's Spring 2025 papers. Ask first.

## Next, in order

1. **The other CIA papers**, at most four exams at once: F2FIE and the Capstone
   (being written or checked). All are converted. Each needs its missing concept pages (many exist under another name: search before writing),
   three questions a concept (borrow through `scripts/shared_questions.json`, then write), then a fact
   check by an agent that wrote none of it. `publication_readiness.py --beta <exam>` counts what is left.
2. **Exam 6U**: fact check paused at 275 of 372. Open majors: `cas6u-2015s-q17`, `cas6u-2015s-q20`
   (a and b), `cas6u-2014f-q25`. Proposed off-syllabus: `cas6u-2015f-q20`, `cas6u-2015s-q10`. Concepts
   under three questions still need them.
3. Re-run `scripts/question_image_tones.py` (scans were added).

## Checking the CIA papers: answers to doubt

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
- F2GB Q6, F3RET Q4(d), and F1RET Q5, Q8 and Q9 (tables the converter broke or repeated, 25 Dec) were laid out by hand after conversion: don't apply a fresh
  regeneration to those files, which would undo it. The converter splits a bulleted list and a table's
  last row on F2GB Q6, and drops labels beside the table (survival 99%, EPV 101.64) on F3RET Q4(d).
- F1FIE Q1, Q7 and Q12 were also edited by hand after conversion (25 Dec): Q1(b)'s table got its empty first heading, Q7(a) and
  Q7(b) carry two notes that aren't errors (the notes sidecar only draws errors), and Q12 lost the parameters repeated from the
  answer sheet in (c) and got the paper's chart in (d) (`cia-f1fie-2025s-q12-5.png`). Don't regenerate them.
- All eight ACIA Capstone questions (`cia-acia-capstone-2025s-q1` to `-q8`) were edited by hand after conversion (25 Dec).
  Don't regenerate them.
  - Q1: a note after (d) on the unused $2,000 settlement expense (the notes sidecar only draws errors).
  - Q3: Participant 1's profile moved from part b to part a.
  - Q4: the prediction-interval task and Policyholder1's data moved from part d to part c. The R code and output of the answers
    to a to d are code blocks in the PDF's text and line breaks, in place of the pictures `cia-acia-capstone-2025s-q4-3.png` to
    `-10.png`, which nothing uses now.
  - Q5: the setup tables got their row labels, interest rates and headings from the CIA's workbook.
  - Q6: the mortality table's headings are in English, with a line on its 6%. The columns split off the answer tables of
    b, c and d(i) at the page breaks were joined back onto their rows, in the English and the French.
  - Q8: the R code and output of a(i) and b(ii) are code blocks.
  - Q2, Q4, Q6, Q7 and Q8: words split at the PDF's line ends were joined.
- F2FIE Q1, Q3, Q8 and Q11 (`cia-f2fie-2025f-q1`, `-q3`, `-q8`, `-q11`) were laid out by hand after conversion
  (25 Dec) too. Q1: the end of the sentence above the graph moved from the picture into the text, and the picture cropped.
  Q3: two workbook headings taken off the end of part a. Q8: the table of parameters in one piece in part d, and its
  picture removed. Q11: the split tables joined, and our solution to b(i) put before the participant's b(ii). Don't
  regenerate them.
- Errors in participants' answers with no note yet: F1PC Q4, Q7, Q10; F2PC Q2, Q3. F3PC Q8 prints the
  return's line names apart from their figures.
- The CIA's annuity guidance 225103e has been replaced by 226099e.
- Exam 6C Fall 2012 (37 questions, unverified): doubts on Q13d (TRIA), whether Q5, Q6 and Q31 are on the
  syllabus, and unlinked topics on Q3 and Q12.

## Browser tests

In a cloud container without the real Supabase values, six specs fail on `main` too: `collect`,
`exam-fm-project`, `exam-p-project`, `mas-i-project`, `home` ("boots the signed-out landing page") and
`quiz-history` ("Today has a Quiz history card"). Any other failure is this branch's.
