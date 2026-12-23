# Handoff: getting exams to beta (written 2026-12-22)

Branch `claude/inspiring-darwin-k3vjuk`, pushed, no pull request opened. Nothing is running. The
last session's scratch files are gone; everything needed is in the repo or rebuilt as described here.

## What was asked for

- As many exams as possible at **beta**: every concept covered in the study material, and enough
  questions on each concept to reach Level 3. The full bar is content plan §1.1a.
- Every exam needs questions, PCPA included.
- Latest direction: **"pause on the 6U fact checking and instead prioritize converting new questions
  to get as much exam coverage as possible"**.
- The maintainer's standing preference: in Claude Code, always create an artifact that demos how the
  proposed solution will look and work.

## Where it stands

- **The SOA's curated sets are converted for all 23 FSA courses: 1,325 questions.** Counts per
  course, the concepts still short of three questions, and what was left out are in
  `docs/question-sources.md`, Step 3. All are `unverified`; all 23 courses are still `development`.
  None can go to beta yet: the banks need a fact check, the exam pages are stale, and most courses
  have concepts with too few questions or no written page.
- **Exam 6U**: all fourteen papers converted. 372 served: 275 verified, 10 in review, 87 unverified
  (Spring 2014 27, Fall 2013 29, Fall 2012 31). Paused.

## Known problems in the new questions

1. **38 questions link a case study that no longer opens** (CFE 101, CFE 201, CP 311 and the GH
   courses, 2020 and 2021 sittings; 12 addresses return 404 at soa.org). The other 24 addresses
   opened on 22 Dec, after a dead cache segment was removed from them. The current course case
   studies (`soa-cfe-101-case-study-pdf`, `soa-cfe-201-…`, `soa-cp-311-…` in
   `scripts/question_sources.json`) name the same companies, but whether their figures match the
   2020–21 editions wasn't checked. The Wayback Machine answered 429, so it wasn't searched.
   Find the dead ones with:
   `grep -lE "2020/fall/exams/edu-2020-fall|2021/(fall|spring)/exams/(fall|spring)-2021-exam" questions/exam-{cfe,cp,gh}-*/*.md`
2. **Not looked at in the app.** The screenshot attempt failed for want of `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` at build time (dummy values may do). The new pictures are linked from `main` on GitHub, so
   they show in the app only after a merge; a local look has to serve them from the checkout.
3. **Conversion faults seen but not fixed**: CP-341 `ilalpm-2022s-q7` a (answer inside the prompt),
   `2022s-q6` a (no solution), `2024s-q2` b (quotes missing), `2023s-q3` (three cases missing; the
   ILA-101 copy has them); ILA-201I `2022f-q11`; ILA-201U `2020f-q8`; GH-301 `ghspc-2021s-q1` c,
   `ghrm-2024s-q4` b; RET-101 `retda-2023f-q1` a and `q6` a; RET-201 `retfrc-2024f-q8`; INV-101
   `qfipm-2022s-q10`, `ilalam-2023f-q4`. Some may have been mended by later extractor changes.
   Tables whose heading cells were scrambled turned up in the samples read too.
4. **Every reader's question download grew**: the one question chunk is now 26 MB, 6.6 MB
   compressed, because the app loads all banks together. First paint is unaffected (402 kB of a
   900 kB budget). Loading one exam's bank at a time would fix it; the maintainer hasn't been asked.

## The conversion check (fixed and rerun 2026-12-23 on all 23 banks)

`python3 scripts/fsa_compare.py [--course GI-101] [--id <question>]` compares each FSA question and
solution with the SOA's PDFs, both ways, through a reader of its own (`pdftotext -layout`, Tesseract
for the pictures the vault shows, the workbook's cells), so the converter isn't checked against
itself. It writes leads, not findings, and touches no question file and no `verification:` block. It
needs the PDFs in the source cache and takes a few minutes for all courses. Tests: `scripts/test_fsa_compare.py`.

**It is not proof.** With faults put into 14 questions a bank, it reported 252 of 322 deleted
paragraphs (78%), 150 of 177 changed numbers (85%) and 181 of 223 swapped answers (81%). What it
can't settle is formulas and pictures.

997 of 1325 questions have nothing to look at (900 of 1315 before the fixes). "Pictures only" means the
PDF has words that are probably inside a picture the vault shows, which OCR couldn't confirm.

| Course | Questions | Nothing to look at | Pictures only | To look at |
|---|---|---|---|---|
| CFE-101 | 49 | 41 | 4 | 4 |
| CFE-201 | 54 | 38 | 2 | 14 |
| CP-311 | 25 | 21 | 1 | 3 |
| CP-312 | 25 | 11 | 1 | 13 |
| CP-321 | 57 | 34 | 2 | 21 |
| CP-341 | 18 | 16 | 0 | 2 |
| CP-351 | 43 | 36 | 2 | 5 |
| GH-101 | 55 | 40 | 4 | 11 |
| GH-201C | 61 | 46 | 4 | 11 |
| GH-201U | 67 | 60 | 2 | 5 |
| GH-301 | 57 | 45 | 3 | 9 |
| GI-101 | 107 | 83 | 4 | 20 |
| GI-201 | 42 | 36 | 0 | 6 |
| GI-301 | 106 | 80 | 6 | 20 |
| GI-302 | 88 | 71 | 1 | 16 |
| ILA-101 | 63 | 33 | 2 | 28 |
| ILA-201I | 57 | 35 | 1 | 21 |
| ILA-201U | 46 | 21 | 3 | 22 |
| INV-101 | 95 | 83 | 4 | 8 |
| INV-201 | 50 | 39 | 10 | 1 |
| RET-101 | 44 | 40 | 0 | 4 |
| RET-201 | 71 | 55 | 1 | 15 |
| RET-301 | 45 | 33 | 7 | 5 |

Fixed in `scripts/fsa_extract.py` and `scripts/fsa_write.py`, with regression tests in
`scripts/test_fsa_extract.py`:

- **Ten questions added**: CFE-101 ERM Fall 2022 Q1 and Q2, GI-101 GIRR Fall 2020 Q2 and Fall 2021 Q6, ILA-101
  LPM Fall 2021 Q6 and Q9, RET-201 RETDAC/U Fall 2024 Q10, and three the SOA files under a second outcome with
  parts of their own: `cp351-qfiirm-2023f-q1-2`, `cp351-qfiirm-2023f-q7-2`, `inv101-ilalam-2023f-q4-2`.
- **Answers that were missing or under the wrong part**: a solution lettered otherwise than its question, a
  first answer printed with no letter, a filled-in table under "Question:", a lone "(i)" taken for a part.
  Several files had said the SOA published no model solution when it had.
- **Lost text**: INV-101's opening comments, and the first sentence of about 20 questions whose point total
  is struck through and reprinted ("(8 4 points)").
- **Text that didn't belong**: the question printed again at the start of an answer, page numbers, footers,
  tables of contents.
- **"No longer on this exam"** is now said only where the SOA's PDF says so. The 18 questions with a part
  dropped on the tagger's judgment say "we didn't find it in this exam's learning outcomes".

Left:

- 264 questions still have leads. All eight flagged `part` were read and are right in the files. Most of
  the `missing` ones were read and are source lines or table text. Most of `number`, `dropped?`, `repeat` and
  the solutions' `picture?` are unread.
- `gi101-girr-2021f-q6`'s leads are false: the SOA prints Spring 2021 Q14 under its title too, and that is in the
  bank as `gi101-girr-2021s-q14`.
- `inv101-qfipm-2023f-q4` and `inv101-qfipm-2024f-q8` (c) are answered in an Excel file the SOA doesn't publish
  with the set, and `inv101-qfipm-2024f-q5` (c) has no answer in the PDF.
- `cfe101-erm-2022f-q2` (a)(ii) refers to Excel, and only the question's tabs are linked.

## Checks at the last commit

`verify_check.py`, `question_lint.py`, `validate_content.py`, `syllabus_lint.py`, `--hold`, the
Python unit tests, `tsc`, the build and `npm run size` pass. The last full vitest run had two
failures: `numericCheckVault` (since given a separate floor for these banks, and passing) and
`jobMedia.test.ts`, which failed before this work. The full suite wasn't run again after that, and
e2e wasn't run at all.

## What's next, in the maintainer's order

1. The other published questions not converted yet, most new coverage first:
   - 14 more solved CIA papers (`scripts/cia_extract.py`; Step 4), participants' answers labelled as such.
   - The FSA courses' new-code sittings: November 2025, March 2026, July 2026 (D33; Step 3, pass 2).
   - The CAS's workbooks: Exam 6I's three samples (about 65 questions), practice items for Exams 5,
     6C, 7, 8 and 9, and Exam 6C's Fall 2012 paper.
2. Concepts still under three questions: borrow between exams (D54, C24: decided, not built), then
   write what no publisher has. PCPA needs a whole bank (C6).
3. Fact checks, by a different agent from the converter, one source set at a time. These banks'
   papers are listed by `verify_paper.py list` under course and old exam, `Exam CFE-101 (ERM)`,
   but **`verify_paper.py build` fails on them** (tried 22 Dec, CFE-101 Spring 2024: "no questions
   segmented"): it reads a curated PDF with `pdf_extract.py`, not `fsa_extract.py`. Fix that first.
4. The demo artifact, "Beta exam plan", https://claude.ai/artifact/H4FzfPMvjX2HfHfXXUzb4x (private),
   is out of date: it has 6U at 128 verified and none of the FSA banks. Update it with the counts
   and a sample converted question.

Decisions already made: D33 to D37 in `docs/question-sources.md`, D53 and D54 in the roadmap.

## Re-running the FSA converter

`python3 scripts/fsa_extract.py --all --out <dir>` writes the records (the PDFs are fetched and
read the first time, about five minutes; after that under a minute), then
`python3 scripts/fsa_write.py --records <dir> --course GI-101` writes a bank from the committed
tags in `scripts/fsa_tags/`, then `verify_check.py --sync`. It overwrites that bank's files, so
once a bank has been fact checked or hand-corrected, edit the files instead. Changing
`fsa_layout.py` forces the slow re-read. Run at most four courses at once.

## Working rules found the hard way

- Nothing a publisher prints is retyped by a model; a new file stays `unverified`.
- After any extractor change, read a random sample of files. Two faults that every lint passed
  (sub-parts filed under the next part, and the question repeated at the top of its answer) were
  found only that way.
- Open a sample of every kind of link before calling a batch done.
- Two estimates of the 6U fact check's cost were too low.

## Appendix A. The brief for one Exam 6U fact-check packet

Majors open when it was paused: `2015s-q17`, `2015s-q20` a and b, `2014f-q25`. Proposed as off the
syllabus: `2015f-q20`, `2015s-q10`. The 6U exam page needs re-transcribing to the Spring 2027 outline
(sha256 `6995f76c…`; the manifest still pins `ced4223b…`). Packets have to be rebuilt first
(`scripts/verify_paper.py`), and the scratch paths below replaced.


Repo: /home/user/Actuarial-Notes-Wiki. Your prompt names the paper code (e.g. 2015f). Files: questions/exam-6u/cas6u-<code>-q*.md. The packet is built at /tmp/verify-sources/packets/exam-6u-<code>/ (packet.md, blind/, source/): don't rebuild it. The only edits since it was built are blank lines.

Read first: docs/verification.md; docs/verification-plan.md §5; docs/content-plan.md §1.2 rules 1, 8, 9; the paragraph on your paper under "Fall 2015, Spring 2015, Fall 2014 and Spring 2014" or "Fall 2013 and Fall 2012" in docs/question-sources.md (its slips are leads); and .verify/_runs/2026-12-22T20-27Z-8a52.md, a finished packet.

Rules
- Recompute from blind/<n>.md before opening source/<n>.md, for every question.
- Publisher text is transcribed, never improved. Restore it only from the page image or text layer. Mark a publisher's slip ` (as printed)`. If a sample answer or the report is itself wrong, keep the text and record a finding with the proposed note; a different agent adds it.
- A rule changed since the paper: record a finding proposing a `> [!trap]` card. Reuse the wording already on verified questions: RBC charges cas6u-2017f-q17, 2017f-q18, 2018s-q18; tax act 2017s-q21, 2017f-q21, 2016f-q19; Schedule F 2017s-q14, 2016s-q14; Qualified Actuary 2016f-q22; terrorism program 2016f-q6; reinsurance RBC charge 2016s-q26; IRIS ranges 2016s-q17; other actuary's credential 2016s-q20. Retroactive reinsurance under GAAP: 2017f-q12.
- Descriptive answers matter as much as numbers. Where a sample states a checkable fact (a statute, date, percentage, who does what), check it against a syllabus reading in the cache or free online, not only the CAS report. Say which you couldn't.
- Syllabus in force: https://www.casact.org/sites/default/files/2026-03/Exam_6U_CO_2026_Fall.pdf now serves the SPRING 2027 outline (Exam_6U_CO_2027_S v01 2026_10_27, sha256 6995f76c…, cached). Propose off_syllabus as a finding; don't set it.
- Known converter faults to look for: bullets collapsed on one line, a heading after a list absorbed into its last bullet, two-column working scrambled, nested bullets flattened, bullets cut at page breaks, a report line that is only "part b." dropped, line-end hyphens lost, text filed under the wrong part.
- A file with an open major is in_review; a critical makes it disputed. Record the whole packet with `verify_record.py batch` under your own run id, transcription fixes `applied` and resolved in the same batch; then write the .verify/_runs summary.
- Other agents are checking other papers in this checkout. Touch only your paper's files, their logs and your run file. Do NOT git commit, push, stash, checkout or run `verify_check.py --sync`. Scratch: /tmp/claude-0/s/586563487229/scratchpad/<code>/. Keep each command under a minute. No model name in any file.
- Finish with scripts/question_lint.py and scripts/validate_content.py on your files.

Final report, under 350 words: verified / in_review / disputed counts; each open finding in one line (exact wording stays in the log); any proposed off_syllabus; converter faults seen; what you could not check.

## Appendix B. How the concept tags were judged

Sheets come from `fsa_write.py --sheet`; paths below are the old scratch folder.

You judge tags for already-converted SOA fellowship questions. You write ONE JSON file per course and nothing else. Don't edit the repository, don't spawn agents, don't run git.

Input, per course: `/tmp/claude-0/s/586563487229/scratchpad/fsa/rec/sheets/<COURSE>.md`
- first half: every learning outcome (code: words → the concepts the exam page links there; `*` = that concept's page isn't written yet, which is fine to tag)
- second half: each question in brief, `@ <id> | outcomes <codes the SOA filed it under>`. Codes are sometimes only the objective number.
The question in full (with its solution) is `/tmp/claude-0/s/586563487229/scratchpad/fsa/out/<COURSE>/<id>.md`; open one only when the brief can't settle a tag.

Output: `/tmp/claude-0/s/586563487229/scratchpad/fsa/rec/tags/<COURSE>.json`, an object with every id in the sheet:
```
{"gi101-girr-2021f-q6": {"topic": "Bornhuetter-Ferguson Method", "concepts": ["Bornhuetter-Ferguson Method", "IBNR"], "code": "3g", "difficulty": "medium"}}
```
- `topic`: the ONE concept the question mainly tests. It must be spelled exactly as a concept in the sheet's outcome lines (without the `*`). It must also be the first entry of `concepts`.
- `concepts`: 1 to 5 concepts the question really tests (a candidate who gets it right has shown they know them). Read the parts: a question with parts on different things gets each part's concept. Not everything it mentions. Exact spellings from the sheet; if a part plainly tests an existing concept page not in the sheet, you may use it when `/home/user/Actuarial-Notes-Wiki/Concepts/<Name>.md` exists, never as the topic unless nothing in the sheet fits.
- Spread matters: every concept on the exam needs at least three questions, so when a question genuinely tests a less common concept, make that the topic or include it rather than defaulting to a broad one ("Reserve", "Ratemaking"). Never stretch: a tag must be true.
- `code`: the outcome line that fits best, a code from the sheet, one of the question's own outcomes when they have a letter.
- `difficulty`: easy = recall/list/one-step; medium = explain, compare, multi-step standard calculation; hard = long multi-part calculation, critique or recommendation requiring synthesis. Judge the whole question.
- If a lettered part tests something plainly NOT on this course (no outcome line covers it), add `"drop": ["c"]`. Rare; only when sure.
- If a question can't be answered as converted (its table or data is missing with no workbook or case-study link in the full file), add `"skip": "<why>"`. Rare; check the full file first.

Work through the questions in batches, writing the JSON with small python scripts (one dict literal per batch), then validate: every id present, topic first in concepts, each concept in the sheet or a real page, code in the sheet. Print coverage at the end (sheet concepts with fewer than 3 tagged questions) and take one second look for questions that truly test those.

Final message, under 150 words: per course, questions tagged, skipped/dropped with why, concepts still under three, and any conversion faults you noticed (id + what), nothing else.
