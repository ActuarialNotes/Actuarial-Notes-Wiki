# Question sources and the conversion plan

**Read 2026-11-28.** What every examining body publishes, free and on its own site, that could
become a question bank for an exam the vault has none for, and the order to convert it in. This
is content-plan item **C22** (`docs/content-plan.md` §3.5); the inventories it rests on are
Appendices A to D, kept as the research wrote them.

Every address in the appendices was transcribed from the publisher's own page on the date above,
never built from a filename pattern. A source is listed only where the body that owns it hosts
it free of charge. Commercial question banks and file-sharing copies are out, under content-plan
rule §1.2.

## 1. What was found

Sixty-six exams and requirements have no bank. Published questions exist for 42 of them: Exams 6U, 6I and 6T, the 23 FSA courses, and 16 of the CIA's exams.

| Exam(s) | What is published | Size | Shape |
|---|---|---:|---|
| **Exam 6U** | 14 sittings, Fall 2012 to Fall 2019, each one PDF: the booklet, then *Sample Answers and Examiner's Report* (A §1) | 376 questions | The 6C papers' shape. The booklet is a scan with no text layer in 13 of 14 |
| **Exam 6I** | Three CAS workbooks: a 26-question *6I Sample Exam* with solutions, 5 IFRS 17 samples, 5 launch samples. A 29-question IFRS 17 set is linked from the 6C page (A §2) | up to 65, before overlap | `.xlsx`, one sheet a question |
| **The 23 FSA courses** | (a) *Curated Past Exam Items*, one set a course: old FSA questions from Fall 2020 to Fall 2024 that the SOA sorted under the new learning objectives, with solutions. (b) Three released sittings under the new codes: November 2025 (22 courses), March 2026 (23), July 2026 (18) (B §3) | about 1,430 placements in (a); 63 papers in (b), about 11 questions each | PDF questions and solutions with a text layer; the answers are worked in Excel workbooks |
| **CIA: Capstone, F1, F2, F3** in five tracks | 27 papers: the Capstone twice, each F1 and F2 twice, each F3 once (C Part A) | about 270 questions, if each runs like F1PC's 10 | PDF with a text layer, English and French published separately. No examiner's report: the "sample solutions" are candidates' own passing answers, unedited |
| **Exam 6T** | The Actuarial Institute of Chinese Taipei posts all 48 papers of 6GA3 and 6GB3 with answers, 2015 to 2026 (C Part B §2) | 48 papers | Traditional Chinese |
| **PCPA** | Nothing. "Project instructions and data sets are proprietary to the CAS" | 0 | |
| **Course on Professionalism, VEEs, PAF, ASF, DMAC, FAC, APC** | Nothing. None has an exam | 0 | |
| **FAP** | One example Final Assessment with a model solution (2020) | 1 project | A project, not questions |
| **CIA modules, F3BNK** | Nothing | 0 | |

**Exam 6I's samples are converted (2026-12-23): 60 questions**, `cas6i-sample-1` to `-60`, all
`unverified`: the Sample Exam's 26, the IFRS 17 set's 29 (which holds the 5 samples again) and the 5
launch samples. `scripts/cas_xlsx.py` reads the workbooks, and the tags and notes are in
`scripts/cas_xlsx_tags.json`. Questions 37 and 46 can only be answered from Canadian rules, so they
are in `exam-6c`. Eight answers carry a note about an error in the CAS's workbook.

**The CAS's 33 practice items are converted too (2026-12-23), as 31 questions**: `cas5-practice-<n>`
(8), `cas6c-` (9), `cas7-` (3), `cas8-` (5) and `cas9-` (6), each in its exam's bank and `unverified`.
Exam 5's items 3 and 8 are part b of 2 and 7. Exam 6C's item 5 part e needs its 85.5% checked against
MSA's own definition of the ratio.

Three finds for exams that already have a bank:

- **The CAS now posts retired questions from its computer-based sittings**: workbooks of
  *practice items and solutions* for Exams 5, 6C, 7, 8 and 9, taken from 2023 to 2026 sittings
  (A §6). They are the only CAS questions written to today's syllabi. The CAS says the same will
  follow for every exam, so a 6U set may appear.
- **Fall 2012 Exam 6-Canada** is linked from the CAS's Examiners' Reports page and is not in
  `exam-6c`, whose papers start at Fall 2013.
- **The SOA's past-exams page goes back only to Fall 2022.** The curated sets reach Fall 2020,
  and they are the only place the 2020 and 2021 questions are still published.

Two sources checked and ruled out: the UK Institute and Faculty of Actuaries moved its past
papers behind a member login on 15 October 2025, and the Actuaries Institute (Australia) keeps
its own for members. The Institute of Actuaries of India posts SP7, SP8 and SA3 papers openly
(C Part B §1); §4 says why they are not in the plan.

## 2. What it changes in the content plan

- **Exam 6U gets a converted bank.** Content-plan C7 called for a vault-written bank on 66
  concepts. Fourteen papers of the CAS's own questions replace that, and the vault writes only
  the residue the papers don't reach, as it did for every beta exam.
- **The FSA courses and the CIA exams can have banks at all.** Phase 4 listed them with "no
  banks" and no source.
- **A workbook reader is needed.** Every new source but 6U and the CIA's keeps questions or
  answers in `.xlsx`. The pipeline reads PDFs only (§3, step 0).

## 3. The plan

**Status, 26 Dec 2026: steps 1 to 4 are converted.** Exam 6U, the 23 FSA banks and the CIA's papers are
fact checked. 70 converted CAS questions are not: Exam 6C's 48 (Fall 2012's 37, nine practice items and two
from the 6I samples) and the practice items of Exams 5 (8), 7 (3), 8 (5) and 9 (6). Their check is on hold
at the maintainer's request (26 Dec). What else could be converted is Step 6. A step's own notes below keep the
counts of the day they were written.

Rules that carry over unchanged: nothing a publisher prints is retyped by a model
(`docs/pdf-question-pipeline.md`); a link in `data/examPdfLinks.ts` is transcribed from the
publisher's page; no bank grows by unverified files, so each paper is converted and then fact
checked as one packet before it is served (`docs/verification-plan.md`); a question that has
outlived the syllabus is `off_syllabus`, and one that moved carries `originally_exam`.

### Step 0. Tooling (before any conversion)

1. **`xlsx_extract.py`**, a sibling of `pdf_extract.py`: one workbook in, the same intermediate
   records out (a question a sheet for the CAS's files; a data and answer sheet beside a PDF
   question for the SOA's and CIA's). Cells are moved, never computed on. A question's own
   tables then open in **Open in spreadsheet** through `questionWorkbook`, which already reads
   tables mechanically.
2. **A source manifest**, `scripts/question_sources.json`: each document's URL, the page it was
   transcribed from, its sha256 and the date read, built from the appendices by script. The
   converters and `verify_sources.py` read it, so no address is typed twice.
3. **Bank wiring for each new exam** as its turn comes: the converter's prefix and bank, the
   catalogue's `bank`, `EXAM_LABEL_TO_ID`, `QUIZ_EXAMS`, `EXAM_BODIES`, the pace and practice
   exam shape (content-plan §3.1a lists them).

**Status, 28 Nov:** 2 and 3 (for 6U) are built; 1 waits, since 6U needs no workbook reader.
`python3 scripts/question_sources.py build` reads Appendices A to D into the manifest (354
documents: CAS 37, SOA 227, CIA 36, AICT 48, IAI 6) and `hash` fetched every one of them; all
354 answered, and each of the 28 file sizes the appendices print matched. It lists what it leaves out:
the Fall 2011 paper (no link) and the addresses the research elided (`…/Exam8-IQ.pdf`, the
*Answering & Grading Insights* workbooks). The new FSA sittings' workbooks and case studies were
added to Appendix B on 2026-12-22 (129 files), which makes 483 documents.
`pdf_extract.py --source <id>` and `verify_sources.py fetch <id>` take a manifest id, and both
hold the file to its sha256. Exam 6U's content outline at the address the exam page cites now
hashes `ced4223b…`, not the page's `11d626dc…`: the CAS re-saved it on 2026-11-19 under the same
version line (`v02 2026_4_2`). That is a finding for the page's next check, not a change made here.

### Step 1. Exam 6U (CAS papers)

The pilot is **Spring 2017**, the one paper whose booklet has a text layer. Then the other
thirteen, OCR'd, newest first. Fall 2012 and Fall 2013 print their reports in an older layout
(no `QUESTION n` / `TOTAL POINT VALUE` blocks) and go last, after the classifier is taught it.
The Spring 2014 addendum replaces that paper's Q18 report.

- Ids `cas6u-<year><s|f>-q<n>`, bank `exam-6u`. `bankLabelFor` binds the 6U page to it.
- Each question is read against the Fall 2026 content outline. U.S. statutory accounting and
  regulation have changed less than 6C's move to IFRS 17 did, so expect a smaller off-syllabus
  share than 6C's 73 of 394; the count is known only after the read.
- Two things owed first, both already in the content plan: 6U's links read for country
  (the DISC campaign's lesson, content-plan Appendix A.2), and its objective codes reconciled with its numbering.
- Then vault-written questions for the concepts no paper reaches, and `--check 6u` for beta.

**The pilot, 28 Nov.** Spring 2017 is converted: 27 questions, 73.5 points (the cover's total),
`questions/exam-6u/cas6u-2017s-q1`–`q27`, unverified. One is `off_syllabus`: Q1, on usage-based
insurance, whose reading (the NAIC CIPR telematics paper) the Fall 2026 outline no longer lists.
Two stay on the syllabus with a stale premise for the fact check to weigh: Q21 (the company's own
payment pattern for tax discounting, an election the 2017 tax act repealed) and Q14 (the
provision for reinsurance before the 2019 Schedule F revision). The extractor learned three
things from it, each general: a ruled table's cells are read from the page's words, so their
word gaps and thousands commas survive; the booklet ends at `END OF EXAMINATION`; and Word's
second-level `o` bullet becomes a nested item. What was still left was fixed by hand, 19 edits
and 5 rewritten explanations, each listed in the pilot's report to the maintainer.

The maintainer accepted the defaults for D32 to D37 on 29 Nov, and with them the pilot. Q14 and
Q21 now carry a warning above the explanation, as a `[!trap]` card like a concept page's (the
paper predates the NAIC's 2019 revisions and the 2017 tax act); question explanations draw
callouts since then.

**Fall 2019, 29 Nov.** 27 questions, 69.25 points (the cover's total),
`questions/exam-6u/cas6u-2019f-q1`–`q27`, unverified. Every prompt and exhibit was transcribed
from the page images, not shipped from OCR. One is `off_syllabus`: Q1, on telematics UBI, for
the same reason as Spring 2017's Q1. Seven explanations were reorganised from a garbled text
layer (Q12, Q15, Q17, Q19, Q20, Q22, the publisher's figures throughout), and Q2's and Q25's
sample answers get back the bold and italics their "Bolded sample answers indicate…" note
refers to.

**Spring 2019, 29 Nov.** 24 questions, 67 points (the cover's total; the research's regex had
summed 66.5), `cas6u-2019s-q1`–`q24`, unverified, every prompt and exhibit transcribed from the
page images. Q1 (telematics UBI) is `off_syllabus`. The paper's Q24 says "all three accident
years" over data for two; the prompt keeps the paper's words and the answer opens on a note
quoting the examiner's report, which treats it as two. Explanations rebuilt from a garbled text
layer: Q11a (eleven samples, each reason once), Q12a (the accepted variants listed), Q13c (the
RBC square root and its exponents), Q15 (the R5 working as a table), Q18 and Q24a; Q24a's report
gets back its exponents. Open for the fact check: Q8b's NFIP subsidies (pre-FIRM, grandfathering)
predate FEMA's Risk Rating 2.0, and the vault has no page to cite for the change yet, so no
warning is written.

**Fall 2019's fact check, 29 Nov** (`.verify/_runs/2026-11-29T09-38Z-3b0f.md`): 25 verified,
2 left open and both since resolved by the maintainer. No exhibit figure, prompt word or keyed
figure was wrong; the faults were text broken at the report's line ends (a lost hyphen, merged
lines) and one rebuilt explanation that dropped a definition. Q12a now uses the report's
Sample 2, since Sample 1 subtracts 132 where the table says 133; Q8c carries a warning that
FEMA dropped the non-compete clause from FY2019 (Horn & Webel 2023, pp.15-17). Two changes for
the papers after it: a line-break check (lost hyphens, two lines of working on one) runs before
a paper is written, and a rebuilt explanation keeps the report's alternative samples and
follows one whose arithmetic closes.

**Fall 2018, 29 Nov.** 26 questions, 69.5 points (the cover's), `cas6u-2018f-q1`–`q26`,
unverified, every prompt and exhibit transcribed from the page images. None is off the
syllabus; Q20 (Solvency II technical provisions and ORSA) stays on it as Spring 2017's
Solvency II question did, for the fact check to confirm. Rebuilt: Q13a (all ten sample
measures, each triangle restored), Q16 (the IRIS 7 working as a table, both samples) and Q18a
(the RBC square root). The line-break check restored three hyphens the report's text layer
lost (slow-paying, non-slow, going-concern). Open for the fact check: Q6b's NFIP subsidies, the
same Risk Rating 2.0 question as Spring 2019's Q8b.

**Fall 2018's fact check, 29 Nov** (`.verify/_runs/2026-11-29T10-16Z-1ef8.md`): 22 verified, 4
in review and since resolved by the maintainer (notes on the report's slips in Q13, Q16 and
Q17, a warning on Q18's RBC formula, which has since gained Rcat and a 3% operational risk
charge). No figure was wrong; Q6b's subsidies stand (Horn & Webel 2023, p.14: Risk Rating 2.0
"will not eliminate the three categories"), and Q20's Solvency II is on the Fall 2026 outline
(Odomirok ch. 25). Its faults came from the converter, which was then fixed: "Sample" dropped
from "Sample Responses …", a report with a blank heading row filed under the last part, bold
unique responses and italic variations flattened, a spanning header set loose above its table.
`question_linebreaks.py` now runs before a paper is written.

**Spring 2018, 29 Nov.** 27 questions, 71 points (the cover's), `cas6u-2018s-q1`–`q27`,
unverified. Its report heads questions `QUESTION: SPRING 2018 EXAM 6U, QUESTION 1` (and once
without the colon), which the extractor now reads. Rebuilt: Q10a, Q15a and Q16 a–b; Q15a's
"– 17.3" (for .173) and Q16b's "(1-1948%)" (for 19.48%) are the report's own and carry a note.
Kept as printed for the fact check: the booklet's "Graham-Leach-Bliley" (Q5) and Q27's total
liabilities of 2,160, which its lines do not sum to. Next: Fall 2017.

**The three spring papers' fact checks and the clean-up, 29 Nov.** Spring 2017, 2018 and 2019
were checked as packets (`.verify/_runs/2026-11-29T11-1*`), their open items resolved by the
maintainer, and every edited question checked again: all 131 Exam 6U questions are verified.
Spring 2017 Q11 had lost a booklet line, which the packet's one-way stem diff missed; a reverse
check of the other four papers found nothing more. The converter had kept two samples a part,
so 155 of the report's samples were missing from 36 questions; they are restored, read off the
report. What the checks taught the tooling is built: the two-way stem diff, every sample kept,
the line-break, equation and split-table checks (`docs/pdf-question-pipeline.md`). Those checks
then swept the Exam 5, 6C, 7, 8, 9 and MAS banks: 37 questions were fixed for formatting and
rechecked on the changed lines.

**Fall 2017, 29 Nov.** 28 questions, 70 points (the cover's), `cas6u-2017f-q1`–`q28`, unverified,
every prompt and exhibit transcribed from the page images. Q2 (telematics UBI) is `off_syllabus`,
as on the other papers. The new converter's checks ran before the paper was written; what they
named was read against the report pages: Q11's case-reserve triangle, Q14's and Q22's tables and
Q27's triangles rebuilt, run-on working split (Q9, Q21, Q27), lost hyphens restored
(credit-based, low-income, going-concern, long-tailed), every sample kept. Slips kept as printed
for the fact check: Q15b Sample 1 calls an IRIS 2 of 347% "less than 300%", Sample 2 writes
1.65% for 165%; Q16a's Company B IRIS 2 omits the /2,400; Q16's report says each company "is in a
better financial condition" in the part asking why it is the greater concern; Q21's Sample 3
uses 72-47 and 233 for the exhibit's 57 and 223 (Samples 1 and 2 close at 104.99); Q22c's samples
disagree on the sign of the differences. Open for the fact check, with the earlier papers'
warnings as precedent: Q17's RBC (before Rcat and the operational risk charge), Q21's income tax
(35% rate, AMT and the dividends-received deduction, all changed by the 2017 tax act) and Q14's
Schedule F (before the 2019 revisions).

**Fall 2016 and Spring 2016, 29 Nov.** Fall 2016: 26 questions, 73.5 points; Spring 2016: 27
questions, 81.25 points (both the cover's), `cas6u-2016f-q1`–`q26` and `cas6u-2016s-q1`–`q27`,
unverified, every prompt and exhibit transcribed from the page images. None is off the syllabus.
The extractor lost two sets of samples, both restored from the report: Fall 2016 Q24 (its whole
answer, filed as a phantom part e) and Q18b (filed under part a). Also from the pages: Fall 2016
Q7's report filed under part b, Q12's six samples (the report refers to them by number, so they
keep their labels), Q11's triangle and Spring 2016 Q26's Contract #1 table. Spring 2016 Q18's
report blacks out columns (5) to (7) for AY 2001–2009 while its text layer still carries the
figures; the cells are blank, as printed. Slips kept for the fact check: Fall 2016 Q13a Sample 1
concludes "Reinsurer B" in Reinsurer A's working; Q18 Sample 2's 75 × (0.09 − 0.03) = 4.6 and
its whole-year discounting against Sample 1's half-years; Spring 2016 Q14's report and sample
disagree on the disputed amount (90K against 50,000); Q24a's held reserves (5% = 20, 10% = 25,
15% = 60); the Booklet's Q12 Part 3I prints "000" in its Prior row. Same stale premises as Fall
2017 (RBC, the 2017 tax act, Schedule F) in Fall 2016 Q16–Q17 and Q19, Spring 2016 Q14 and Q18.

**Fall 2015, Spring 2015, Fall 2014 and Spring 2014, 29 Nov.** Fall 2015: 26 questions, 77.5
points; Spring 2015: 26, 81.25; Fall 2014: 25, 81.75; Spring 2014: 27, 87 (each the cover's),
`cas6u-2015f-*`, `cas6u-2015s-*`, `cas6u-2014f-*`, `cas6u-2014s-*`, unverified, every prompt and
exhibit transcribed from the page images. None is off the syllabus. The converter's faults on
these papers, each fixed by hand against the report pages: the report's running header leaking
into Fall 2015's text; stray `(BY PART, AS APPLICABLE)` header text (Spring 2015); a `Part a` /
`Part b` eaten at the start of a report line, which filed a report under the wrong part (Spring
2015 Q4, Q6, Q12; Spring 2014 Q10, Q11; Fall 2014 Q20); `Alternatively:` before every sample where
the report prints `Sample 1, 2 …` (the printed labels restored); Fall 2014 Q23b's figures under
the wrong years. Spring 2014 Q18 carries the CAS's addendum (`cas-6u-spring-2014-addendum`): its
two further samples, under the addendum's own title. Spring 2015 Q14's eight flattened triangles
are rebuilt. Report slips are kept as printed for the fact check, for example Spring 2015 Q13's
Sample 2 dividing by Sample 1's 73,225, Fall 2014 Q18's R5 in whole dollars, Spring 2014 Q18's
6441.35M for 641.35M and Fall 2014 Q18's booklet surplus "\$5,3000,00". 
**Fall 2013 and Fall 2012, 29 Nov: all fourteen papers are converted.** Fall 2013: 29 questions;
Fall 2012: 31; 87 points each, the cover's (`cas6u-2013f-*`, `cas6u-2012f-*`), unverified, every
prompt and exhibit transcribed from the page images. Their reports print no point values, so
every part's points are the booklet's. The extractor reads both layouts now (`1. Sample Answers`
/ `1. Examiner's Report`; `1) Sample Answer` with `Part a.` heads), but on them it still
misfiles, and each of these was put right by hand against the report pages: a part whose label
line carries text (`d. Any two of the following:`) was appended to the part before it (Fall 2013
Q16d, Q17b; most of Fall 2012's parts b to d), and a report whose lettered paragraphs open on a
bare `a.` line was filed whole under one part (Fall 2013 Q5, Q21, Q27). Fall 2013 Q11's report
prints its sample by program, each with its own a–d, and is regrouped by part; Fall 2012 Q24
and Q27 are single prompts the report answered by component and by company. Slips kept for
the fact check include Fall 2012 Q16's two totals (2459 against 2359, the 100 of policyholder
dividends) and Q20 Answer 2's 1.0815 for 1.0855.

The bank: **376 questions over the fourteen papers**, all unverified except the 131 of the
first five; four `off_syllabus` (the telematics questions). Next: the nine new papers' fact
checks, as packets by paper, and the stale premises the Fall 2017 entry lists.

**Question info** now prints a question's own paper's total from `data/casPassMarks.json`
(`paperTotalPoints` in `lib/questionSource.ts`), and nothing for a paper the CAS's tables don't
list; it used to print the pace table's points for today's paper.

Size: 14 papers. Exam 5's and 6C's papers ran at about 300k tokens each to verify; conversion
is on top of that and is mostly OCR residue.

### Step 2. The CAS's workbooks

One batch, since they share the reader:

- **Exam 6I**: the 26-question sample exam, the two five-question sets, and the 29-question
  IFRS 17 set, de-duplicated (its first three are in the smaller IFRS 17 file). Ids
  `cas6i-sample-<n>`. Sixty-odd questions is a thin bank, so the vault writes the rest, and 6I's
  27 missing or stub concept pages still stand between it and beta.
- **Exams 5, 6C, 7, 8, 9**: the practice-item workbooks into the existing banks, as undated
  questions (the CAS names a range of sittings, not one), ids `cas5-practice-<n>`. The 6C set's
  IFRS 17 questions fill the gap its 73 off-syllabus questions left.
- **Fall 2012 Exam 6-Canada** into `exam-6c` with the PDF converter: done 2026-12-23, 37 questions, `unverified`, four of them `off_syllabus`.

### Step 3. The FSA courses (SOA)

Per course, in two passes:

1. **The curated set.** It is the SOA's own answer to "which old questions still apply, and
   under which objective", already updated where the SOA could. A question keeps the sitting it
   was sat on (`originally_exam`, the old exam's name) and takes the learning objective the set
   files it under. A question the set files under two objectives is one file. A question in two
   courses' sets is one file in each bank, since a bank belongs to one exam.
2. **The new-code sittings**, November 2025 onward, as past papers on the shelf:
   `<course>-<year><month>-q<n>`.

Order: **GI 101 first** as the pilot (the largest set, 146 placements, and the vault's concept
pages and tools are strongest in general insurance), then GI 301, 302 and 201, then the tracks
by how many concept pages each already has, which `publication_readiness.py` reports.

Two things the pilot has to settle before the other 22 start:

- How much of a solution lives only in the solutions workbook. If most of a calculation
  question's answer is cells, the sample answer shown is the workbook's sheet, and the suggested
  grade reads its final figure.
- Whether the four case-study courses (CFE 101, CFE 201, CP 311, GI 302) can be served a
  question at a time, or only with the case study open beside it in the PDF reader.

**Pass 2 is done (2026-12-22): 451 questions, 62 sittings**, all `unverified`: November 2025, and
March and July 2026, every sitting the SOA has put up with its model solutions.
`scripts/fsa_sitting.py` reads a paper, its solutions and its two workbooks (`extract`, `sheet`,
`write`); the tags are in `scripts/fsa_tags/`. A question's session is the month it was sat
(`session: March`), which `lib/examSession.ts` puts in order. A part answered in the solutions
workbook prints the tab's cells for that part. About 60 parts link the workbook instead, where the tab
is too big or doesn't say which part is which. Two parts of RET-101 March 2026 Q2 are left out
(no data and no solution was published), and one of ILA-201I March 2026 Q1 (the SOA threw it out).

**Pass 1 is done for all 23 courses (2026-12-22): 1,315 questions**, all `unverified`. The Exam 6U
fact check is paused behind it at the maintainer's request (87 questions and the second check left).
Concept counts are the concepts each exam page's outcomes link, against questions in its own bank:

| Course | Questions | Concepts | With 3 or more | With 1 or 2 | With none |
|---|---:|---:|---:|---:|---:|
| CFE-101 | 47 | 45 | 24 | 14 | 7 |
| CFE-201 | 54 | 19 | 18 | 0 | 1 |
| CP-311 | 25 | 27 | 13 | 9 | 5 |
| CP-312 | 25 | 13 | 7 | 2 | 4 |
| CP-321 | 57 | 48 | 23 | 10 | 15 |
| CP-341 | 18 | 29 | 13 | 2 | 14 |
| CP-351 | 41 | 19 | 10 | 6 | 3 |
| GH-101 | 55 | 23 | 16 | 3 | 4 |
| GH-201C | 61 | 25 | 21 | 0 | 4 |
| GH-201U | 67 | 27 | 17 | 5 | 5 |
| GH-301 | 57 | 24 | 14 | 2 | 8 |
| GI-101 | 105 | 52 | 44 | 2 | 6 |
| GI-201 | 42 | 53 | 10 | 23 | 20 |
| GI-301 | 106 | 35 | 31 | 1 | 3 |
| GI-302 | 88 | 43 | 18 | 0 | 25 |
| ILA-101 | 61 | 39 | 22 | 8 | 9 |
| ILA-201I | 57 | 22 | 15 | 2 | 5 |
| ILA-201U | 46 | 30 | 13 | 6 | 11 |
| INV-101 | 94 | 30 | 24 | 5 | 1 |
| INV-201 | 50 | 74 | 23 | 22 | 29 |
| RET-101 | 44 | 40 | 24 | 10 | 6 |
| RET-201 | 70 | 27 | 17 | 7 | 3 |
| RET-301 | 45 | 24 | 13 | 6 | 5 |

How it was done, and what the pilot settled:

- `scripts/fsa_layout.py` reads the pages, `scripts/fsa_extract.py` pairs each question with its
  solution, `scripts/fsa_write.py` writes the files. No printed word is retyped. A model gave each
  question only its topic, concepts, outcome and difficulty. Where the text layer can't be rebuilt
  (typeset mathematics, some tables) the page itself is shown as a picture.
- `scripts/fsa_struck.py` lists the question parts the SOA has crossed out of a set as no longer on the
  course. The line is a drawing, so the extraction can't see it. Run it after converting a set, and take
  those parts out (23 December 2026: GH-201C, CFE-201 and INV-101 had most of them).
- **Ids** are `<course>-<old exam>-<year><s|f>-q<n>` (`gi101-girr-2021f-q2`).
- **Workbook answers.** Most solutions print their working. One that says only "see Excel" shows the
  workbook's tab as tables where it is small enough, and otherwise links the SOA's workbook.
- **Case studies** (CFE 101, CFE 201, CP 311, GI 302 and some GH and ILA questions) are served one
  question at a time, with a link to the SOA's case study for that sitting.
- **Parts the SOA marks as off the course** are left out, and the question says which.
- **Left out:** 15 questions with no published solution or no printed question (GI 302 has ten),
  10 whose question and solution don't match in the SOA's files, and those wholly off the course.

A bank does not make a course beta. Most FSA readings are commercial and unread, and the pages
sit at 3 to 4 of 8 gates. The banks can still be served to a reader who opens the course, as
any in-development exam's would be.

### Step 4. The CIA's exams

D34 is settled (its default, 29 Nov). Twenty-seven papers, English first: the two Capstone sittings, then
each track's F1, F2 and F3, property and casualty first. Ids `cia-<exam>-<year><s|f>-q<n>`. The
zips' contents were not read (only F3PC's file list was), so the first task is opening all of
them and recording which questions have a sample solution.

**Opened, 13 Dec 2026.** All 36 manifest documents were fetched and matched their sha256. Fifteen
papers come with the CIA's sample solutions: the May 2025 Capstone, F1FIE Spring 2025 (the
"June 2025" FIE zip is the same paper with no solutions), F2FIE Fall 2025, and for GB, ILA, PC
and RET the June 2025 F1, the Fall 2025 F2 and the April 2025 F3. Every 2024 sitting (the
September 2024 Capstone and the F1/F2 papers, F2's with Excel answer sheets) and F3FIE May 2025
are questions alone. They were left out until 26 Dec 2026, when the maintainer decided to include them
"just with no answer yet" (`no_solution: true`, below). The May 2025
Capstone's R data set is not published, so its data questions can't be sat as printed.

**The converter**, `scripts/cia_extract.py` (tests `scripts/test_cia_extract.py`). The other
converters read one PDF; a CIA paper is a zip of the paper (English, then French), the sample
solutions PDF, a blank candidate answer workbook and a solutions workbook. It reads the English
half of the paper through `pdf_extract.py`'s page reader, splits it into questions, lettered parts
and `i.`/`ii.` sub-parts (a sub-part stays inside its lettered part, the parser's unit), and
takes each part's printed solution. A solution that says "Please see the … tab" is filled with
that tab's cells as Excel shows them (number formats kept, nothing computed), only the cells
below the yellow answer marker that differ from the blank sheet. A table the paper leaves to the
answer workbook (F1PC Q7's claims, Q8's industry loss distribution) is placed where the paper
names its tab. A table that goes on past the answer
marker for 150 rows or more (F1ILA Q7(c)'s 1,000 scenarios) is given data: the question shows its
first ten rows and says how many there are. Each explanation opens with the CIA's own caveat that participants' answers are
unedited, in their original language (many are in French), and may be wrong; a part with none
says "No solutions deemed sufficient were available.", the CIA's words. Only the topic, the
learning objective, the difficulty and the concepts are judged, in a decisions file per paper
(`scripts/cia_decisions/<manifest id>.json`).

**Questions with no answer yet.** Converted 26 Dec 2026: the twelve papers with no solutions
(131 questions: the September 2024 Capstone, F1FIE, F1GB, F1ILA, F1PC, F1RET, F2FIE, F2GB, F2ILA,
F2PC and F2RET of Fall 2024, and F3FIE May 2025, whose bank is `exam-f3fie`) and the nine questions of
solved papers whose every part the CIA had no sufficient answer to (F1FIE Spring 2025 Q4, 5, 6, 8, 9;
F2FIE Fall 2025 Q5, 9, 10; F3GB April 2025 Q6). Each carries `no_solution: true` after its `type:`.
A part's Explanation says "No answer yet. The CIA published this paper without solutions.", or the
CIA's own sentence in a solved paper. They are read by a path of their own (`open_blocks`), so no
solved file changes. The CIA misprints three totals, kept as printed: F2ILA Q11 (heading 6 points,
parts 4), F2PC Q4 (5 and 6) and F1RET Q9(c) (part 2, sub-parts 0.5). F1PC Q7's data workbook and the
2024 Capstone's workbooks are not published, so the parts that need them can't be sat as printed.

**Translations.** Many participants answered in French. The maintainer decided (13 Dec 2026)
that each French answer is shown in English first, marked as a translation by Actuarial Notes,
with the French the CIA published kept below it in a folded *Original answer (French)* box. The
translations are kept in a sidecar, `scripts/cia_translations/<manifest id>.json`, keyed
`q<n><part>`. Each entry carries the sha256 of the French it translates and a `reviewed` flag:
the note reads "not yet checked by a person" until someone who reads French has checked it and
set the flag. A translation is dropped, with a warning, if the French it was written from
changes, or if it loses or changes a figure (every number must appear as often as in the
original, decimal commas included). This is not D35's case: the paper itself is the CIA's
English, and only the participants' answers are translated, the original beside each.
`--untranslated <file>` writes the French answers that have none yet.

**Errors in the answers.** The CIA warns that some answers hold inaccurate calculations or
content, without saying which. The maintainer asked (13 Dec 2026) for the errors to be found and
shown to students. They are kept in a second sidecar, `scripts/cia_notes/<manifest id>.json`, in
the same shape (`source_sha256` of the answer as published, `reviewed`, `errors`: one sentence a
bullet), and drawn under the answer, after its English and before the folded French, as a
`[!warning] Errors in this answer` callout saying who found them and whether a person has checked
them. Each error is reworked from the paper's own figures. `--answer-hashes` prints the hash of
every part's answer, to key a new note. The app reads neither callout as part of the answer: the
suggested grade reads where the answer ends above them (`numericCheck.ts`), and the essay
checklist never makes a callout or the italic notes a point (`essayChecklist.ts`).
F1PC June 2025 has notes on seven parts: 2(c), 4(b), 5(c), 5(d), 8(c), 9(c) and 10(b). Q5(c)'s is
the largest: the 2024 loss and LAE of 20,000,000 is counted twice, which turns an indication of
about +16% into +103.86%. F2PC Fall 2025 has notes on ten parts and F3PC April 2025 on five.

**Solutions to the parts with none.** Where the CIA prints "No solutions deemed sufficient were
available.", the maintainer asked (13 Dec 2026) for Actuarial Notes to write one. They are a third
sidecar, `scripts/cia_solutions/<manifest id>.json` (`reviewed`, `md`, `sources`, and for a
calculation a `solver`), drawn under the CIA's sentence with the note "Solution by Actuarial
Notes (not yet checked by a person)". `scripts/cia_solve.py` keeps them to the pipeline's rule:
a calculation part has a solver that reads the question's own tables (the cells `cia_extract.py`
moved from the workbook) and computes every figure, the `md` is a template whose figures are
placeholders, the last pricing step runs through the app's calculator engine
(`quiz/api/_tools/engine.js`) and links that run, and `stray_figures` refuses a template that
types a number neither the question nor a cited source prints. A written part cites the documents
it rests on, each one `verify_sources.py` can fetch. F1PC June 2025's eight such parts all have
one: 7(a), 7(c), 8(b) and 8(d) computed, and 6(a), 6(e), 6(f) and 9(a) written from FSCO
Bulletin A-1/01 (Ontario's prohibited rating and underwriting factors), the CIA's *Bias and
Fairness in Pricing and Underwriting of P&C Risks* (2023) and the Privacy Commissioner's page on
PIPEDA's fair information principles. 8(d)'s base severity (36,510.10) is the 8(c) participant's.

**Fact checking.** `verify_sources.py` addresses a file inside a zip as
`<zip url>#member=<name>` (`members` lists them) and reads a workbook as one page a sheet, as
Excel shows it. `verify_paper.py build` takes a CIA paper from its zip: the English booklet
pages, the participants' answers and the answer workbook's sheets (pages 1001…), where a stem's
figures the booklet leaves to the workbook are found, and a sheet's data line the question
doesn't hold is listed as a lead (`workbook_gaps`). That diff found the one conversion error:
Q8(c)'s *Other relevant information* (expenses, profit, ULAE), dropped by `cia_extract.py`.
`cia_extract.py` now escapes every `$` in the CIA's text (`money`), which the app's markdown
otherwise read as maths. The ten F1PC questions are recorded: Q3, the CIA's text alone, is
`verified`. **Review rule** (maintainer's decision, 24 Dec 2026, replacing "until a person has read
those"): a question carrying a translation, an error note or a solution may be `verified` once an
agent that did not write that text has checked it. Its label, "not yet checked by a person", and
`reviewed: false` stay until a person has read it. F1PC, F2PC and F3PC have had that check
(24 Dec 2026), and all their CIA questions are `verified`.

**Converted:** F1PC June 2025 (`questions/exam-f1pc`, `cia-f1pc-2025s-q1`…`q10`, 80 points;
eight parts have no published solution, each answered by Actuarial Notes). The bank is wired into the app as `Exam F1PC`
(`CIA-F1PC`, the FCIA track in the quiz builder, the CIA as a Source, D36), and the exam stays in
development. Its sixteen French answers are translated and no translation or error note has been
checked by a person yet.

**Converted, 22 Dec 2026: the other fourteen solved papers**, 136 questions, all `unverified`, every
exam still in development. Ids `cia-<exam>-2025<s|f>-q<n>`; the F2 papers are Fall, the rest Spring.

| Bank | Questions | No answer yet, no solution to any part (D34) |
|---|---|---|
| `exam-f1fie` | 7 | Q4, Q5, Q6, Q8, Q9 |
| `exam-f1gb` | 12 | |
| `exam-f1ila` | 11 | |
| `exam-f1ret` | 10 | |
| `exam-f2fie` | 8 | Q5, Q9, Q10 |
| `exam-f2gb` | 10 | |
| `exam-f2ila` | 10 | |
| `exam-f2pc` | 10 | |
| `exam-f2ret` | 10 | |
| `exam-f3gb` | 9 | Q6 |
| `exam-f3ila` | 10 | |
| `exam-f3pc` | 11 | |
| `exam-f3ret` | 10 | |
| `exam-acia-capstone` | 8 | |

They are read by position on the page (`--reader layout`, the default; F1PC keeps
`--reader pages`): the CIA sets a part's own words in from the margin and what several parts
share at it, which is how a set-up is given to the part it belongs to. F2ILA has no blank
workbook, and three of its tabs were worked above the answer marker, so those whole tabs are
the answer (`WORKED_ABOVE`). F1FIE's blank workbook was published with the answers on it.
The French answers are translated, and where only some paragraphs are French, only those are.
Six answers carried an error note at first, each reworked from the paper's figures; the converters
listed about forty more that look wrong, for the fact check. Those of F2PC and F3PC are checked and
noted (23 Dec 2026), and those of F1ILA, F2ILA, F3ILA, F1GB, F2GB, F3GB, F1RET, F2RET, F3RET, F1FIE, F2FIE and the Capstone (24 and 25 Dec), each note read by an agent that
didn't write it. Two solutions PDFs name a tab the workbook doesn't have; the converter reads the tab
the question names instead (F1ILA Q2(c), F2RET Q2(b)(ii)). Where a participant typed into the
question's own table above the answer marker, those figures are part of the answer (`FILLED_ABOVE`:
F3ILA Q1(a), F1ILA Q7(b), F1RET Q4(e)). F1PC Q8(c) has the same gap and is not yet fixed. No person has read a translation or a note
yet. A part the CIA left unanswered has a solution by Actuarial Notes, labelled so, where an exam has reached its fact check. Five F3PC
questions were corrected by hand after converting, and a re-run would undo it: the header row of the
reserving table in Q7, Q8 and Q9 (the paper's two-row header had run together) and the meeting notes
in Q10 and Q11 (printed in two columns, read as broken tables). The Capstone's Q2 prints
part points that its sub-parts don't add to (8 against 6, 17 against 9), as does F3RET Q8(a)
(2.25 against 3.25): the CIA's own figures, kept.

One paper gives most of its concepts one question, so none of these exams is near the beta bar
(three a concept) on published questions alone.

### Step 5. What stays vault-written

PCPA (already Phase 2's), and question sets on the concepts of the requirements that have no
exam, if they are wanted at all. Exam 6T, F3BNK and the CIA modules get nothing until a source
exists (D35).

### Step 6. The second search (26 Dec 2026)

Steps 1 to 4 are converted. The maintainer asked what else could be, so the CAS's, SOA's and CIA's
own lists were read again on 2026-12-26, this time for exams that already have a bank. **Nothing
here is converted yet.** D61 to D63 (§4) are settled. The order:

1. **Exam S, Spring 2017**, 45 questions, the MAS-I pilot. It reports how many are still on the syllabus,
   which of the concepts short of questions they reach, and what S shares with ST and LC.
2. **The other 20 papers** of Exams S, ST, LC and 3L, newest first, as the pilot finds them worth having.
3. **Exam PA**, one sitting as a pilot, then the other sittings that have a model solution.

The Capstone, the Exam 5 make-up and the integrative questions are small and can go in between.
Exam C and STAM are skipped (D63). Each paper is fact checked before the next is converted.

| # | Source | Questions | For | What it takes |
|---|---|---:|---|---|
| 1 | **CIA Capstone, March 2026**, with sample solutions (published 4 Dec 2026) | 8 (4 common, 2 long-term, 2 short-term) | ACIA Capstone | `cia_extract.py` as it stands. One answer is marked as having no sufficient solution |
| 2 | **CAS Exams S, ST, LC and 3L**, 21 papers, 2011 to 2016 and S to Fall 2017 | up to 575 | MAS-I | Multiple choice with a letter key and no worked solution, as MAS-I's own papers are, so the vault writes each solution. 20 of 21 are scans; Spring 2017 Exam S has only part of its text |
| 3 | **CAS Exam 5, Spring 2018 make-up**, workbook and examiner's report | 26 | Exam 5 | An `.xls` paper, which needs a reader, and a PDF report with text. No text in common with the bank |
| 4 | **CAS sample integrative questions**, Exams 7, 8 and 9 | 5 (1, 1 and 3) | Exams 7, 8, 9 | None is in the bank. Exam 9's first is on portfolio choice, which today's syllabus may have dropped |
| 5 | **SOA Exam PA**, eight sittings from April 2023 to October 2026 and two in October 2022 | 9 or 10 tasks in the two read | PA | Written tasks with model solutions on every sitting but the newest. PA's bank was left to the vault because the exam is sat as a project (§3.1a of the content plan); D62 asks again |
| 6 | **SOA Exam C and STAM sample sets** | 307 and 328 by their last number, many withdrawn, largely the same set | FAM, ASTAM, MAS-II | The exams are retired and FAM's own set already draws on these. Of the questions a script could read, 54 of 265 (C) and 65 of 207 (STAM) match one in `exam-fam`, a floor since the formulas don't extract. Only what is still on a syllabus is worth having |
| 7 | **SOA Exam ATPA sample assessment** (2022) | 1 project | ATPA | A project with 219 MB of data, not a question set. Better as a brief in Projects |

**Waiting on solutions.** The SOA has posted the November 2026 papers of 18 FSA courses (CFE 101,
CP 311, 312, 321 and 351, GH 101, 201-C, 201-U and 301, GI 101 and 201, ILA 101, 201-I and 201-U,
INV 101 and 201, RET 101 and 301) and the October 2026 ASTAM, ALTAM and PA papers, all without
solutions so far. Convert each when its solutions appear; `fsa_sitting.py` reads the FSA ones.

**Looked at and left out.**

- **Exam 5, 2011 and 2012.** The shelf lists all four sittings, and none can be converted from what
  the CAS hosts. The Spring 2012 file is the examiners' report alone and prints no questions, and no
  CAS page links the other three.
- **Exam 5's three *Answering & Grading Insights* workbooks**: one worked item each, for teaching.
- **SOA Exams M, MLC and LTAM**: sample files still answer, but ALTAM's and FAM-L's sets already took
  their questions from these papers.
- **SOA Exams MFE and IFM**: no file found on soa.org.
- **The UK's IFoA**: its papers moved behind its learning site in October 2025. India's and Taipei's
  papers stay out under D35.

**Why Exams S, ST, LC and 3L matter most.** They are the exams MAS-I replaced, and Phase R names
MAS-I as the next exam. MAS-I's own bank gives 67 of its 178 syllabus concepts fewer than three
questions (borrowed ones not counted), among them *Sufficiency*, *Neyman-Pearson Lemma*,
*Chi-Square Goodness-of-Fit Test* and *Joint Life*. Which of those these papers reach is unread. Two things
to settle on one paper first, Spring 2017 Exam S: how many questions are still on the syllabus, and
whether S shares questions with ST and LC in Fall 2015 and Spring 2016, when all three were sat. A
question MAS-I no longer covers is `off_syllabus`, and each carries `originally_exam`.

The addresses, from the CAS's [past exams](https://www.casact.org/exams-admissions/exam-results/past-exams-pass-marks)
and [examiners' reports](https://www.casact.org/exams-admissions/exam-results/examiners-reports) pages.
They go into Appendix A, and so the manifest, as the first task of the pilot:

| Exam | Sitting | Questions | File |
|---|---|---:|---|
| S | Fall 2017 | 45 | https://www.casact.org/sites/default/files/2021-03/f17-s_0.pdf |
| S | Spring 2017 | 45 | https://www.casact.org/sites/default/files/2021-03/sp17-s_0.pdf |
| S | Fall 2016 | 45 | https://www.casact.org/sites/default/files/2021-03/f16-s_0.pdf |
| S | Spring 2016 | 45 | https://www.casact.org/sites/default/files/2021-03/sp16-s_0.pdf |
| S | Fall 2015 | 45 | https://www.casact.org/sites/default/files/2021-03/f15-s_0.pdf |
| ST | Spring 2016 | 25 | https://www.casact.org/sites/default/files/2021-03/sp16-st.pdf |
| ST | Fall 2015 | 25 | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_examst_f15-st.pdf |
| ST | Spring 2015 | 25 | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_examst_sp15-st.pdf |
| ST | Fall 2014 | 25 | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_examst_f14-st.pdf |
| ST | Spring 2014 | 25 | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_examst_sp14-st.pdf |
| LC | Spring 2016 | 15 | https://www.casact.org/sites/default/files/2021-03/sp16-lc.pdf |
| LC | Fall 2015 | 15 | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_examlc_f15-lc.pdf |
| LC | Spring 2015 | 15 | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_examlc_sp15-lc.pdf |
| LC | Fall 2014 | 15 | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_examlc_f14-lc.pdf |
| LC | Spring 2014 | 15 | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_examlc_sp14-lc.pdf |
| 3L | Fall 2013 | 25 | https://www.casact.org/sites/default/files/2021-03/fall13-3_0.pdf |
| 3L | Spring 2013 | 25 | https://www.casact.org/sites/default/files/2021-03/sp13-3_0.pdf |
| 3L | Fall 2012 | 25 | https://www.casact.org/sites/default/files/2021-03/f12-3_0.pdf |
| 3L | Spring 2012 | 25 | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam3_sp12-3.pdf |
| 3L | Fall 2011 | 25 | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam3_fall11-3.pdf |
| 3L | Spring 2011 | 25 | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam3_sp11-3.pdf |
| 5 | Spring 2018 make-up, paper | 26 | https://www.casact.org/sites/default/files/2021-03/april_may_sp18-5-makeup.xls |
| 5 | Spring 2018 make-up, report | | https://www.casact.org/sites/default/files/2021-03/april_may_sp18-5-makeup_examiners_report.pdf |
| 7 | Sample integrative | 1 | https://www.casact.org/sites/default/files/2021-03/Exam7-IQ.pdf |
| 8 | Sample integrative | 1 | https://www.casact.org/sites/default/files/2021-03/Exam8-IQ.pdf |
| 9 | Sample integrative | 3 | https://www.casact.org/sites/default/files/2021-03/Exam9-IQ_1.pdf |

The Capstone's page is https://www.cia-ica.ca/publications/226126e/ (its zip's sha256 on 26 Dec 2026:
`c24958507fb457bb9e321653068799a06115af0fddb42e3a9d3ca7c7eb535489`). The SOA's papers are on
https://www.soa.org/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/, and Exam C's
set is at https://www.soa.org/globalassets/assets/files/edu/edu-exam-c-sample-quest.pdf.

## 4. Decisions for the maintainer

Numbered on from the content plan's §6. Each has a default the plan above is written to. **D32 to D37 were settled on 29 Nov 2026 as their defaults; D61 to D63 on 26 Dec 2026.**

| # | Question | Default |
|---|---|---|
| D32 | Convert Exam 6U's fourteen papers instead of writing its bank (overturns C7's "vault-written bank") | **Yes** |
| D33 | The FSA banks: the SOA's curated sets, or the original Fall 2022 to Spring 2025 papers? The curated sets are sorted, pruned and updated by the SOA and reach two years further back; the papers are the questions as sat | **The curated sets.** The original papers are not converted separately; the new-code sittings are |
| D34 | The CIA publishes no model solution, only candidates' passing answers, "unedited", which it says may be inaccurate. Serve a question with one as its sample answer? | **Yes, labelled as a candidate's answer in the CIA's words**. A question with no published solution is in the bank, marked `no_solution` and *No answer yet*, and kept out of draws (26 Dec 2026). The other choice is questions only, which a reader cannot grade |
| D35 | Use another body's papers: India's SP7 / SP8 / SA3 for Exam 6I, Taipei's 6GA3 / 6GB3 for 6T? | **No.** India's papers are set on another syllabus, so each question would need a judgment the pipeline exists to avoid. Taipei's are in Chinese, and a translation is a model retyping the paper |
| D36 | No body grants a licence to reproduce its exams; each file carries a plain copyright line. The vault already serves SOA and CAS questions on that footing. The CIA would be a third publisher | **Proceed as with the SOA and CAS**, every question linked to the publisher's own file. Worth a decision because it is a new body. Confirmed 13 Dec 2026: the CIA appears as a publisher (the Source filter) |
| D37 | Order: 6U, then the CAS workbooks, then the FSA courses, then the CIA | **As written.** 6U is the nearest to the pipeline as it stands and the only one that needs no new tooling |
| D61 | Convert Exams S, ST, LC and 3L into MAS-I's bank, one pilot paper first (Step 6)? The CAS publishes only the answer letters, so every solution would be the vault's, as for MAS-I's own papers | **Yes**, Spring 2017 Exam S as the pilot (settled 26 Dec 2026 by the maintainer) |
| D62 | Convert Exam PA's written tasks? PA's bank is the vault's own because the exam is sat as a project, but the SOA publishes each sitting's tasks with a model solution | **Yes**, after D61's pilot, one sitting first (settled 26 Dec 2026 by the maintainer) |
| D63 | The retired SOA Exam C and STAM sets | **No**, they are skipped (settled 26 Dec 2026 by the maintainer) |

## 5. Not confirmed

- The item counts of the CAS practice-item workbooks, and what the 6I files share with each
  other, were not read. The contents of the CIA's zips, the AICT's and India's PDFs were not
  opened.
- The FSA curated counts are placements read by script from bookmarks, so the number of
  distinct questions is lower than 1,430.
- Why July 2026 has no CP 312 paper, and why GI 302 has none for November 2025.
- The Fall 2011 Exam 6-US paper was sat and no CAS page links it.
- The CIA's French papers' links; any CIA terms of use.
- Sizes in tokens are extrapolated from Exam 5's and 6C's packets, not measured on these files.


---

## Appendix A — CAS

_The research report as written on 2026-11-28. Paths under `scratchpad/` and `dl-…/` were that session's working files and are not in the repository._

**CAS officially published exam questions — inventory for 6U, 6I, 6T, PCPA, Course on Professionalism**

Read on **2026-11-28**. Every URL below was transcribed from the HTML of an official casact.org page (named in each section) and fetched with `curl -sL -A 'Mozilla/5.0'`; none was built from a filename pattern. Relative links (`/sites/default/files/...`) are written out against `https://www.casact.org`.

Downloads are in `scratchpad/dl-cas/` (6U PDFs at the top level, the Examiners' Reports page's copies in `er/`, the other files in `xlsx/`). Saved page HTML/text is in `scratchpad/work/`.

### 0. The CAS pages that carry this

| Page | URL | Status |
|---|---|---|
| Past Exams & Pass Marks | https://www.casact.org/exams-admissions/exam-results/past-exams-pass-marks (the older `/exams-admissions/exam-results-summary-exam-statistics/past-exams-pass-marks` redirects here) | 200 |
| Examiners' Reports | https://www.casact.org/exams-admissions/exam-results/examiners-reports | 200 |
| Resources (retired "practice items", Pearson demos) | https://www.casact.org/exams-admissions/resources | 200 |
| Post Exam Summaries | https://www.casact.org/exams-admissions/exam-results/post-exam-summaries | 200 |
| Pearson Sample Questions | https://www.casact.org/exams-admissions/resources/pearson-sample-questions | 200 |
| Integrative Questions | https://www.casact.org/exams-admissions/resources/integrative-questions | 200 |
| Exam 6U | https://www.casact.org/exam/exam-6u-regulation-and-financial-reporting-us | 200 |
| Exam 6I | https://www.casact.org/exam/exam-6-international | 200 |
| Exam 6T | https://www.casact.org/exam/exam-6t-regulation-and-financial-reportingtaipei | 200 |
| PCPA | https://www.casact.org/exam/property-casualty-predictive-analytics-pcpa | 200 |
| Course on Professionalism | https://www.casact.org/exams-admissions/exams/acas-exams/course-professionalism | 200 |

### 1. Exam 6-United States

**14 sittings are published: Fall 2012, Fall 2013, then every Spring and Fall from Spring 2014 to Fall 2019.** Each is ONE combined PDF: the scanned exam booklet, then the "Sample Answers and Examiner's Report". Plus a 7-page addendum to Spring 2014 (question 18) and the pass-mark PDF.

- The **Past Exams & Pass Marks** page lists 13 sittings (Fall 2013 – Fall 2019) + the addendum + pass marks.
- **Fall 2012 is linked only from the Examiners' Reports page** (not from Past Exams & Pass Marks). That page links all 14 under a second set of URLs (`/sites/default/files/2021-03/...`, several on the host `live-casact.pantheonsite.io`); I downloaded both sets and **the 13 shared sittings and the addendum are byte-identical (same sha256)**.
- There was **no Spring 2013 Exam 6-US** (the April–May 2013 list has only 3L, 5, 7, 9) and no Spring 2012 one.
- **Fall 2011** (the first sitting of the new Exam 6-US, 100 points, pass mark 68.00) appears in the pass-mark PDF but **no CAS page I found links its paper** — unconfirmed/unavailable. Examiners' Reports begin "with the May 2012 examinations" (quote in §5).

All 15 PDFs were downloaded and opened (PyMuPDF, `python3 -I`). Cover and header checked by OCR of the first three pages (Tesseract) and by the report's text. **Every file's cover matches the sitting its link claims — no mislabelled link.**

| Exam | Sitting | Document (link text on the page) | URL (Past Exams & Pass Marks page unless noted) | HTTP | Type / bytes | Pages (scanned, no text layer) | Cover says | Read |
|---|---|---|---|---|---|---|---|---|
| 6U | Fall 2019 | Exam 6-US and Examiners' Report | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6u_f19-6u.pdf | 200 | application/pdf, 1,653,404 | 100 (33) | October 29, 2019; 69.25 points, 27 questions | 2026-11-28 |
| 6U | Spring 2019 | Exam 6-US and Examiners' Report | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6u_sp19-6us.pdf | 200 | application/pdf, 1,535,790 | 93 (29) | April 30, 2019; 67 points, 24 questions | 2026-11-28 |
| 6U | Fall 2018 | Exam 6-US and Examiners' Report | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6u_f18-6u.pdf | 200 | application/pdf, 1,561,146 | 93 (31) | October 23, 2018; 69.5 points, 26 questions | 2026-11-28 |
| 6U | Spring 2018 | Exam 6-US and Examiners' Report | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6u_sp18-6us.pdf | 200 | application/pdf, 1,817,065 | 92 (32) | April 30, 2018; 71 points, 27 questions | 2026-11-28 |
| 6U | Fall 2017 | Exam 6-US and Examiners' Report | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6u_f17-6u.pdf | 200 | application/pdf, 1,418,380 | 103 (33) | October 24, 2017; 70 points, 28 questions | 2026-11-28 |
| 6U | Spring 2017 | Exam 6-US and Examiners' Report | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6u_sp17-6us.pdf | 200 | application/pdf, 909,981 | 106 (5) — **the one file whose exam booklet has a text layer** | May 3, 2017; 73.5 points, 27 questions | 2026-11-28 |
| 6U | Fall 2016 | Exam 6-US and Examiner's Report | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6u_f16-6us.pdf | 200 | application/pdf, 1,114,828 | 110 (32) | October 27, 2016; 73.5 points, 26 questions | 2026-11-28 |
| 6U | Spring 2016 | Exam 6-US and Examiners' Report | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6u_sp16-6us.pdf | 200 | application/pdf, 656,652 | 97 (35) | May 5, 2016; 81.25 points, 27 questions | 2026-11-28 |
| 6U | Fall 2015 | Exam 6-US and Examiner's Report | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6u_f15-6u.pdf | 200 | application/pdf, 1,103,641 | 99 (34) | October 27, 2015; 77.5 points, 26 questions | 2026-11-28 |
| 6U | Spring 2015 | Exam 6-US and Examiner's Report | https://www.casact.org/sites/default/files/2021-03/sp15-6us_0.pdf | 200 | application/pdf, 1,606,489 | 117 (32) | April 28, 2015; 81.25 points, 26 questions | 2026-11-28 |
| 6U | Fall 2014 | Exam 6-US and Examiner's Report | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6u_f14-6u.pdf | 200 | application/pdf, 1,290,789 | 86 (29) | October 27, 2014; 81.75 points, 25 questions | 2026-11-28 |
| 6U | Spring 2014 | Exam 6-US and Examiner's Report | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6u_14-6u.pdf | 200 | application/pdf, 1,058,953 | 112 (32) | April 25, 2014; 87 points, 27 questions | 2026-11-28 |
| 6U | Spring 2014 | Exam 6-US and Examiners' Report – Addendum | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6u_14-6u-q18.pdf | 200 | application/pdf, 40,602 | 7 (0) | "ADDENDUM EXAM 6-U.S. SAMPLE ANSWERS AND EXAMINER'S REPORT SPRING 2014" | 2026-11-28 |
| 6U | Fall 2013 | Exam 6-US and Examiner's Report | https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6u_13-6u.pdf | 200 | application/pdf, 394,581 | 90 (34) | October 28, 2013; 87 points, 29 questions | 2026-11-28 |
| 6U | Fall 2012 | Exam 6-US and Examiners' Report (**Examiners' Reports page only**) | https://www.casact.org/sites/default/files/2021-03/f12-6u.pdf?utm_source=ExaminersReports | 200 | application/pdf, 933,813 | 118 (36) | October 31, 2012; 87 points, 31 questions; "EXAM 6- UNITED STATES, FALL 2012" | 2026-11-28 |
| 6U | all | Exam 6-US Pass Marks (Fall 2011 – Fall 2019: total points, pass mark, 75th/95th percentile) | https://www.casact.org/sites/default/files/2021-02/admissions_passmarks_exam6u.pdf | 200 | application/pdf, 135,672 | 2 (0) | "Pass Mark for CAS Exam 6-United States" | 2026-11-28 |
| 6U | Fall 2011 | exam paper | **not linked on any CAS page found** (only its row in the pass-mark PDF: 100 points, pass mark 68.00) | — | — | — | — | 2026-11-28 |

Total over the 14 sittings: **376 questions**. The question counts and points are the covers' own words ("NN point examination consists of NN problem and essay questions"), read by OCR; each total agrees with the pass-mark PDF's "Total Points" column. Where the report prints "TOTAL POINT VALUE" per question (Fall 2014 onward) the per-question values sum to the cover total, except Spring 2019 where my regex summed 66.5 against the cover's 67 (one value probably missed by the pattern — not investigated).

Second URL set, from the Examiners' Reports page (same bytes; all 200, application/pdf):
`…/2021-03/f19-6u.pdf`, `sp19-6us.pdf`, `f18-6u.pdf`, `april_may_sp18-6us.pdf`, `sp16-6us.pdf`, `sp14-6u.pdf`, `sp14-6u-q18.pdf` on www.casact.org; and on `https://live-casact.pantheonsite.io/sites/default/files/2021-03/`: `f17-6u.pdf`, `sp17-6us.pdf`, `f16-6us.pdf`, `f15-6u.pdf`, `sp15-6us.pdf`, `f14-6u.pdf`, `fall13-6u.pdf`. (The pantheonsite.io host is CAS's hosting origin as linked by CAS's own page; prefer the www.casact.org URLs above.)

#### The one file inspected in detail (as asked): Spring 2017

`dl-cas/admissions_studytools_exam6u_sp17-6us.pdf` — sha256 begins `16a76c652140`. 106 pages. Text layer on 101 of them (5 image-only pages, not individually examined). Running header on the question pages: "EXAM 6 – UNITED STATES, SPRING 2017" (101 occurrences) — matches the link. 27 questions (`1. (3 points)` … `27.`), points summing to **73.5**, matching the cover ("73.5 point examination consists of 27 problem and essay questions", May 3, 2017) and the pass-mark PDF (73.50, pass mark 51.50). The report half uses `QUESTION n` / `TOTAL POINT VALUE` / `LEARNING OBJECTIVE(S)` / `SAMPLE ANSWERS` / `EXAMINER'S REPORT` blocks, as the 6-Canada reports do.

#### Shape of the other 13 (matters for conversion)

- The exam booklet (the first 29–36 pages) is a **scan with no text layer** in every file but Spring 2017 — it needs OCR. The report half always has text.
- Fall 2012 and Fall 2013 reports have no `QUESTION n` / `TOTAL POINT VALUE` blocks: Fall 2012 runs "1) Sample Answer / Part a."; Fall 2013 is headed "Fall 2013 Exam 6US – Sample Answers and Examiner's Report". From Fall 2018 the header is "FALL 2018 EXAM 6U EXAMINER'S REPORT".

#### Nothing for 6U after 2019

The current Exam 6U page offers only the content outline (https://www.casact.org/sites/default/files/2026-03/Exam_6U_CO_2026_Fall.pdf, 200, 12 pp.), and links to Past Exams, Examiners' Reports and Resources. The outline's only word on samples: "Item type samples are available on the Pearson Vue CAS webpage."

**Surprising:** the Resources page now carries free **retired "practice items and solutions" (.xlsx) for Exams 5, 6C, 7, 8 and 9 — but none for 6U** (see §6). The July 2025 article says these "will roll out in a measured timeframe to all CAS exams", so a 6U set may follow; none exists as of 2026-11-28.

### 2. Exam 6-International

Page: https://www.casact.org/exam/exam-6-international. No past papers (first sat Fall 2021, always computer-based). CAS publishes **three free question files there, all .xlsx**, plus the outline:

| Exam | Sitting | Document (link text) | URL | HTTP | Type / bytes | Contents (opened with openpyxl) | Read |
|---|---|---|---|---|---|---|---|
| 6I | — | "6I Sample Exam" | https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx | 200 | xlsx, 131,192 | **26 questions, one sheet each** (`A-Q01`…`E-Q26`, the letter = content-outline domain: A 8, B 6, C 7, D 1, E 4); each sheet has the point value, lettered parts, the source reading and page, and a solution | 2026-11-28 |
| 6I | — | "IFRS -17 Sample Questions" | https://www.casact.org/sites/default/files/2022-10/SampleQuestions-IFRS17_202209-v2.xlsx | 200 | xlsx, 33,802 | 5 sheets `Sample-1`…`Sample-5`, with point values and solutions | 2026-11-28 |
| 6I | — | "Sample Questions for Exam 6-International" | https://www.casact.org/sites/default/files/2021-08/Sample_Questions_Exam_6_International.xlsx | 200 | xlsx, 23,104 | 5 sheets `Q1`…`Q5`, each with its source citation and answer (2021 launch set) | 2026-11-28 |
| 6I | Fall 2026 | October 2026 Content Outline | https://www.casact.org/sites/default/files/2026-03/Exam_6I_CO_2026_Fall.pdf | 200 | pdf, 325,886 | 10 pp. | 2026-11-28 |

Related, linked from the **Exam 6C** page (https://www.casact.org/exam/exam-6c-regulation-and-financial-reporting-canada), not the 6I page: a larger IFRS 17 set, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (200, 380,084 bytes) — **29 sheets `Sample-1`…`Sample-29`**; its first three are the same questions as the 6I page's 5-question 202209 file. Whether CAS intends the 29-question file for 6I candidates is not stated on the 6I page.

I did not check the three 6I files against each other for overlap, nor read every sheet.

### 3. Exam 6-Taiwan (AICT credit)

Page: https://www.casact.org/exam/exam-6t-regulation-and-financial-reportingtaipei. **CAS publishes no questions — it sets no exam.** Quote: "candidates who have passed both AICT Exams 6GA3 and 6GB3 will be granted credit for both CAS Exam 6-Taiepi and Online Course 2." [sic]

What the page links: a one-page syllabus (https://www.casact.org/sites/default/files/2021-11/Exam6T_Syllabus.pdf, 200, 148,940 bytes) and "details on the administration of the AICT examinations" (https://www.casact.org/sites/default/files/2021-02/admissions_syllabus_exam_6-taipei.pdf, 200, 90,231 bytes, 1 p., the 2021 syllabus page). It points to the institute's own site, in Chinese: "Exam information: http://www.airc.org.tw/exam/202" and "Past exam linage [sic]: http://www.airc.org.tw/exam/download" — both answer 200 (redirecting to https). **Any past 6GA3/6GB3 papers are the AICT's, on airc.org.tw, in Chinese; I did not open or inventory that site** (out of scope: casact.org).

### 4. PCPA

Page: https://www.casact.org/exam/property-casualty-predictive-analytics-pcpa. **No sample exam questions and no sample project are published.** What exists:

- Content outline: https://www.casact.org/sites/default/files/2024-05/Exam_PCPA_2025_F_Content_Outlines.pdf (200, 189,355 bytes, 11 pp.; the page labels it "Updated October 2026"). A search of its text for "sample" finds nothing.
- **PCPA Post Project Summary** (on the Post Exam Summaries page): https://www.casact.org/sites/default/files/2026-03/PCPA_Post_Project_Summary_2026_Winter.pdf (200, 141,365 bytes, 2 pp., "Updated June 10, 2026") — common mistakes by domain (A Dealing with Data, B Model Diagnostics & Selection, C Model Interpretation & Presentation). Commentary, no project brief or data.
- A paid prep course, "Building a GLM from Start to Finish" (R, Python, SAS).

Supporting quotes (PCPA page FAQ): "Project instructions and data sets are proprietary to the CAS and should not be shared with any individual or online resource." And: "Instructions are provided as a download at the start of the project window accessed through the project portal." The page has no statement of the form "sample questions are not released"; the "nothing published" finding is from the absence of any such link on the PCPA page, the Resources page (its "PCPA Project Resources" section offers only the paid course) and the outline.

### 5. Course on Professionalism

Page: https://www.casact.org/exams-admissions/exams/acas-exams/course-professionalism. **It is an attended course, not an exam; no questions are published.** Quotes: "Candidates will be expected to attend and actively participate in the full course in order to receive the professionalism credit." The only questions are inside the pre-work: "These presentations, termed e-modules, consist of a series of slides with audio to guide you through the ASOP presentations. Each presentation contains questions placed throughout the slides that will need to be answered correctly to proceed and complete the presentation." The link to the pre-work "will be emailed to you post registration" — not public.

### 6. CAS statements on releasing exams after 2019 / under computer-based testing

- Past Exams & Pass Marks page: "Pass marks, answer keys, and Examiner's Reports ceased publication with the beginning of computer based testing in the fall of 2020."
- Examiners' Reports page: "Beginning with the May 2012 examinations, the Examination Committee started publishing "Examiners' Reports" for Exams 5 through 9. Examiner's Reports ceased being published when computer based testing began in the Fall 2020 sitting." and "In summer of 2020 it was decided that the CAS would no long produce Examiners' Reports." [sic]
- Integrative Questions page: "IQs used on Exams 7, 8, and 9 in prior sittings are available in the Examiner's Reports through Fall 2019."
- In their place: **Post Exam Summaries** (https://www.casact.org/exams-admissions/exam-results/post-exam-summaries), one PDF per sitting from April/May 2023 to August 2026 — commentary on performance, no questions.
- Reversal, in part (article "Strengthening the Candidate Experience: An Update on CAS Admissions", 07/30/2025, https://www.casact.org/article/strengthening-candidate-experience-update-cas-admissions): "New sample items with solutions for Exam 5 are under development, using recently retired content." … "These enhancements will roll out in a measured timeframe to all CAS exams following the Exam 5 pilot releases".

#### Exams you already hold — what is new since 2019 (brief, as asked)

**No sitting from 2020 onward is listed on either page for any exam** (latest: Fall 2019 for MAS-I, MAS-II, 5, 6C, 6U, 8; Spring 2019 for 7, 9). But the Resources page (https://www.casact.org/exams-admissions/resources) and the exam pages link free **retired items from the computer-based sittings**, all 200:

| Exam | Document | URL | Page's description |
|---|---|---|---|
| 5 | Exam 5 Sample Items and Solutions (September 2025) | https://www.casact.org/sites/default/files/2025-09/Exam_5_Prep_Booklet_2025.xlsx (731,012 bytes) | "retired items from Fall 2023-Spring 2025 administrations of Exam 5" |
| 6C | Exam 6C Practice Items and Solutions (March 2026) | https://www.casact.org/sites/default/files/2026-03/Exam6c_PracticeItems_SP26.xlsx (163,676) | "retired items from the Fall 2025 administration of Exam 6C" |
| 7 | Exam 7 Practice Items and Solutions (Revised July 2026) | https://www.casact.org/sites/default/files/2026-05/Exam7_PracticeItems_SP26.xlsx (217,216) | "retired items from the Spring 2024-Fall 2025 administrations of Exam 7 … Item 3 has been revised as of July 14, 2026" |
| 8 | Exam 8 Practice Items and Solutions (August 2026) | https://www.casact.org/sites/default/files/2026-08/Exam8_PracticeItems_2026.xlsx (402,237) | "retired items from the Fall 2025 administration of Exam 8" |
| 9 | Exam 9 Practice Items and Solutions (August 2026) | https://www.casact.org/sites/default/files/2026-08/Exam9_PracticeItems_2026.xlsx (287,454) | "retired items from the Spring 2026 administration of Exam 9" |
| MAS-I | Sample Questions (exam page) | https://www.casact.org/sites/default/files/2021-04/MASI_Sample_Questions.pdf (578,633) | per the 08/19/2020 article: "retired questions from fall 2019" — so probably already in your Fall 2019 paper |
| MAS-II | Sample Questions; Sample Case Study (exam page) | https://www.casact.org/sites/default/files/2021-04/MASII_Sample_Questions.pdf (550,368); https://www.casact.org/sites/default/files/2021-04/MASII_Sample_Case_Study.pdf (1,877,855) | same article |
| 7, 8, 9 | Sample Integrative Questions (2017–18) | https://www.casact.org/sites/default/files/2021-03/Exam7-IQ.pdf, …/Exam8-IQ.pdf, …/Exam9-IQ_1.pdf | "sample IQs and responses" |
| 5 | Three "Answering & Grading Insights" workbooks | on the Resources page (`/sites/default/files/2025-09/Video-1-Workbook-Multiple-Choice.xlsx` etc.) | not fetched |

I verified these URLs respond; I did **not** open the five practice-item workbooks to count items. Also: Pearson VUE demo exams (MAS-I, MAS-II, "Written Response (Exams 5-9)") are linked from the Resources page; they run in Pearson's browser player (not fetched), and CAS says of the item-types demo "Questions and solutions are not actual exam questions", while the Pearson Sample Questions page calls the demos "developed with questions from previous exams". MAS practice exams are sold, not free.

Two older papers the Examiners' Reports page links that the Past Exams page does not, which you may not hold: **Fall 2012 Exam 6-Canada** (https://www.casact.org/sites/default/files/2021-03/f12-6c.pdf?utm_source=ExaminersReports, 200, 1,153,685 bytes) and **Fall 2012 Exam 8** (https://www.casact.org/sites/default/files/2021-03/f12-8.pdf?utm_source=ExaminersReports, 200, 3,185,858 bytes). Neither was opened. Also on that page: Spring 2018 "Exam 5 Make-up Exam" (.xls) and its examiner's report.

### 7. Pre-2011 U.S. regulation / financial-reporting exams (old Exam 6 and Exam 7-US)

**No pre-2011 exam paper is linked from either page.** The Past Exams & Pass Marks page lists only *pass-mark* PDFs for the old structure:

- "Pre-2011 Education Structure Exam 6 Pass Marks" — https://www.casact.org/sites/default/files/2021-02/admissions_passmarks_exam6.pdf (200, 3 pp.): rows for **Fall 1995 – Fall 2010**. (Note: the pre-2011 Exam 6 was *Reserving, Insurance Accounting Principles, Reinsurance, and Enterprise Risk Management* — not regulation; the U.S. regulation/annual-statement exam was 7-US.)
- "Pre-2011 Exam Structure Exam 7-US Pass Marks" — https://www.casact.org/sites/default/files/2021-02/admissions_passmarks_exam7u.pdf (200, 3 pp.): rows for **Spring 2000 – Spring 2010**, and 1995–1999 (both Spring and Fall rows appear for those years; I did not read which exam number those rows refer to).
- "Pre-2011 Exam Structure Exam 7-Canada Pass Marks" is listed too.

The oldest papers on the page are the 2011 Exam 3L sittings. Two web searches restricted to casact.org found no page listing the 2000–2010 Exam 7-US papers; the Syllabus Archives page (https://www.casact.org/exams-admissions/resources/syllabus-archives) has each year's Syllabus of Basic Education back to the 1990s, which describes those exams but holds no papers. **So: years the exams were sat are confirmed by the pass-mark PDFs; no official link to the papers was found.** (The old site's `/admissions/studytools/exam7/` listing is gone; I did not try filename guesses, per the brief.)

### 8. Not confirmed

- Fall 2011 Exam 6-US paper: sat (pass-mark PDF), no link found.
- Whether a 6U practice-items workbook is planned: only the general "all CAS exams" sentence.
- Spring 2019 6U per-question point sum (66.5 by regex vs 67 on the cover and in the pass-mark PDF).
- Contents/item counts of the 5/6C/7/8/9 practice-item workbooks, the Fall 2012 6C and 8 PDFs, and the Pearson demo exams: URLs verified only.
- AICT past papers on airc.org.tw: pages respond, not read.
- Pre-2011 Exam 7-US papers: no official listing found.

---

## Appendix B — SOA

_The research report as written on 2026-11-28. Paths under `scratchpad/` and `dl-…/` were that session's working files and are not in the repository._

**SOA sources for the FSA pathway question banks**

Date read: **2026-11-28**. Everything below was read off soa.org pages and files on that date. URLs are transcribed from the pages named, never built from a pattern. Working files (page HTML, parsed inventory `inv.json`, downloads under `dl-soa/`) are in the same scratchpad folder as this report.

### 1. Headlines

- **One listing page** holds every released paper: `https://www.soa.org/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/` (H1 "Past Exams and Solutions"). There are no per-year or per-track pages; the page has one anchored section per sitting.
- **It only goes back to Fall 2022.** The page lists 19 sections, Fall 2022 to October 2026. Nothing before Fall 2022 is linked. The page says "Past exams up to five years are available to candidates upon request" and "If a past exam or solution is not listed below, then it is not available."
- **The new courses already have three released sittings**, named by month, not season: **November 2025, March 2026, July 2026** (the brief expected "Fall 2025 / Spring 2026").
- **Every one of the 23 courses has an official "Curated Past Exam Items" set** on its own course page: old FSA questions, Fall 2020 to Fall 2024, re-sorted under the new course's learning objectives, with a separate solutions PDF. This is the SOA's own question-level old → new mapping, and it reaches back two years further than the past-exams page does.
- **Mapping document:** the SOA's "Main Transition Rules" page, table "FSA Exams Given 2023-2025" (credit mapping, section 4).
- Syllabi do not name past questions; the GI 101 syllabus says only "Past Exams are available on the SOA website."

### 2. Old FSA exams on the Past Exams and Solutions page

Listing page: `https://www.soa.org/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/`. Sittings: F22 = Fall 2022, S23 = Spring 2023, F23 = Fall 2023, S24 = Spring 2024, F24 = Fall 2024, S25 = Spring 2025 (the last sitting of the old exams). A sitting is counted when the page links both an Exam and a Solution for it. Most also link an Excel file (questions answered in Excel) and many a "Solution - Excel"; CFE, ERM, RETDA, GIFREU and some ILALPM/GHDP/GHFVC sittings link a Case Study.

The "maps to" column is **the SOA's** (Main Transition Rules, "FSA Exams Given 2023-2025", revised October 29, 2024) unless it says otherwise. It is a *credit* mapping; where the curated sets show questions going elsewhere, section 3.2 has the detail.

#### Corporate Finance and ERM (CFE)

| Old exam | Sittings published | Count | Maps to new course(s) (SOA transition table) |
|---|---|---|---|
| ERM (Fall 2022 as six extension papers ERM-GC/-GH/-GI/-ILA/-INV/-RET; one ERM paper from Spring 2023) | F22 (6 papers: GC, GH, GI, ILA, INV, RET), S23, F23, S24, F24, S25 | 6 | CFE 101 |
| CFEFD — Foundations of Corporate Finance and ERM | F22, S23, F23, S24, F24, S25 | 6 | CFE 201 |
| CFESDM — Strategic Decision Making | F22, S23, F23, S24, F24, S25 | 6 | CP 311 |

#### Quantitative Finance and Investment (QFI)

| Old exam | Sittings published | Count | Maps to new course(s) (SOA transition table) |
|---|---|---|---|
| QFIQF — Quantitative Finance | F22, S23, F23, S24, F24, S25 | 6 | INV 201 |
| QFIPM — Portfolio Management | F22, S23, F23, S24, F24, S25 | 6 | INV 101 |
| QFIIRM — Investment Risk Management | F22, S23, F23, S24, F24, S25 | 6 | "Credit for one additional course" (no named course) |

#### Individual Life and Annuities (ILA)

| Old exam | Sittings published | Count | Maps to new course(s) (SOA transition table) |
|---|---|---|---|
| ILALPM — Life Product Management | F22, S23, F23, S24, F24, S25 | 6 | ILA 101 |
| ILALFMU — Life Financial Management, U.S. | F22, S23, F23, S24, F24, S25 | 6 | ILA 201 (U.S. → ILA 201-U) |
| ILALFMC — Life Financial Management, Canada | F22, S23, F23, S24, F24, S25 | 6 | ILA 201 (Canada → ILA 201-I, "the International version") |
| ILALAM — Life ALM and Modeling | F22, S23, F23, S24, F24, S25 | 6 | CP 351 |

#### Retirement Benefits (RET)

| Old exam | Sittings published | Count | Maps to new course(s) (SOA transition table) |
|---|---|---|---|
| RETDAU — Design and Accounting, U.S. | F22, S23, F23, S24, F24, S25 | 6 | RET 101 |
| RETDAC — Design and Accounting, Canada | F22, S23, F23, S24, F24, S25 | 6 | RET 101 |
| RETFRC — Funding and Regulation, Canada | F22, S23, F23, S24, F24, S25 | 6 | Choice of RET 201 ("added 8/27/2025") or RET 301 |
| RETRPIRM — Retirement Plan Investment and Risk Management | F22, S23, F23, S24, F24, S25 | 6 | Choice of RET 201 or "Credit for one additional course" |

#### Group and Health (GH)

| Old exam | Sittings published | Count | Maps to new course(s) (SOA transition table) |
|---|---|---|---|
| GHDP — Design and Pricing | F22, S23, F23, S24, F24, S25 | 6 | GH 101 |
| GHVRU / GHVRC — Valuation and Regulation (from Spring 2023) | S23, F23, S24, F24, S25 (both GHVRU and GHVRC each sitting: yes) | 5 | GH 201 (same jurisdiction: -U / -C) |
| GHRM — Risk Mitigation (from Spring 2023) | S23, F23, S24, F24, S25 | 5 | GH 301 |
| GH FVU / GH FVC — Finance and Valuation (Fall 2022 only on the page) | F22 (both FVU and FVC) | 1 | Not in the 2023-2025 table; the 2018-2022 table was not transcribed here. Curated sets place FV items in GH 201-U/-C and CP 321 |
| GHSPC — Specialty (Fall 2022 only on the page) | F22 | 1 | Not in the 2023-2025 table. Curated sets place SPC items in GH 301, GH 201-U, CP 321 |

#### General Insurance (GI)

| Old exam | Sittings published | Count | Maps to new course(s) (SOA transition table) |
|---|---|---|---|
| GIRR — Ratemaking and Reserving | F22, S23, F23, S24, F24, S25 | 6 | GI 101 |
| GIFREU — Financial and Regulatory Environment, U.S. | F22, S23, F23, S24, F24, S25 | 6 | GI 201 (with GIINT: GI 201 and GI 302) |
| GIFREC — Financial and Regulatory Environment, Canada | none listed | 0 | with GIINT: GI 201 and credit for one additional course |
| GIADV — Advanced Topics | F22, S23, F23, S24, F24, S25 | 6 | GI 301 |
| GIINT — Introduction to General Insurance | none listed | 0 | "No credit earned" alone |

Notes:
- **GIINT** is never released (see section 6). **GIFREC** has no entry in any of the six sittings on the page; the page does not say why — *unconfirmed*.
- Old names the brief mentioned that do not appear on the current page at all: ILA LFV, LP, LRM; QFI Core/Advanced; GH Core/Advanced, GH FVA/DPA; RET FRU. Their papers pre-date Fall 2022 and are not linked. Some of their questions survive inside the curated sets (section 3.2).
- Also on the page but outside this brief: ALTAM and ASTAM (Spring 2023 to April 2026) and Exam PA (October 2022 to October 2026).

### 3. What exists for the new course codes

#### 3.1 Released sittings (Past Exams and Solutions page)

Legend per cell: E = Exam PDF, X = Excel file, C = Case Study, S = Solution PDF, SX = Solution Excel. "—" = the course has a heading in that section but no links.

| Course | November 2025 | March 2026 | July 2026 |
|---|---|---|---|
| CFE 101 | E X C CX S SX | E X C S SX | E X C S SX |
| CFE 201 | E X C CX S | E X C S SX | E X C S SX |
| CP 311 | E X C CX S SX | E X C S SX | — |
| CP 312 | E X S SX | E X S SX | — |
| CP 321 | E X S SX | E X S SX | — |
| CP 341 | E X S | E X S | E X S |
| CP 351 | E X S SX | E X S SX | E X S SX |
| GH 101 | E X S SX | E X S SX | E X S SX |
| GH 201-C | E X S SX | E X S SX | E X S SX |
| GH 201-U | E X S SX | E X S SX | E X S SX |
| GH 301 | E X S SX | E X S SX | E X S SX |
| GI 101 | E X S SX | E X S SX | E X S SX |
| GI 201 | E X S | E X S | — |
| GI 301 | E X S SX | E X S SX | E X S SX |
| GI 302 | not listed | E X C S SX | E X C S SX |
| ILA 101 | E X S SX | E X S SX | E X S SX |
| ILA 201-I | E X S SX | E X S SX | E X S SX |
| ILA 201-U | E X S SX | E X S SX | E X S SX |
| INV 101 | E X S SX | E X S SX | E X S SX |
| INV 201 | E X S SX | E X S SX | E X S |
| RET 101 | E X S | E X S SX | E X S SX |
| RET 201 | E X S SX | E X S SX | E X S SX |
| RET 301 | E X S SX | E X S SX | — |

Courses with papers: November 2025 **22** of 23 (GI 302 has no heading in that section), March 2026 **23** of 23, July 2026 **18** of 23.

July 2026 blanks: CP 311, CP 312, CP 321, GI 201, RET 301. The archived 2025-26 syllabi for CP 311, CP 321, GI 201 and RET 301 are titled "Nov 2025/Mar 2026" only, so those four were most likely not offered in July 2026 (**inference**, from `https://www.soa.org/education/general-info/archives/2026/2026-syllabi/`). CP 312's syllabus is titled "Nov 2025/Mar 2026/Jul 2026", so its blank is **unexplained** — not yet posted, or not offered. November 2026 papers are not posted yet.

Exam and Solution PDF addresses, as the page gives them (prefix `https://www.soa.org`):

**November 2025 Exams** (anchor `#fall-2025-exams`)

| Course | Exam | Solution |
|---|---|---|
| CFE 101 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-cfe101-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cfe101-solutions.pdf` |
| CFE 201 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-cfe201-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cfe201-solutions.pdf` |
| CP 311 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-cp311-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp311-solutions.pdf` |
| CP 312 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-cp312-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp312-solutions.pdf` |
| CP 321 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-cp321-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp321-solutions.pdf` |
| CP 341 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-cp341-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp341-solutions.pdf` |
| CP 351 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-cp351-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp351-solutions.pdf` |
| GH 101 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gh101-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gh101-solutions.pdf` |
| GH 201-C | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gh201c-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gh201c-solutions.pdf` |
| GH 201-U | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gh201u-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gh201u-solutions.pdf` |
| GH 301 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gh301-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gh301-solutions.pdf` |
| GI 101 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gi101-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gi101-solutions.pdf` |
| GI 201 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gi201-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gi201-solutions.pdf` |
| GI 301 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gi301-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gi301-solutions.pdf` |
| ILA 101 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-ila101-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ila101-solutions.pdf` |
| ILA 201-I | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-ila201I-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ila201i-solutions.pdf` |
| ILA 201-U | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-ila201u-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ila201u-solutions.pdf` |
| INV 101 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-inv101-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-inv101-solutions.pdf` |
| INV 201 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-inv201-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-inv201-solutions.pdf` |
| RET 101 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-ret101-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ret101-solutions.pdf` |
| RET 201 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-ret201-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ret201-solutions.pdf` |
| RET 301 | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-ret301-exam.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ret301-solutions.pdf` |

**March 2026 Exams** (anchor `#march-2026-exams`)

| Course | Exam | Solution |
|---|---|---|
| CFE 101 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cfe101.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cfe101-solution.pdf` |
| CFE 201 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cfe201.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cfe201-solution.pdf` |
| CP 311 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cp311.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp311-solution.pdf` |
| CP 312 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cp312.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp312-solution.pdf` |
| CP 321 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cp321.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp321-solution.pdf` |
| CP 341 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cp341.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp341-solution.pdf` |
| CP 351 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cp351.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp351-solution.pdf` |
| GH 101 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gh101.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gh101-solution.pdf` |
| GH 201-C | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gh201c.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gh201c-solution.pdf` |
| GH 201-U | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gh201u.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gh201u-solution.pdf` |
| GH 301 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gh301.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gh301-solution.pdf` |
| GI 101 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gi101.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gi101-solution.pdf` |
| GI 201 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gi201.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gi201-solution.pdf` |
| GI 301 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gi301.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gi301-solution.pdf` |
| GI 302 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gi302.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gi302-solution.pdf` |
| ILA 101 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-ila101.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ila101-solution.pdf` |
| ILA 201-I | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-ila201i.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ila201i-solution.pdf` |
| ILA 201-U | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-ila201u.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ila201u-solution.pdf` |
| INV 101 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-inv101.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-inv101-solution.pdf` |
| INV 201 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-inv201.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-inv201-solution.pdf` |
| RET 101 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-ret101.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret101-solutions.pdf` |
| RET 201 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-ret201.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret201-solutions.pdf` |
| RET 301 | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-ret301.pdf` | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret301-solutions.pdf` |

**July 2026 Exams** (anchor `#july-2026-exams`)

| Course | Exam | Solution |
|---|---|---|
| CFE 101 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-cfe-101-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-cfe101-solutions.pdf` |
| CFE 201 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-cfe-201-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-cfe201-solutions.pdf` |
| CP 341 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-cp-341-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf` |
| CP 351 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-cp-351-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp351-solutions.pdf` |
| GH 101 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gh-101-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gh101-solutions.pdf` |
| GH 201-C | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gh-201-c-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gh201c-solutions.pdf` |
| GH 201-U | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gh-201-u-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gh201u-solutions.pdf` |
| GH 301 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gh-301-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gh301-solutions.pdf` |
| GI 101 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gi-101-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gi101-solutions.pdf` |
| GI 301 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gi-301-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gi301-solutions.pdf` |
| GI 302 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gi-302-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gi302-solutions.pdf` |
| ILA 101 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-ila-101-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-ila101-solutions.pdf` |
| ILA 201-I | `/globalassets/assets/files/edu/2026/july/exams/july-2026-ila-201-i-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-ila201i-solutions.pdf` |
| ILA 201-U | `/globalassets/assets/files/edu/2026/july/exams/july-2026-ila-201-u-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-ila201u-solutions.pdf` |
| INV 101 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-inv-101-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv101-solutions.pdf` |
| INV 201 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-inv-201-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv201-solutions.pdf` |
| RET 101 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-ret-101-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-ret101-solutions.pdf` |
| RET 201 | `/globalassets/assets/files/edu/2026/july/exams/july-2026-ret-201-exam.pdf` | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-ret201-solutions.pdf` |

**The sittings' workbooks and case studies** (transcribed from the same page, 22 Dec 2026)

| Sitting | Course | Document | File |
|---|---|---|---|
| July 2026 | CFE 101 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-cfe-101-exam.xlsx` |
| July 2026 | CFE 101 | Case study | `/globalassets/assets/files/edu/2026/cfe-101/july-2026-cfe-101-exam-case-study.pdf` |
| July 2026 | CFE 101 | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-cfe101-solutions.xlsx` |
| July 2026 | CFE 201 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-cfe-201-exam.xlsx` |
| July 2026 | CFE 201 | Case study | `/globalassets/assets/files/edu/2026/cfe-201/july-2026-cfe-201-exam-case-study.pdf` |
| July 2026 | CFE 201 | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-cfe201-solutions.xlsx` |
| July 2026 | CP 341 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-cp-341-exam.xlsx` |
| July 2026 | CP 351 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-cp-351-exam.xlsx` |
| July 2026 | CP 351 | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp351-solutions.xlsx` |
| July 2026 | GH 101 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gh-101-exam.xlsx` |
| July 2026 | GH 101 | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gh101-solutions.xlsx` |
| July 2026 | GH 201-C | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gh-201-c-exam.xlsx` |
| July 2026 | GH 201-C | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gh201c-solutions.xlsx` |
| July 2026 | GH 201-U | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gh-201-u-exam.xlsx` |
| July 2026 | GH 201-U | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gh201u-solutions.xlsx` |
| July 2026 | GH 301 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gh-301-exam.xlsx` |
| July 2026 | GH 301 | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gh301-solutions.xlsx` |
| July 2026 | GI 101 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gi-101-exam.xlsx` |
| July 2026 | GI 101 | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gi101-solutions.xlsx` |
| July 2026 | GI 301 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gi-301-exam.xlsx` |
| July 2026 | GI 301 | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gi301-solutions.xlsx` |
| July 2026 | GI 302 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-gi-302-exam.xlsx` |
| July 2026 | GI 302 | Case study | `/globalassets/assets/files/edu/2026/gi-302/july-2026-gi-302-exam-case-study.pdf` |
| July 2026 | GI 302 | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-gi302-solutions.xlsx` |
| July 2026 | ILA 101 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-ila-101-exam.xlsx` |
| July 2026 | ILA 101 | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-ila101-solutions.xlsx` |
| July 2026 | ILA 201-I | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-ila-201-i-exam.xlsx` |
| July 2026 | ILA 201-I | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-ila201i-solutions.xlsx` |
| July 2026 | ILA 201-U | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-ila-201-u-exam.xlsx` |
| July 2026 | ILA 201-U | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-ila201u-solutions.xlsx` |
| July 2026 | INV 101 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-inv-101-exam.xlsx` |
| July 2026 | INV 101 | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv101-solutions.xlsx` |
| July 2026 | INV 201 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-inv-201-exam.xlsx` |
| July 2026 | RET 101 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-ret-101-exam.xlsx` |
| July 2026 | RET 101 | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-ret101-solutions.xlsx` |
| July 2026 | RET 201 | Exam workbook | `/globalassets/assets/files/edu/2026/july/exams/july-2026-ret-201-exam.xlsx` |
| July 2026 | RET 201 | Solution workbook | `/globalassets/assets/files/edu/2026/july/solutions/2026-07-ret201-solutions.xlsx` |
| March 2026 | CFE 101 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cfe101.xlsx` |
| March 2026 | CFE 101 | Case study | `/globalassets/assets/files/edu/2026/spring/case-study/2026-04-cfe101-case-study.pdf` |
| March 2026 | CFE 101 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cfe101-solution.xlsx` |
| March 2026 | CFE 201 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cfe201.xlsx` |
| March 2026 | CFE 201 | Case study | `/globalassets/assets/files/edu/2026/spring/case-study/2026-03-cfe201-case-study.pdf` |
| March 2026 | CFE 201 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cfe201-solution.xlsx` |
| March 2026 | CP 311 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cp311.xlsx` |
| March 2026 | CP 311 | Case study | `/globalassets/assets/files/edu/2026/spring/case-study/2026-03-cp311-case-study.pdf` |
| March 2026 | CP 311 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp311-solutions.xlsx` |
| March 2026 | CP 312 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cp312.xlsx` |
| March 2026 | CP 312 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp312-solution.xlsx` |
| March 2026 | CP 321 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cp321.xlsx` |
| March 2026 | CP 321 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp321-solution.xlsx` |
| March 2026 | CP 341 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cp341.xlsx` |
| March 2026 | CP 351 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-cp351.xlsx` |
| March 2026 | CP 351 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp351-solution.xlsx` |
| March 2026 | GH 101 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gh101.xlsx` |
| March 2026 | GH 101 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gh101-solution.xlsx` |
| March 2026 | GH 201-C | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gh201c.xlsx` |
| March 2026 | GH 201-C | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gh201c-solution.xlsx` |
| March 2026 | GH 201-U | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gh201u.xlsx` |
| March 2026 | GH 201-U | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gh201u-solution.xlsx` |
| March 2026 | GH 301 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gh301.xlsx` |
| March 2026 | GH 301 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gh301-solution.xlsx` |
| March 2026 | GI 101 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gi101.xlsx` |
| March 2026 | GI 101 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gi101-solution.xlsx` |
| March 2026 | GI 201 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gi201.xlsx` |
| March 2026 | GI 301 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gi301.xlsx` |
| March 2026 | GI 301 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gi301-solution.xlsx` |
| March 2026 | GI 302 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-gi302.xlsx` |
| March 2026 | GI 302 | Case study | `/globalassets/assets/files/edu/2026/spring/case-study/2026-03-gi302-case-study.pdf` |
| March 2026 | GI 302 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gi302-solution.xlsx` |
| March 2026 | ILA 101 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-ila101.xlsx` |
| March 2026 | ILA 101 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ila101-solution.xlsx` |
| March 2026 | ILA 201-I | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-ila201i.xlsx` |
| March 2026 | ILA 201-U | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-ila201u.xlsx` |
| March 2026 | ILA 201-U | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ila201u-solution.xlsx` |
| March 2026 | INV 101 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-inv101.xlsx` |
| March 2026 | INV 101 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-inv101-solutions.xlsx` |
| March 2026 | INV 201 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-inv201.xlsx` |
| March 2026 | INV 201 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-inv201-solution.xlsx` |
| March 2026 | RET 101 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-ret101.xlsx` |
| March 2026 | RET 101 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret101-solutions.xlsx` |
| March 2026 | RET 201 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-ret201.xlsx` |
| March 2026 | RET 201 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret201-solutions.xlsx` |
| March 2026 | RET 301 | Exam workbook | `/globalassets/assets/files/edu/2026/spring/exams/2026-03-ret301.xlsx` |
| March 2026 | RET 301 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret301-solutions.xlsx` |
| November 2025 | CFE 101 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-cfe101-exam.xlsx` |
| November 2025 | CFE 101 | Case study | `/globalassets/assets/files/edu/2025/fall/case-study/2025-fall-cfe101-case-study.pdf` |
| November 2025 | CFE 101 | Case study workbook | `/globalassets/assets/files/edu/2025/fall/2025-fall-26-spring-cfe-101-tables.xlsx` |
| November 2025 | CFE 101 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cfe101-solutions.xlsx` |
| November 2025 | CFE 201 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-cfe201-exam.xlsx` |
| November 2025 | CFE 201 | Case study | `/globalassets/assets/files/edu/2025/fall/case-study/2025-fall-cfe201-case-study.pdf` |
| November 2025 | CFE 201 | Case study workbook | `/globalassets/assets/files/edu/2025/fall/2025-fall-cfe-201-case-study.xlsx` |
| November 2025 | CP 311 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/2025-fall-cp311-exam.xlsx` |
| November 2025 | CP 311 | Case study | `/globalassets/assets/files/edu/2025/fall/case-study/2025-fall-cp311-case-study.pdf` |
| November 2025 | CP 311 | Case study workbook | `/globalassets/assets/files/edu/2025/fall/2025-fall-cp-311-exam-case-study.xlsx` |
| November 2025 | CP 311 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp311-solutions.xlsx` |
| November 2025 | CP 312 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-cp312-exam.xlsx` |
| November 2025 | CP 312 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp312-solutions.xlsx` |
| November 2025 | CP 321 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-cp321-exam.xlsx` |
| November 2025 | CP 321 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp321-solutions.xlsx` |
| November 2025 | CP 341 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-cp341-exam.xlsx` |
| November 2025 | CP 351 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-cp351-exam.xlsx` |
| November 2025 | CP 351 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp351-solutions.xlsx` |
| November 2025 | GH 101 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gh101-exam.xlsx` |
| November 2025 | GH 101 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gh101-solutions.xlsx` |
| November 2025 | GH 201-C | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gh201c-exam.xlsx` |
| November 2025 | GH 201-C | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gh201c-solutions.xlsx` |
| November 2025 | GH 201-U | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gh201u-exam.xlsx` |
| November 2025 | GH 201-U | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gh201u-solutions.xlsx` |
| November 2025 | GH 301 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gh301-exam.xlsx` |
| November 2025 | GH 301 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gh301-solutions.xlsx` |
| November 2025 | GI 101 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gi101-exam.xlsx` |
| November 2025 | GI 101 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gi101-solutions.xlsx` |
| November 2025 | GI 201 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gi201-exam.xlsx` |
| November 2025 | GI 301 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-gi301-exam.xlsx` |
| November 2025 | GI 301 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gi301-solutions.xlsx` |
| November 2025 | ILA 101 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-ila101-exam.xlsx` |
| November 2025 | ILA 101 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ila101-solutions.xlsx` |
| November 2025 | ILA 201-I | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-ila201-exam.xlsx` |
| November 2025 | ILA 201-U | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-ila201u-exam.xlsx` |
| November 2025 | ILA 201-U | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ila201u-solutions.xlsx` |
| November 2025 | INV 101 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-inv101-exam.xlsx` |
| November 2025 | INV 101 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-inv101-solutions.xlsx` |
| November 2025 | INV 201 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-inv201-exam.xlsx` |
| November 2025 | INV 201 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-inv201-solutions.xlsx` |
| November 2025 | RET 101 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-ret101-exam.xlsx` |
| November 2025 | RET 201 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-ret201-exam.xlsx` |
| November 2025 | RET 201 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ret201-solutions.xlsx` |
| November 2025 | RET 301 | Exam workbook | `/globalassets/assets/files/edu/2025/fall/exams/2025-fall-ret301-exam.xlsx` |
| November 2025 | RET 301 | Solution workbook | `/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ret301-solutions.xlsx` |

#### 3.2 Curated Past Exam Items (per-course sample sets)

Each course page (`https://www.soa.org/education/exam-req/fsa2025/<course>/`, linked from the catalogue at `https://www.soa.org/education/fsa/`) has a "Supplemental Study Materials" block headed "<course> Relevant Past Exam Materials": a **Questions** PDF (labelled "October 7, 2026", file version "2026-1"), a **Solutions** PDF, usually an Excel workbook (questions and/or solutions), and a **Guided Examples with Solutions** file (xlsx; PDF for INV 201; both for CP 311). The cover says:

> "These curated past exam items are intended to allow candidates to focus on past SOA fellowship assessments. These items are organized by topic and learning objective with relevant learning outcomes, source materials, and candidate commentary identified. We have included items that are relevant in the new course structure, and where feasible we have made updates to questions to make them relevant."

and warns that an item under several objectives is repeated under each, and that "The inclusion in these curated past exam questions of material that is no longer current does not bring such material into scope for current assessments." The September 2026 update did not reprint Spring 2025 questions: it adds a table mapping each Spring 2025 question part to the new learning outcomes and points to the Past Exams page for the text.

All 23 Questions PDFs were downloaded (HTTP 200, text layer on every page). Counts below are machine-read from each PDF's bookmarks (or page text where bookmarks are thin): "items" counts *placements*, so a question under two objectives counts twice, and the source labels are the PDFs' own, which are not uniform. Treat as approximate.

| Course | Pages | Item placements found | Sittings spanned | Source exams (label: placements) | Questions PDF |
|---|---|---|---|---|---|
| CFE 101 | 148 | 48 | Fall 2020 – Fall 2024 (9 sittings) | ERM: 48 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-101-questions.pdf` |
| CFE 201 | 161 | 54 | Fall 2020 – Fall 2024 (9 sittings) | CFE FD: 54 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf` |
| CP 311 | 77 | 25 | Fall 2020 – Fall 2024 (9 sittings) | SDM: 25 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf` |
| CP 312 | 68 | 26 | Fall 2020 – Spring 2025 (9 sittings) | ILA LAM: 14, CFE FD: 9, LAM: 2, (unlabelled): 1 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf` |
| CP 321 | 111 | 57 | Fall 2020 – Fall 2024 (9 sittings) | DP: 20, DP-A: 9, VR: 9, FV-A: 7, (unlabelled): 5, DP-C: 4, FV-C: 2, SPC: 1 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf` |
| CP 341 | 95 | 18 | Fall 2020 – Fall 2024 (9 sittings) | LPM: 17, ILA LAM: 1 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-341-questions.pdf` |
| CP 351 | 82 | 43 (read from page text) | Fall 2020 – Fall 2024 (9 sittings) | QFI IRM: 28, ILA LAM: 8, QFI PM: 4 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf` |
| GH 101 | 124 | 59 | Fall 2020 – Spring 2025 (10 sittings) | DP: 34, DP-C: 11, RM: 7, DP-A: 6, (unlabelled): 1 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf` |
| GH 201C | 182 | 72 | Fall 2020 – Fall 2024 (9 sittings) | GH FVC: 33, GH VRC: 33, GH FVA: 6 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf` |
| GH 201U | 142 | 68 | Fall 2020 – Fall 2024 (9 sittings) | VR: 24, FV-C: 16, (unlabelled): 12, FV-A: 8, DP: 5, SPC: 3 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf` |
| GH 301 | 102 | 59 | Fall 2020 – Fall 2024 (9 sittings) | RM: 23, SPC: 20, DP-A: 10, DP: 5, (unlabelled): 1 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf` |
| GI 101 | 314 | 146 | Fall 2020 – Fall 2024 (9 sittings) | GIRR: 146 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-101-questions.pdf` |
| GI 201 | 48 | 42 | Fall 2020 – Fall 2024 (9 sittings) | GIFREU: 37, GIADV: 5 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-201-questions.pdf` |
| GI 301 | 177 | 107 | Fall 2020 – Spring 2025 (10 sittings) | GIADV: 75, GIRR: 29, GIFREU: 2, (unlabelled): 1 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf` |
| GI 302 | 135 | 101 | Fall 2020 – Fall 2024 (9 sittings) | GIFREU: 101 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf` |
| ILA 101 | 170 | 75 (bookmarks are bare numbers under per-sitting "LPM Exam" headings; source split not read) | Fall 2020 – Fall 2024 (9 sittings) | LPM: 9, ILALPM: 1 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf` |
| ILA 201I | 148 | 65 | Fall 2020 – Fall 2024 (9 sittings) | LFMC: 65 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf` |
| ILA 201U | 182 | 65 | Fall 2020 – Fall 2024 (9 sittings) | ILA-LFMU: 34, ILA LFMU: 31 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf` |
| INV 101 | 192 | 95 | Fall 2020 – Fall 2024 (9 sittings) | QFI PM: 90, ILA LAM: 3, QFI IRM: 2 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf` |
| INV 201 | 80 | 50 | Fall 2020 – Fall 2024 (9 sittings) | QFI QF: 50 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf` |
| RET 101 | 60 | 44 | Fall 2020 – Fall 2024 (9 sittings) | RETDAC/U: 34, RETDAC: 6, RETRPIRM: 2, RETDAU: 2 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-101-questions.pdf` |
| RET 201 | 124 | 71 | Fall 2020 – Fall 2024 (9 sittings) | RETDAC/U: 22, RETFRC: 18, RETRPIRM: 18, RETDAU: 7, RETDAC: 6 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf` |
| RET 301 | 115 | 44 | Fall 2020 – Fall 2024 (9 sittings) | RETFRC: 40, RETDAC: 4 | `/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf` |

Solutions, Excel and Guided Examples addresses for every course are in `courses.txt` beside this report, transcribed from the course pages. Example (GI 101): Solutions `https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-101-solutions.pdf` (389 pages, version "2026-11"), Guided Examples `https://www.soa.org/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-gi-101-guided-examples.xlsx`.

What the source labels show beyond the credit table: CP 312 draws on ILA LAM and CFE FD; CP 321 on GH DP / FV / VR / SPC; CP 341 on ILA LPM (and LAM); CP 351 on QFI IRM, ILA LAM and QFI PM; GI 301 on GIADV and GIRR; GI 302 entirely on GIFREU; RET 201 on RETFRC, RETRPIRM and RETDA; GH 101 on DP and RM. So QFI IRM, which earns only "credit for one additional course", has its questions reused mainly in CP 351.

#### 3.3 Do the syllabi name relevant past questions?

No. Checked on GI 101 (`https://www.soa.org/globalassets/assets/files/edu/2026/gi-101/2026-2027-gi-101-syllabus.pdf`, 8 pages): its only words on the subject are "Past Exams Past Exams are available on the SOA website." The course strategy guide (5 pages) names none either. Only GI 101 was opened; the other 22 syllabi are **not checked**. The curated sets are where relevance is stated.

### 4. The mapping document

- **Main Transition Rules**: `https://www.soa.org/education/general-info/edu-transition-resources/charts/` ("Revised November 1, 2024"; the table "FSA Exams Given 2023-2025" is "Revised October 29, 2024", with a RET 201 option "added 8/27/2025"). It also carries tables for FSA exams given 2018-2022, 2013-2018 and 2005-2013, each with a "Fall 2025" column, **not transcribed here**.
- Overview: `https://www.soa.org/education/general-info/edu-transition-resources/overview/`. FSA module rules: `https://www.soa.org/education/general-info/edu-transition-resources/fsa-modules/`. Flexible choices: `https://www.soa.org/education/general-info/edu-transition-resources/flex-exam-fsa-2025/`.
- Summary on `https://www.soa.org/education/fsa/`: "Every current exam awards credit for one course"; "All exams transition to a specific course or provide credit for one additional course"; three same-track modules (not DMAC) submitted by December 31, 2025 give credit for one additional course.
- The microsite `https://fsa2025.soa.org/` returned HTTP 403 through this machine's proxy — **not read**.

"FSA Exams Given 2023-2025" (SOA's table, in full):

| Old exam | Fall 2025 credit |
|---|---|
| ERM | CFE 101 |
| CFEFD | CFE 201 |
| CFESDM | CP 311 |
| QFIQF | INV 201 |
| QFIPM | INV 101 |
| QFIIRM | Credit for one additional course |
| ILALPM | ILA 101 |
| ILALFMU/C | ILA 201 |
| ILALAM | CP 351 |
| RETDAU/C | RET 101 |
| RETFRC | Choice of RET 201 (added 8/27/2025) or RET 301 |
| RETRPIRM | Choice of RET 201 or credit for one additional course |
| GHDP | GH 101 |
| GHVRU/C | GH 201 |
| GHRM | GH 301 |
| GIINT alone | No credit earned (can replace one of the three modules) |
| GIRR | GI 101 |
| GIFREU | GI 201 |
| GIINT and GIFREU | GI 201 and GI 302 |
| GIINT and GIFREC | GI 201 and credit for one additional course |
| GIADV | GI 301 |

Rules printed with it: "When an exam has U.S. and Canadian versions, any transition is to the same jurisdiction. In the case of ILA exams, the transition for 2025 for Canadian versions is to the International version." EA-2F plus EA-2L together give RET 201 or one additional course. No old exam maps to CP 312, CP 321 or CP 341 for credit.

### 5. Document format (one pair downloaded)

Pair: GI 101, July 2026, in `dl-soa/`.

| File | URL | Read |
|---|---|---|
| Exam | `https://www.soa.org/globalassets/assets/files/edu/2026/july/exams/july-2026-gi-101-exam.pdf` | 17 pages, text layer on all 17 (17,489 characters), dated "Friday, July 24, 2026"; **11 questions, 50 points** (3.5, 5.5, 3, 4, 4.5, 6.5, 4, 4, 5.5, 5, 4.5), lettered parts each with points |
| Excel file | `https://www.soa.org/globalassets/assets/files/edu/2026/july/exams/july-2026-gi-101-exam.xlsx` | 11 sheets, "Question 1" … "Question 11". The exam says "Each question should be answered in the Excel file. Graders will only look at work in the Excel file." |
| Solution | `https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-gi101-solutions.pdf` | 23 pages, text layer on all 23 (32,415 characters). Per question: Learning Objectives, Learning Outcomes, Sources (reading and chapter), **"Commentary on Question"**, then the model solution part by part (15 commentary blocks for 11 questions, so some parts carry their own) |
| Solution - Excel | linked on the page, not downloaded | — |

So a sitting is: question PDF + Excel workbook (data and answer area) + solutions PDF + often a solutions workbook, plus a case-study PDF for CFE 101, CFE 201, CP 311 and GI 302. Tables sit in the PDF as text; numeric work is in the workbooks. How much of each solution lives only in the workbook was **not measured**. Whether the commentary is as full as the old exams' examiner commentary on candidate performance was read on two questions only (they describe what the question tests).

Spot checks (`curl -sIL`, 2026-11-28):

| Section | Exam | Link | URL | Status |
|---|---|---|---|---|
| Spring 2025 Exams | GIRR | Exam | `https://www.soa.org/globalassets/assets/files/edu/2025/spring/exams/spring-2025-girr-exam.pdf` | 200 application/pdf |
| Spring 2024 Exams | ILALAM | Solution | `https://www.soa.org/globalassets/assets/files/edu/2024/spring/solutions/spring-2024-ilalam-solutions.pdf` | 200 application/pdf |
| November 2025 Exams | RET 301 | Exam | `https://www.soa.org/globalassets/assets/files/edu/2025/fall/exams/2025-fall-ret301-exam.pdf` | 200 application/pdf |
| March 2026 Exams | GH 101 | Solution | `https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gh101-solution.pdf` | 200 application/pdf |
| Fall 2023 Exams | QFIQF | Exam | `https://www.soa.org/globalassets/assets/files/edu/2023/fall/exams/fall-2023-qfiqf-exam.pdf` | 200 application/pdf |
| March 2026 Exams | CP 312 | Exam | `https://www.soa.org/globalassets/assets/files/edu/2026/spring/exams/2026-03-cp312.pdf` | 200 application/pdf |
| Fall 2022 Exams | GIRR | Exam | `https://www.soa.org/globalassets/assets/files/edu/2022/spring/exams/fall-2022-exam-girr.pdf` | 200 application/pdf |
| Fall 2023 Exams | CFEFD | Exam | `https://www.soa.org/globalassets/assets/files/edu/2023/fall/exams/fall-2023-cfefd-exam.pdf` | 200 application/pdf |
| July 2026 Exams | CFE 101 | Solution | `https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cfe101-solutions.pdf` | 200 application/pdf |
| (course page) | RET 301 | Curated solutions | `https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf` | 200 application/pdf |

Note the folder names do not follow the sitting (Fall 2022 exams sit under `/2022/spring/exams/`; the curated solutions under `/2025/fall/`), one more reason not to build addresses from a pattern.

### 6. What the SOA will not release, and usage notices

From the Past Exams and Solutions page (same URL as above):

- Top of page: "Exams P, FM, FAM and SRM will not be released." and "Note: If a past exam or solution is not listed below, then it is not available."
- Section notes: Spring 2023 to Spring 2025, "Exams P, FM, FAM, SRM and GIINT will not be released."; Fall 2022, "Exams P, FM, IFM, STAM, SRM and Exam GIINT will not be released."
- Purpose and caveat: "The SOA provides copies of prior exams and model solutions as an aid for candidate study. Candidates should be aware that exam syllabi are constantly evolving and therefore not every prior question is relevant for the current exam." … "Past exams up to five years are available to candidates upon request."
- **Copyright:** the listing page carries no usage or licence notice of its own beyond the site footer "© 2026 Society of Actuaries". The exam PDF prints "© 2026 by the Society of Actuaries"; the curated sets print "Copyright © Society of Actuaries" on every page. No licence to reproduce was found; `https://www.soa.org/legal/terms-of-use/` was fetched but a keyword pass found no clause about exam materials — **not read in full, unconfirmed**.

### 7. Non-exam requirements

| Requirement | Page | Anything question-like published openly? |
|---|---|---|
| VEE (Economics, Accounting and Finance, Mathematical Statistics) | `https://www.soa.org/education/exam-req/edu-vee/` | No. Credit is by approved course; the page links course-approval guidelines only |
| PAF module | `https://www.soa.org/education/exam-req/edu-exam-paf/` | No. Module Objectives and Book List PDFs only |
| ASF module | `https://www.soa.org/education/exam-req/course-info/edu-exam-asf/` | No. Module Objectives and Book List PDFs only |
| FAP course | `https://www.soa.org/education/exam-req/edu-module-fap-detail/` | **Yes, one**: "Example Final Assessment and Model Solution" — `https://www.soa.org/globalassets/assets/files/edu/edu-2020-06-fap-final-assessment.pdf` and `https://www.soa.org/globalassets/assets/files/edu/edu-2020-06-fap-model-sol.pdf` (both 200; a written project-style assessment by its name, contents not opened) |
| DMAC | `https://www.soa.org/education/exam-req/edu-module-dmac-detail/` | No. Module Objectives PDF only |
| FAC | `https://www.soa.org/education/exam-req/course-info/edu-fac-course-info/` | No. An attended course; nothing question-like |
| APC | `https://www.soa.org/education/exam-req/course-info/edu-apc-course-info/` | No question material found on the page |

### 8. Not confirmed

- Whether pre-Fall 2022 FSA papers still exist anywhere on soa.org. They are not linked from the listing page; no address was guessed.
- Why GIFREC has no released paper in Fall 2022 to Spring 2025, and why CP 312 has none for July 2026.
- That CP 311, CP 321, GI 201 and RET 301 were not sat in July 2026 (inferred from syllabus titles).
- The curated-set item counts (machine-read placements, not unique questions), and ILA 101's source split.
- The 2018-2022 and earlier transition tables (present on the SOA page, not transcribed), which is where GH FV / GH SP / ILA LFV / QFI Core-Advanced credit would be stated.
- `https://fsa2025.soa.org/` (403 here) and its Interactive Pathway Builder.
- Whether the 22 syllabi other than GI 101 name past questions.
- Any licence terms for reusing SOA exam questions.


---

## Appendix C — CIA and other bodies

_The research report as written on 2026-11-28. Paths under `scratchpad/` and `dl-…/` were that session's working files and are not in the repository._

**Officially published exam questions for the no-bank exams: CIA and other bodies**

Date read: **2026-11-28**. Every URL below was transcribed from the publishing body's own HTML on that date and checked with `curl -sIL` (status column). Nothing here comes from a commercial bank or a file-sharing copy.

### Summary

| Exam | Openly published by the body itself? |
|---|---|
| ACIA Module 1, ACIA Module 2 | **Nothing.** Course-style modules assessed by quizzes, assignments and a case study inside the CIA's learning system. |
| ACIA Capstone Exam | **Yes.** September 2024 (questions) and May 2025 (questions in three parts + a zip of sample solutions). |
| FCIA Exam 1 (F1), five tracks | **Yes.** Fall 2024 (questions only, PDF) and Spring 2025 (zip: exam + sample solutions), every track. |
| FCIA Exam 2 (F2), five tracks | **Yes.** Fall 2024 (PDF + a zip of the Excel files) and Fall 2025 (zip: exam + sample solutions), every track. |
| FCIA Exam 3 (F3), five tracks | **Yes, one sitting.** Spring 2025 (zip), every track. The FIE zip's description names no sample solutions. |
| F3BNK (banking) | **Nothing.** The CIA's results page shows BNK as N/A at every session, so it has not been sat. |
| FCIA Module 1, FCIA Module 2 | **Nothing.** |
| CAS Exam 6-International | CAS itself posts three sample workbooks. IFoA SP7/SP8/SA3 papers are **behind a member login since 15 October 2025**. The Institute of Actuaries of India posts its own SP7/SP8/SA3 papers and solutions openly. |
| AICT 6GA3 / 6GB3 (Exam 6-Taiwan) | **Yes.** 48 PDFs, question paper with solutions, Spring 2015 (ROC 104) to Autumn 2026 (ROC 115), in Traditional Chinese. |
| CAS PCPA | Nothing sample-like on the PCPA page. |

### Part A. Canadian Institute of Actuaries

#### Where it is

- `https://education.cia-ica.ca/` redirects (200) to `https://www.cia-ica.ca/starting-your-journey/`. There is no separate education site; everything is on www.cia-ica.ca.
- The exams are **publications** in the CIA's publications library, category *Education*, type *Exams*:
  - Listing (type Exams, 37 results, of which 36 are exam files and one is the guide below): `https://www.cia-ica.ca/publications/?keyword=&publication-type%5B%5D=227&date_from=&date_to=&access_level=all&sort=DATE_DESC`
  - Listing (category Education, 62 results): `https://www.cia-ica.ca/publications/?keyword=&publication-category%5B%5D=42&date_from=&date_to=&access_level=all&status=all&sort=DATE_DESC`
- The page that points candidates there is `https://www.cia-ica.ca/becoming-a-member/becoming-an-associate/acia-modules-and-capstone-exam/`: "View previously administered ACIA Capstone Exams, sample solutions and results." Its FAQ says: "Please refer to the ACIA syllabus as well as previous exams and practice questions to plan your study."
- Each publication has a page `https://www.cia-ica.ca/publications/<accession no.><e|f>/` whose **Download publication** button links `/app/themes/wicket/custom/dl_file.php?p=<n>&fid=<n>`. The two numbers are per-document and were read off each page; they cannot be derived from the accession number.
- **No login wall.** Every download below returned 200 with no cookie or account. The site says membership is needed to *register* for an exam ("you must be enrolled as a Student or Candidate member"), not to read a past one.
- Every English publication has a French twin at the same accession number ending `f` (e.g. `225043f`, "Examen FICA-1 : Assurances IARD – Octobre 2024"). The pages say "Language available: Bilingual". French pages were seen in the site search but their download links were **not** transcribed.

#### What the CIA says about them

From *Guide to CIA exams: Tips, tricks and verbs* (publication 225079, 8 pages, `https://www.cia-ica.ca/publications/225079e/`):

> "Past exams are available to assist with exam preparation, along with limited sample solutions. The solutions provided are samples taken from graded exams that were deemed to be satisfactory … Sample solutions may contain inaccurate calculations or content. For some exam questions, no sufficient solution was available and, therefore, no solution was published."

From the Capstone May 2025 sample-solutions page: "all sample solutions are provided as submitted by participants, unedited and in their original language."

So: **no examiner's report and no model solution exists.** The solutions are candidates' own passing answers. There are no separately published "sample exams", "sample questions" or case studies; the "practice questions" the guide mentions are these past exams.

#### Copyright

- Last page of the downloaded PDF: "© 2025 Canadian Institute of Actuaries". No licence or permission statement in the document.
- Site footer: "© Copyright 2026. All rights reserved".
- I found no terms-of-use page that grants reuse (not confirmed that none exists; the footer links none).

#### Results page (which sittings have happened)

`https://www.cia-ica.ca/becoming-a-member/courses-and-exams/acia-and-fcia-exam-results/`: Capstone sat Winter 2024, Fall 2024, Spring 2025, Fall 2025. FCIA sessions Fall 2024 (F1, F2), Spring 2025 (F1, F3), Fall 2025 (F2, and F3 for PC only). "BNK F1: N/A F2: N/A F3: N/A" at every session.

Not published as of today: Capstone Winter 2024 and Fall 2025; F3PC Fall 2025; anything from 2026.

#### The documents

| body | exam | sitting | document | page URL | document URL | HTTP | type |
|---|---|---|---|---|---|---|---|
| CIA | ACIA Capstone | September 2024 | ACIA Capstone Exam – September 2024 – Past Exam for Practice (21 pp); published 24-07-2025 | https://www.cia-ica.ca/publications/225039e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616952&fid=616953 | 200 | PDF |
| CIA | ACIA Capstone | May 2025 | ACIA Capstone Exam – May 2025 – Exam Questions, common part (22 pp); published 04-09-2025 | https://www.cia-ica.ca/publications/225100e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623655&fid=623656 | 200 | PDF |
| CIA | ACIA Capstone | May 2025 | ACIA Capstone Exam – May 2025 – Exam Questions, specialized long-term (8 pp); published 04-09-2025 | https://www.cia-ica.ca/publications/225101e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623666&fid=623663 | 200 | PDF |
| CIA | ACIA Capstone | May 2025 | ACIA Capstone Exam – May 2025 – Exam Questions, specialized short-term (10 pp); published 04-09-2025 | https://www.cia-ica.ca/publications/225102e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623667&fid=623668 | 200 | PDF |
| CIA | ACIA Capstone | May 2025 | ACIA Capstone Exam – May 2025 – Sample Solutions for Practice; published 09-12-2025 | https://www.cia-ica.ca/publications/225124e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622 | 200 | zip |
| CIA | F1FIE | October 2024 | Exam FCIA-1: Finance, investments and enterprise risk management – October 2024 – Past Exam for Practice (19 pp); published 24-07-2025 | https://www.cia-ica.ca/publications/225044e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617000&fid=617001 | 200 | PDF |
| CIA | F1FIE | June 2025 | Exam FCIA-1: Finance, investments and enterprise risk management – June 2025; published 15-04-2026 | https://www.cia-ica.ca/publications/226044e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819284&fid=819286 | 200 | zip |
| CIA | F1FIE | Spring 2025 | Exam FCIA-1: Finance, Investments and Enterprise Risk Management – Spring 2025; published 23-11-2026 | https://www.cia-ica.ca/publications/226120e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022 | 200 | zip |
| CIA | F2FIE | December 2024 | Exam FCIA-2: Finance, investments and enterprise risk management – December 2024 – Past Exam for Practice (31 pp); published 24-07-2025 | https://www.cia-ica.ca/publications/225049e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617050&fid=617051 | 200 | PDF |
| CIA | F2FIE | December 2024 | Exam FCIA-2: Finance, investments and enterprise risk management – December 2024 – Excel files; published 24-10-2025 | https://www.cia-ica.ca/publications/225049te/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628807&fid=628808 | 200 | zip |
| CIA | F2FIE | Fall 2025 | Exam FCIA-2: Finance, Investments and Enterprise Risk Management – Fall 2025; published 11-09-2026 | https://www.cia-ica.ca/publications/226092e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782 | 200 | zip |
| CIA | F3FIE | May 2025 | Exam FCIA-3: Finance, investments and enterprise risk management – May 2025; published 15-04-2026 | https://www.cia-ica.ca/publications/226043e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819199&fid=819201 | 200 | zip |
| CIA | F1GB | September 2024 | Exam FCIA-1: Group benefits – September 2024 – Past Exam for Practice (21 pp); published 24-07-2025 | https://www.cia-ica.ca/publications/225040e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616966&fid=616967 | 200 | PDF |
| CIA | F1GB | May 2025 | Exam FCIA-1: Group benefits – May 2025; published 27-04-2026 | https://www.cia-ica.ca/publications/226052e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=820887&fid=820888 | 200 | zip |
| CIA | F2GB | November 2024 | Exam FCIA-2: Group benefits – November 2024 – Past Exam for Practice (30 pp); published 24-07-2025 | https://www.cia-ica.ca/publications/225045e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617018&fid=617019 | 200 | PDF |
| CIA | F2GB | November 2024 | Exam FCIA-2: Group benefits – November 2024 – Excel files; published 16-10-2025 | https://www.cia-ica.ca/publications/225045te/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=627981&fid=628061 | 200 | zip (served as xlsx MIME) |
| CIA | F2GB | Fall 2025 | Exam FCIA-2: Group benefits – Fall 2025; published 21-09-2026 | https://www.cia-ica.ca/publications/226098e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034 | 200 | zip |
| CIA | F3GB | April 2025 | Exam FCIA-3: Group benefits – April 2025; published 11-05-2026 | https://www.cia-ica.ca/publications/226063e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427 | 200 | zip |
| CIA | F1ILA | September 2024 | Exam FCIA-1: Individual life insurance and annuities – September 2024 – Past Exam for Practice (22 pp); published 24-07-2025 | https://www.cia-ica.ca/publications/225042e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616988&fid=616989 | 200 | PDF |
| CIA | F1ILA | June 2025 | Exam FCIA-1: Individual life insurance and annuities – June 2025; published 12-01-2026 | https://www.cia-ica.ca/publications/226013e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=708240&fid=708241 | 200 | zip |
| CIA | F2ILA | November 2024 | Exam FCIA-2: Individual life insurance and annuities – November 2024 – Past Exam for Practice (30 pp); published 24-07-2025 | https://www.cia-ica.ca/publications/225047e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617032&fid=617033 | 200 | PDF |
| CIA | F2ILA | November 2024 | Exam FCIA-2: Individual life insurance and annuities – November 2024 – Excel files; published 24-10-2025 | https://www.cia-ica.ca/publications/225047te/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628787&fid=628788 | 200 | zip |
| CIA | F2ILA | Fall 2025 | Exam FCIA-2: Individual life insurance and annuities – Fall 2025; published 21-09-2026 | https://www.cia-ica.ca/publications/226097e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030 | 200 | zip |
| CIA | F3ILA | April 2025 | Exam FCIA-3: Individual life insurance and annuities – April 2025; published 21-01-2026 | https://www.cia-ica.ca/publications/226019e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116 | 200 | zip |
| CIA | F1PC | October 2024 | Exam FCIA-1: Property and casualty insurance – October 2024 – Past Exam for Practice (21 pp); published 24-07-2025 | https://www.cia-ica.ca/publications/225043e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616994&fid=616995 | 200 | PDF |
| CIA | F1PC | June 2025 | Exam FCIA-1: P&C Insurance – June 2025; published 17-04-2026 | https://www.cia-ica.ca/publications/226045e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694 | 200 | zip |
| CIA | F2PC | November 2024 | Exam FCIA-2: Property and casualty insurance – November 2024 – Past Exam for Practice (17 pp); published 24-07-2025 | https://www.cia-ica.ca/publications/225048e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617044&fid=617045 | 200 | PDF |
| CIA | F2PC | November 2024 | Exam FCIA-2: Property and casualty insurance – November 2024 – Excel files; published 24-10-2025 | https://www.cia-ica.ca/publications/225048te/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628793&fid=628799 | 200 | zip |
| CIA | F2PC | Fall 2025 | Exam FCIA-2: Property and casualty insurance – Fall 2025; published 21-09-2026 | https://www.cia-ica.ca/publications/226096e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783 | 200 | zip |
| CIA | F3PC | April 2025 | Exam FCIA-3: Property and casualty insurance – April 2025; published 11-02-2026 | https://www.cia-ica.ca/publications/226026e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308 | 200 | zip |
| CIA | F1RET | September 2024 | Exam FCIA-1: Retirement benefits – September 2024 – Past Exam for Practice (27 pp); published 24-07-2025 | https://www.cia-ica.ca/publications/225041e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616982&fid=616983 | 200 | PDF |
| CIA | F1RET | June 2025 | Exam FCIA-1: Retirement benefits – June 2025; published 02-04-2026 | https://www.cia-ica.ca/publications/226041e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608 | 200 | zip |
| CIA | F2RET | December 2024 | Exam FCIA-2: Retirement benefits – December 2024 – Past Exam for Practice (29 pp); published 24-07-2025 | https://www.cia-ica.ca/publications/225046e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617024&fid=617025 | 200 | PDF |
| CIA | F2RET | December 2024 | Exam FCIA-2: Retirement benefits – December 2024 – Excel files; published 16-10-2025 | https://www.cia-ica.ca/publications/225046te/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=627994&fid=628051 | 200 | zip |
| CIA | F2RET | Fall 2025 | Exam FCIA-2: Retirement benefits – Fall 2025; published 11-09-2026 | https://www.cia-ica.ca/publications/226091e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837772&fid=837774 | 200 | zip |
| CIA | F3RET | April 2025 | Exam FCIA-3: Retirement benefits – April 2025; published 02-04-2026 | https://www.cia-ica.ca/publications/226042e/ | https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707 | 200 | zip |

Notes on the table:

- The zips' page descriptions read "These files include the Exam … exam and sample solutions – <sitting>", except **226043e (F3FIE May 2025)** and **226044e (F1FIE June 2025)**, which say only "exam". 226120e (F1FIE "Spring 2025", published 23-11-2026) says "exam and sample solutions" and looks like the fuller replacement for 226044e; I did not open either to compare.
- 226097e (F2ILA Fall 2025) says "exam and solutions" rather than "sample solutions".
- The Fall 2024 FCIA-2 "Excel files" zips are the data workbooks the questions refer to. The Fall 2024 FCIA-1 papers refer to Excel files too (F1PC Question 7 names "Sept 2024 – F1PC – Question 7 Data.xlsx") but no Excel zip is published for FCIA-1 Fall 2024.
- Also in the library, not exam questions: ACIA Capstone Exam – Participant Guidelines (`https://www.cia-ica.ca/publications/997008e/`, 200), FCIA Exam – Participant Guidelines (`https://www.cia-ica.ca/publications/997009e/`), the ACIA syllabus (`997001e`), the five FCIA syllabuses (`223034e`–`223038e`) and their reading lists (`997010e`–`997014e`).

#### The one document downloaded

`scratchpad/dl-cia/225043e.pdf` — **Exam FCIA-1: Property and casualty insurance, October 2024** (the paper's own cover says "October 2, 2024"; headers read "FCIA Exam 1-PC" and questions are labelled "F1PC").

| | |
|---|---|
| Source | `https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616994&fid=616995` (served as `225043e.pdf`) |
| sha256 | `48967e5b236a878be19ddb07ce0253a2d253f7c4f909afbd9f5399b7208be404` |
| Size | 412,776 bytes |
| Pages | 21 |
| Text layer | **Yes** (Word-made PDF; 127 to 2,864 characters a page). Some data tables are embedded **images** (e.g. the Question 1 data table on page 3), so those figures are not in the text layer. |
| Questions | 10 (Questions 1–3 share one stem), each with lettered parts carrying their own points |
| Points | 80 in total (12.5, 6.5, 12, 5, 10, 4, 7.5, 7.5, 9, 6) |
| Language | English only in this file; the French paper is a separate publication (225043f) |
| Solutions | **None** in the file, and none published for this sitting |
| Format | Open book, written answers and Excel work; a four-hour exam per the CIA's guide |

Two further files were fetched only to describe the format (each in its own subdirectory of `dl-cia/`):

- `dl-cia/zip/226026e.zip` (F3PC April 2025, 1.9 MB) contains four files: `April 2025 F3PC Exam.pdf`, `April 2025 F3PC Sample Solutions.pdf`, `MemberID-F3PC-Answer Sheet.xlsx`, `F3PC Sample Solutions.xlsx`. Not opened.
- `dl-cia/guide/225079e.pdf`, the guide quoted above.

### Part B. Other official sources

#### 1. CAS Exam 6-International

**CAS itself** (`https://www.casact.org/exam/exam-6-international`, 200) links three workbooks:

| body | exam | sitting | document | URL | HTTP |
|---|---|---|---|---|---|
| CAS | 6I | n/a | 6I Sample Exam | https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx | 200 |
| CAS | 6I | n/a | IFRS -17 Sample Questions | https://www.casact.org/sites/default/files/2022-10/SampleQuestions-IFRS17_202209-v2.xlsx | 200 |
| CAS | 6I | n/a | Sample Questions | https://www.casact.org/sites/default/files/2021-08/Sample_Questions_Exam_6_International.xlsx | 200 |

Not downloaded or opened; contents unconfirmed.

**IFoA (UK), SP7 / SP8 / SA3: no longer open.** `https://actuaries.org.uk/qualify/my-exams/past-exam-papers-and-examiners-reports/` (200; the old `www.actuaries.org.uk/studying/…` address redirects here) says:

> "Past exam papers and examiners’ reports are now exclusively on our Virtual Learning Environment (VLE)." … "They have been available on the VLE since 15 October 2025." … "I am not a member but am studying for the public exams CM1 and CS1 – can I still access past papers and examiner reports? Yes, you can use guest access to the VLE for these subjects" … "pre 2019 papers and reports will be available in the VLE archive."

Checked: the dashboard `https://vle.actuaries.org.uk/course/view.php?id=2844` opens as a guest and lists SP7 (`…?id=2881`), SP8 (`…?id=2882`) and SA3 (`…?id=2876`); each of the three redirects to `my.actuaries.org.uk/Site-Login`. Only CM1 and CS1 are marked "Guest Accessible". Span of years: 2019 onward on the current syllabus plus a pre-2019 archive, per the page; not verifiable without an account. Terms (`https://actuaries.org.uk/terms-and-conditions/`): "Material on this website may be reproduced free of charge in any format or medium, providing it is: Not modified in any way; Not used out of context; Acknowledged as the IFoA’s … copyright and the source is quoted; and Used solely for your personal reference or non-commercial internal reference". That covers the public website; whether it covers VLE content is unconfirmed.

**Institute of Actuaries of India: open.** Listing `https://actuariesindia.org/question-paper-solutions?field_year_target_id=All&field_subject_target_id=<188 SP7 | 189 SP8 | 180 SA3>` (200; use the bare domain, `www.` fails its certificate here). Question paper and "indicative solution" PDFs, no login. SP7 and SP8: 16 sittings each, June 2019 to November 2026. SA3: 41 sittings, November 2006 to November 2026. November 2026 has the question paper only so far. Footer: "© Copyright Institute of Actuaries of India (IAI). All Rights Reserved." The IAI sets its own papers (Indian regulation in places), on the IFoA's subject structure. The 15 newest URLs (Nov 2025, May 2026, Nov 2026 × 3 subjects) all returned 200; the full list is in `scratchpad/iai-list.txt`.

| body | exam | sitting | document | URL | HTTP |
|---|---|---|---|---|---|
| IAI | SP7 | May 2026 | question paper | https://actuariesindia.org/sites/default/files/2026-06/SP7%20May%202026_QP.pdf | 200 |
| IAI | SP7 | May 2026 | solution | https://actuariesindia.org/sites/default/files/2026-09/SP7%20May%202026_Solution_IAI.pdf | 200 |
| IAI | SP8 | May 2026 | question paper | https://actuariesindia.org/sites/default/files/2026-06/SP8%20May%202026_QP.pdf | 200 |
| IAI | SP8 | May 2026 | solution | https://actuariesindia.org/sites/default/files/2026-09/SP8%20May%202026_Solution_IAI.pdf | 200 |
| IAI | SA3 | May 2026 | question paper | https://actuariesindia.org/sites/default/files/2026-06/SA3%20May%202026_QP.pdf | 200 |
| IAI | SA3 | May 2026 | solution | https://actuariesindia.org/sites/default/files/2026-09/SA3%20May%202026_Solution_IAI.pdf | 200 |

**Actuaries Institute (Australia): members only.** `https://www.actuaries.asn.au/learning/fellowship-program` says "As a member, you can access past assignments and exam papers" and links `/portal/content-events/past-assessments-and-reports` (member portal). Read through a fetch summary, not the raw HTML.

#### 2. Actuarial Institute of Chinese Taipei (中華民國精算學會), 6GA3 / 6GB3

**Open, and complete.** `https://www.airc.org.tw/exam/download` (考古題下載, "past papers download"; 200, no login; four pages, `?page=2` to `?page=4`). 48 PDFs: 6GA3 (【產】精算實務處理準則及會計實務) and 6GB3 (【產】保險法規與紀律規範), every spring and autumn sitting from ROC 104 (2015) to ROC 115 autumn (2026). The file names say 試題與解答, question paper **with answers**. Language: Traditional Chinese (an English site exists at `http://en.airc.org.tw/`; not checked for English papers). Footer: "©版權所有" (all rights reserved). All 48 returned 200 `application/pdf` (one needed a second try). None was downloaded, so page counts and text layers are unconfirmed.

The links are relative paths with Chinese file names; the URL column percent-encodes them and changes nothing else.

| body | exam | sitting | document | URL | HTTP |
|---|---|---|---|---|---|
| AICT | 6GA3 | 115年秋季 (2026 autumn) | `/re/pdf/115年秋季6GA3試題與解答.pdf` | https://www.airc.org.tw/re/pdf/115%E5%B9%B4%E7%A7%8B%E5%AD%A36GA3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94.pdf | 200 |
| AICT | 6GB3 | 115年秋季 (2026 autumn) | `/re/pdf/115年秋季6GB3試題與解答.pdf` | https://www.airc.org.tw/re/pdf/115%E5%B9%B4%E7%A7%8B%E5%AD%A36GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94.pdf | 200 |
| AICT | 6GA3 | 115年春季 (2026 spring) | `/re/pdf/115年春季6GA3試題與解答.pdf` | https://www.airc.org.tw/re/pdf/115%E5%B9%B4%E6%98%A5%E5%AD%A36GA3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94.pdf | 200 |
| AICT | 6GB3 | 115年春季 (2026 spring) | `/re/pdf/115年春季6GB3試題與解答.pdf` | https://www.airc.org.tw/re/pdf/115%E5%B9%B4%E6%98%A5%E5%AD%A36GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94.pdf | 200 |
| AICT | 6GA3 | 114年秋季 (2025 autumn) | `/re/pdf/114年秋季6GA3試題與解答.pdf` | https://www.airc.org.tw/re/pdf/114%E5%B9%B4%E7%A7%8B%E5%AD%A36GA3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94.pdf | 200 |
| AICT | 6GB3 | 114年秋季 (2025 autumn) | `/re/pdf/114年秋季6GB3試題與解答.pdf` | https://www.airc.org.tw/re/pdf/114%E5%B9%B4%E7%A7%8B%E5%AD%A36GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94.pdf | 200 |
| AICT | 6GA3 | 114年春季 (2025 spring) | `/re/pdf/2025.S.6GA3.試題與解答.pdf` | https://www.airc.org.tw/re/pdf/2025.S.6GA3.%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94.pdf | 200 |
| AICT | 6GB3 | 114年春季 (2025 spring) | `/re/pdf/11401_6GB3 試題與解答.pdf` | https://www.airc.org.tw/re/pdf/11401_6GB3%20%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94.pdf | 200 |
| AICT | 6GA3 | 113年秋季 (2024 autumn) | `/re/pdf/6GA3試題與解答_11302.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94_11302.pdf | 200 |
| AICT | 6GB3 | 113年秋季 (2024 autumn) | `/re/pdf/6GB3試題與解答_11302.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94_11302.pdf | 200 |
| AICT | 6GA3 | 113年春季 (2024 spring) | `/re/pdf/6GA3試題與解答_11301(更新).pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94_11301(%E6%9B%B4%E6%96%B0).pdf | 200 |
| AICT | 6GB3 | 113年春季 (2024 spring) | `/re/pdf/6GB3試題與解答_11301.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94_11301.pdf | 200 |
| AICT | 6GA3 | 112年秋季 (2023 autumn) | `/re/pdf/6GA3考題與解答_11202.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%80%83%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94_11202.pdf | 200 |
| AICT | 6GB3 | 112年秋季 (2023 autumn) | `/re/pdf/6GB3試題與解答5536.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%945536.pdf | 200 |
| AICT | 6GA3 | 112年春季 (2023 spring) | `/re/pdf/6GA3考題與解答_11201.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%80%83%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94_11201.pdf | 200 |
| AICT | 6GB3 | 112年春季 (2023 spring) | `/re/pdf/6GB3試題與解答1909.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%941909.pdf | 200 |
| AICT | 6GA3 | 111年秋季 (2022 autumn) | `/re/pdf/6GA3試題與解答2428.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%942428.pdf | 200 |
| AICT | 6GB3 | 111年秋季 (2022 autumn) | `/re/pdf/6GB3試題與解答2436.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%942436.pdf | 200 |
| AICT | 6GA3 | 111年春季 (2022 spring) | `/re/pdf/6GA3試題與解答2014.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%942014.pdf | 200 |
| AICT | 6GB3 | 111年春季 (2022 spring) | `/re/pdf/6GB3試題與解答5254.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%945254.pdf | 200 |
| AICT | 6GA3 | 110年秋季 (2021 autumn) | `/re/pdf/6GA3試題與解答3409.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%943409.pdf | 200 |
| AICT | 6GB3 | 110年秋季 (2021 autumn) | `/re/pdf/6GB3試題與解答0411.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%940411.pdf | 200 |
| AICT | 6GA3 | 110年春季 (2021 spring) | `/re/pdf/6GA3試題和解答3504.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C%E5%92%8C%E8%A7%A3%E7%AD%943504.pdf | 200 |
| AICT | 6GB3 | 110年春季 (2021 spring) | `/re/pdf/6GB3試題和解答4349.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E5%92%8C%E8%A7%A3%E7%AD%944349.pdf | 200 |
| AICT | 6GA3 | 109年秋季 (2020 autumn) | `/re/pdf/6GA3試題和解答4202.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C%E5%92%8C%E8%A7%A3%E7%AD%944202.pdf | 200 |
| AICT | 6GB3 | 109年秋季 (2020 autumn) | `/re/pdf/6GB3試題和解答4125.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E5%92%8C%E8%A7%A3%E7%AD%944125.pdf | 200 |
| AICT | 6GA3 | 109年春季 (2020 spring) | `/re/pdf/6GA3試題和解答1029.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C%E5%92%8C%E8%A7%A3%E7%AD%941029.pdf | 200 |
| AICT | 6GB3 | 109年春季 (2020 spring) | `/re/pdf/6GB3試題和解答2646.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E5%92%8C%E8%A7%A3%E7%AD%942646.pdf | 200 |
| AICT | 6GA3 | 108年秋季 (2019 autumn) | `/re/pdf/6GA3試題與解答2831.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%942831.pdf | 200 |
| AICT | 6GB3 | 108年秋季 (2019 autumn) | `/re/pdf/6GB3試題與解答3012.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%943012.pdf | 200 |
| AICT | 6GA3 | 108年春季 (2019 spring) | `/re/pdf/6GA3試題與解答5544.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%945544.pdf | 200 |
| AICT | 6GB3 | 108年春季 (2019 spring) | `/re/pdf/6GB3試題與解答5559.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%945559.pdf | 200 |
| AICT | 6GA3 | 107年秋季 (2018 autumn) | `/re/pdf/6GA3試題與解答0623.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%940623.pdf | 200 |
| AICT | 6GB3 | 107年秋季 (2018 autumn) | `/re/pdf/6GB3試題與解答0708.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%940708.pdf | 200 |
| AICT | 6GA3 | 107年春季 (2018 spring) | `/re/pdf/6GA3試題與解答2143.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%942143.pdf | 200 |
| AICT | 6GB3 | 107年春季 (2018 spring) | `/re/pdf/6GB3試題與解答5739.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%945739.pdf | 200 |
| AICT | 6GA3 | 106年秋季 (2017 autumn) | `/re/pdf/6GA3試題與解答.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%94.pdf | 200 |
| AICT | 6GB3 | 106年秋季 (2017 autumn) | `/re/pdf/6GB3試題與解答5259.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E8%88%87%E8%A7%A3%E7%AD%945259.pdf | 200 |
| AICT | 6GA3 | 106年春季 (2017 spring) | `/re/pdf/6GA3試題_解答.pdf` | https://www.airc.org.tw/re/pdf/6GA3%E8%A9%A6%E9%A1%8C_%E8%A7%A3%E7%AD%94.pdf | 200 |
| AICT | 6GB3 | 106年春季 (2017 spring) | `/re/pdf/6GB3試題暨解答(修訂版)及修正說明.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%A9%A6%E9%A1%8C%E6%9A%A8%E8%A7%A3%E7%AD%94(%E4%BF%AE%E8%A8%82%E7%89%88)%E5%8F%8A%E4%BF%AE%E6%AD%A3%E8%AA%AA%E6%98%8E.pdf | 200 |
| AICT | 6GA3 | 105年秋季 (2016 autumn) | `/re/pdf/105-02 6GA試題暨解答2728.pdf` | https://www.airc.org.tw/re/pdf/105-02%206GA%E8%A9%A6%E9%A1%8C%E6%9A%A8%E8%A7%A3%E7%AD%942728.pdf | 200 |
| AICT | 6GB3 | 105年秋季 (2016 autumn) | `/re/pdf/6GB3考題加解答.pdf` | https://www.airc.org.tw/re/pdf/6GB3%E8%80%83%E9%A1%8C%E5%8A%A0%E8%A7%A3%E7%AD%94.pdf | 200 |
| AICT | 6GA3 | 105年春季 (2016 spring) | `/re/pdf/105-1 6GA3.pdf` | https://www.airc.org.tw/re/pdf/105-1%206GA3.pdf | 200 |
| AICT | 6GB3 | 105年春季 (2016 spring) | `/re/pdf/105-1 6GB3.pdf` | https://www.airc.org.tw/re/pdf/105-1%206GB3.pdf | 200 |
| AICT | 6GB3 | 104年秋季 (2015 autumn) | `/re/pdf/6GB3 Q A.pdf` | https://www.airc.org.tw/re/pdf/6GB3%20Q%20A.pdf | 200 |
| AICT | 6GA3 | 104年秋季 (2015 autumn) | `/re/pdf/104-2 6GA30509.pdf` | https://www.airc.org.tw/re/pdf/104-2%206GA30509.pdf | 200 |
| AICT | 6GA3 | 104年春季 (2015 spring) | `/re/pdf/104-1_6GA34509.pdf` | https://www.airc.org.tw/re/pdf/104-1_6GA34509.pdf | 200 |
| AICT | 6GB3 | 104年春季 (2015 spring) | `/re/pdf/104-1_6GB3.pdf` | https://www.airc.org.tw/re/pdf/104-1_6GB3.pdf | 200 |

#### 3. The Institutes / CAS PCPA

Nothing. `https://www.casact.org/exam/property-casualty-predictive-analytics-pcpa` links the content outline, a paid GLM course and the post-project summaries, and no sample items, sample project or past paper (read through a fetch summary). The Institutes' DISC sample questions were not looked at this session.

#### 4. SOA VEE

Skipped, as asked.

### Not confirmed

- French CIA download links (pages exist; links not transcribed).
- What is inside any CIA zip other than 226026e's file list; whether F3FIE May 2025 has solutions.
- Whether the CIA has a terms-of-use statement that permits or forbids reuse beyond "All rights reserved".
- The CIA library's "Members only" filter returned "No results" for both of its values when combined with the Exams type, so it proves nothing; the evidence for open access is that all 38 downloads returned 200 without an account.
- IFoA: the years actually held in the VLE for SP7/SP8/SA3.
- Contents of the three CAS 6I workbooks, the AICT PDFs and the IAI PDFs (status checked, files not opened).
- Australia and PCPA pages were read through a summarising fetch, not raw HTML.


---

## Appendix D — The FSA course pages' links

_Each course page's study-material links, transcribed by script from the page's HTML on 2026-11-28 (the `courses.txt` Appendix B names)._

```
cfe-101 200 312285
=== cfe-101
Syllabus Materials
Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/cfe-101/2026-11-cfe-101-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/cfe-101/2026-11-cfe-101-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/cfe-101/2026-11-cfe-101-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027/Jul 2027
Case Study and Excel File
[/globalassets/assets/files/edu/2026/cfe-101/2026-fall-cfe-101-case-study.pdf] Case Study
[/globalassets/assets/files/edu/2026/cfe-101/2026-fall-cfe-101-case-study.xlsx] Excel
[/globalassets/assets/files/edu/2026/cfe-101/2026-cfe-workbook-excel-functions.xlsx] Workbook with Examples of Excel Functions – Nov 2026/Mar 2027/Jul 2027 [/globalassets/assets/files/edu/2025/fall/study-note/2025-cfe-workbook-excel-functions.xlsx]
Syllabus Updates
Supplemental Study Materials
CFE 101 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-101-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-101-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-101-excel.xlsx] Excel
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-cfe-101-guided-examples.xlsx] CFE 101 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
cfe-201 200 311736
=== cfe-201
Syllabus Materials
Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-strat-guide.pdf] Course Strategy Guide – Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/cfe-201/2027-03-cfe-201-intro-study-note.pdf] Introductory Study Note – Mar 2027/Jul 2027
Case Study and Excel File
[/globalassets/assets/files/edu/2026/cfe-201/2026-fall-cfe-201-case-study.pdf] Case Study
[/globalassets/assets/files/edu/2026/cfe-201/2026-fall-cfe-201-case-study.xlsx] Excel
[/globalassets/assets/files/edu/2026/cfe-201/2026-cfe-workbook-excel-functions.xlsx] Workbook with Examples of Excel Functions – Mar 2027/Jul 2027
Syllabus Updates
Supplemental Study Materials
CFE 201 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx] Excel
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-26-11-cfe-201-guided-examples.xlsx] CFE 201 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
gh-101 200 311494
=== gh-101
Syllabus Materials
Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gh-101/2026-2027-gh-101-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gh-101/2026-2027-gh-101-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gh-101/2026-11-gh-101-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027/Jul 2027
Case study--this course has no case study.
Syllabus Updates
Supplemental Study Materials
GH 101 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx] Excel
[/globalassets/assets/files/edu/2026/spring/guided-examples/2026-gh101-guided-examples.xlsx] GH 101 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
gh-201u 200 311768
=== gh-201u
Syllabus Materials
Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gh-201u/2026-2027-gh-201u-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gh-201u/2026-2027-gh-201u-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gh-201u/2026-11-gh-201u-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027/Jul 2027
Syllabus Updates
Supplemental Study Materials
GH 201-U Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx] Excel
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-gh-201u-guided-examples.xlsx] GH 201-U Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
gh-201c 200 311757
=== gh-201c
Syllabus Materials
Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gh-201c/2026-2027-gh-201c-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gh-201c/2026-2027-gh-201c-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gh-201c/2026-11-gh-201c-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027/Jul 2027
Syllabus Updates
Supplemental Study Materials
GH 201-C Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx] Excel
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-gh-201c-guided-examples.xlsx] GH 201-C Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
gh-301 200 311632
=== gh-301
Syllabus Materials
Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gh-301/2026-11-gh-301-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027/Jul 2027
Case Study – this course has no case study
Syllabus Updates
Supplemental Study Materials
GH 301 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx] Excel
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-gh-301-guided-examples.xlsx] GH 301 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
gi-101 200 312043
=== gi-101
Syllabus Materials
Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gi-101/2026-2027-gi-101-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gi-101/2026-2027-gi-101-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gi-101/2026-11-gi-101-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027/Jul 2027
Syllabus Updates
Supplemental Study Materials
GI 101 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-101-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-101-solutions.pdf] Solutions – November 17, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-101-excel-questions.xlsx] Excel Questions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-101-excel-solutions.xlsx] Excel Solutions – November 17, 2026
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-gi-101-guided-examples.xlsx] GI 101 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
gi-201 200 311529
=== gi-201
Syllabus Materials
Nov 2026/Mar 2027
[/globalassets/assets/files/edu/2026/gi-201/2026-2027-gi-201-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027
[/globalassets/assets/files/edu/2026/gi-201/2026-2027-gi-201-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027
[/globalassets/assets/files/edu/2026/gi-201/2026-11-gi-201-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027
Syllabus Updates
There were issues regarding the availability of The Institutes Excerpts from Business Law for Insurance Professionals. For the November 2026 exam, the SOA will provide this reading to registered candidates that do not already have access to it.
Supplemental Study Materials
GI 201 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-201-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-201-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-gi-201-guided-examples.xlsx] GI 201 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
gi-301 200 311873
=== gi-301
Syllabus Materials
Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gi-301/2027-03-gi-301-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gi-301/2027-03-gi-301-strat-guide.pdf] Course Strategy Guide – Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/gi-301/2027-03-gi-301-intro-study-note.pdf] Introductory Study Note – Mar 2027/Jul 2027
Syllabus Updates
Supplemental Study Materials
GI 301 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx] Excel Questions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx] Excel Solutions
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-gi-301-guided-examples.xlsx] GI 301 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
gi-302 200 311494
=== gi-302
Syllabus Materials
Jul 2027
[/globalassets/assets/files/edu/2026/gi-302/2027-07-gi-302-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Jul 2027
[/globalassets/assets/files/edu/2026/gi-302/2027-07-gi-302-strat-guide.pdf] Course Strategy Guide – Jul 2027
[/globalassets/assets/files/edu/2026/gi-302/2027-07-gi-302-intro-study-note.pdf] Introductory Study Note – Jul 2027
Syllabus Updates
Supplemental Study Materials
GI 302 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-questions.xlsx] Excel Questions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx] Excel Solutions
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-gi-302-guided-examples.xlsx] GI 302 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
ila-101 200 311846
=== ila-101
Syllabus Materials
Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ila-101/2026-2027-ila-101-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ila-101/2026-2027-ila-101-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ila-101/2026-11-ila-101-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027/Jul 2027
Syllabus Updates
Supplemental Study Materials
ILA 101 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-excel.xlsx] Excel
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-ila-101-guided-examples.xlsx] ILA 101 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
ila-201u 200 311974
=== ila-201u
Syllabus Materials
Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ila-201u/2026-11-ila-201u-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027/Jul 2027
Syllabus Updates
Supplemental Study Materials
ILA 201-U Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx] Excel
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-ila-201u-guided-examples.xlsx] ILA 201-U Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
ila-201i 200 311873
=== ila-201i
Syllabus Materials
Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ila-201i/2026-2027-ila-201i-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ila-201i/2026-2027-ila-201i-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ila-201i/2026-11-ila-201i-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027/Jul 2027
Syllabus Updates
Supplemental Study Materials
ILA 201-I Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx] Excel
[/globalassets/assets/files/edu/2026/2026-11-ila-201i-guided-examples.xlsx] ILA 201-I Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
inv-101 200 311270
=== inv-101
Syllabus Materials
Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/inv-101/2026-2027-inv-101-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/inv-101/2026-2027-inv-101-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/inv-101/2026-11-inv-101-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027/Jul 2027
Syllabus Updates
The Nov 2026/Mar 2027/Jul 2027 INV 101 [/globalassets/assets/files/edu/2026/inv-101/2026-2027-inv-101-formula-package.pdf] formula package is now available. - August 20, 2026
Supplemental Study Materials
INV 101 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-inv-101-guided-examples.xlsx] INV 101 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
inv-201 200 311766
=== inv-201
Syllabus Materials
Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/inv-201/2026-2027-inv-201-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/inv-201/2026-2027-inv-201-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/inv-201/2026-11-inv-201-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027/Jul 2027
Syllabus Updates
The Nov 2026/Mar 2027/Jul 2027 INV 201 [/globalassets/assets/files/edu/2026/inv-201/2026-2027-inv-201-formula-package.pdf] formula package is now available - August 20, 2026
Supplemental Study Materials
INV 201 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-inv-201-guided-examples-r2.pdf] INV 201 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
ret-101 200 311617
=== ret-101
Syllabus Materials
Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ret-101/2026-2027-ret-101-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ret-101/2026-2027-ret-101-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ret-101/2026-11-ret-101-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027/Jul 2027
Syllabus Updates
Supplemental Study Materials
RET 101 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-101-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-excel.xlsx] Excel
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-ret-101-guided-examples.xlsx] RET 101 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
ret-201 200 311470
=== ret-201
Syllabus Materials
Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ret-201/2026-2027-ret-201-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ret-201/2026-2027-ret-201-strat-guide.pdf] Course Strategy Guide – Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/ret-201/2027-03-ret-201-intro-study-note.pdf] Introductory Study Note – Mar 2027/Jul 2027
Syllabus Updates
Supplemental Study Materials
RET 201 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx] Excel
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-ret-201-guided-examples.xlsx] RET 201 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
ret-301 200 311792
=== ret-301
Syllabus Materials
Nov 2026/Jul 2027
[/globalassets/assets/files/edu/2026/ret-301/2026-2027-ret-301-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Jul 2027
[/globalassets/assets/files/edu/2026/ret-301/2026-2027-ret-301-strat-guide.pdf] Course Strategy Guide – Nov 2026/Jul 2027
[/globalassets/assets/files/edu/2026/ret-301/2026-11-ret-301-intro-study-note.pdf] Introductory Study Note – Nov 2026/Jul 2027
Syllabus Updates
Supplemental Study Materials
RET 301 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx] Excel Files
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-ret-301-guided-examples.xlsx] RET 301 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
cp-311 200 312106
=== cp-311
Syllabus Materials
Nov 2026/Mar 2027
[/globalassets/assets/files/edu/2026/cp-311/2026-2027-cp-311-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027
[/globalassets/assets/files/edu/2026/cp-311/2026-2027-cp-311-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027
[/globalassets/assets/files/edu/2026/cp-311/2026-11-cp-311-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027
Case Study and Excel
[/globalassets/assets/files/edu/2026/cp-311/2026-fall-cp-311-case-study.pdf] Case Study
[/globalassets/assets/files/edu/2026/cp-311/2026-fall-cp-311-case-study.xlsx] Excel
[/globalassets/assets/files/edu/2026/cp-311/2026-cfe-workbook-excel-functions.xlsx] Workbook with Examples of Excel Functions – Nov 2026/Mar 2027
Syllabus Updates
Supplemental Study Materials
CP 311 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx] Excel
CP 311 Guided Examples with Solutions
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-cp-311-guided-examples.pdf] PDF
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-cp-311-guided-examples.xlsx] Excel
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
cp-312 200 312177
=== cp-312
Syllabus Materials
Nov 2026/Mar 2027
[/globalassets/assets/files/edu/2026/cp-312/2026-2027-cp-312-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027
[/globalassets/assets/files/edu/2026/cp-312/2026-2027-cp-312-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027
[/globalassets/assets/files/edu/2026/cp-312/2026-11-cp-312-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027
[/globalassets/assets/files/edu/2026/cp-312/2026-27-cp312-casestudy.pdf] Case Study – Nov 2026/Mar 2027
[/globalassets/assets/files/edu/2026/cp-312/2026-2027-cp312-md-case-study-di.xlsb] CP312 MD Case Study DI
[/globalassets/assets/files/edu/2026/cp-312/2026-2027-cp312-md-case-study-myga-fia.xlsx] CP312 MD Case Study MYGA FIA
[/globalassets/assets/files/edu/2026/cp-312/2026-2027-cp312-md-case-study-sgul-annual.xlsx] CP312 MD Case Study SGUL Annual
Syllabus Updates
Supplemental Study Materials
CP 312 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx] Excel
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-cp-312-guided-examples.xlsx] CP 312 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
cp-321 200 312220
=== cp-321
Syllabus Materials
Nov 2026/Jul 2027
[/globalassets/assets/files/edu/2026/cp-321/2026-2027-cp-321-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Jul 2027
[/globalassets/assets/files/edu/2026/cp-321/2026-2027-cp-321-strat-guide.pdf] Course Strategy Guide – Nov 2026/Jul 2027
[/globalassets/assets/files/edu/2026/cp-321/2026-11-cp-321-intro-study-note.pdf] Introductory Study Note – Nov 2026/Jul 2027
Syllabus Updates
Errata for study note CP321-113-25:
The Modified Duration formula on page 6 was corrected to be the quotient of sums (separately from t=0 to t=n) instead of the sum of the quotient. The example immediately below the formula correctly applies the intended formula
– September 2, 2026
Supplemental Study Materials
CP 321 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx] Excel
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-cp-321-guided-examples.xlsx] CP 321 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
cp-341 200 311235
=== cp-341
Syllabus Materials
Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/cp-341/2026-2027-cp-341-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/cp-341/2026-2027-cp-341-strat-guide.pdf] Course Strategy Guide – Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/cp-341/2027-03-cp-341-intro-study-note.pdf] Introductory Study Note – Mar 2027/Jul 2027
Syllabus Updates
Supplemental Study Materials
CP 341 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-341-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-excel.xlsx] Excel
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-cp-341-guided-examples.xlsx] CP 341 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
cp-351 200 311394
=== cp-351
Syllabus Materials
Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/cp-351/2026-2027-cp-351-syllabus.pdf] Syllabus with Learning Objectives/Outcomes and Readings – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/cp-351/2026-2027-cp-351-strat-guide.pdf] Course Strategy Guide – Nov 2026/Mar 2027/Jul 2027
[/globalassets/assets/files/edu/2026/cp-351/2026-11-cp-351-intro-study-note.pdf] Introductory Study Note – Nov 2026/Mar 2027/Jul 2027
Syllabus Updates
[/globalassets/assets/files/edu/2026/cp-351/2026-2027-cp351-formula-sheet.pdf] The CP 351 Formula Package is now available – September 9, 2026: The formula package has been updated with a corrected formula on page 10.
Supplemental Study Materials
CP 351 Relevant Past Exam Materials
[/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf] Questions – October 7, 2026
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf] Solutions
[/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx] Excel
[/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-cp-351-guided-examples.xlsx] CP 351 Guided Examples with Solutions
[/education/exam-req/syllabus-study-materials/edu-multiple-choice-exam/] Past Exam Questions and Solutions
[/education/exam-req/resources/edu-study-methods/] Study Methods
```
