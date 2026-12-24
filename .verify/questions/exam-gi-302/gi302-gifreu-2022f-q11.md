---
target: questions/exam-gi-302/gi302-gifreu-2022f-q11.md
created: 2026-12-23
---

## [F-001] The case study link was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: minor
- status: open
- locus: question
- claim: The question relies on R-Dan's case study, and the page did not say where to find it.
- evidence: The SOA's exam PDF names the case study file for this sitting. The link was opened and returns the PDF.
- source_rank: 1
- proposed_action: Add the link to the SOA's case study.
- applied: true
- fingerprint: 5c240a8fcfe2

## [F-002] Part a had no answer on the page
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: minor
- status: open
- locus: part a, answer
- claim: The page only linked to the SOA's workbook.
- evidence: The workbook, tab F22 Q11, cells B86 to J121, has both completed schedules.
- source_rank: 1
- proposed_action: Show the two schedules.
- applied: true
- fingerprint: f49ed4f56053

## [F-003] An instruction was under the wrong part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: nit
- status: open
- locus: parts b and c, questions
- claim: The line about the Excel file's rows and columns was at the top of the next part.
- evidence: The exam PDF prints it at the end of parts a and b.
- source_rank: 1
- proposed_action: Move the line.
- applied: true
- fingerprint: 250304324792

## [F-004] The total of losses incurred is wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: major
- status: open
- locus: part b (ii), answer, Totals row
- claim: Losses incurred for all lines is given as 338,380.
- evidence: The column adds to 147,420 + 163,800 + 1,190 + 91,070 = 403,480, and 370,930 + 184,100 - 151,550 = 403,480. The workbook's total, tab F22 Q11, cell J149, adds last year's unpaid losses and subtracts this year's. The table is transcribed as published.
- source_rank: 1
- proposed_action: Add a note that the total is 403,480.
- applied: false
- fingerprint: 3133ad898f55

## [F-005] The answer uses a different paid loss from the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: minor
- status: open
- locus: part b (ii), answer, Homeowners row
- claim: Reinsurance assumed is 77,000.
- evidence: The exam PDF, and this page, give O-Bot's homeowners direct paid losses as 77,700. The solutions workbook's copy of the question has 77,000 (cell C72). With 77,700, recovered is 59,490, net payments are 138,810 and losses incurred are 147,910. The table is transcribed as published.
- source_rank: 1
- proposed_action: Add a note giving the figures with 77,700.
- applied: false
- fingerprint: 81ddaec4510f

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Added the link.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Added both schedules from the workbook.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Moved the line.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GI 302 syllabus. Every total and the pooled amounts recomputed in code.
- sources_checked: Exam GI 302 curated past exam questions, pp. 71-73, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, pp. 102-104, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; Exam GI 302 curated solutions workbook, tab F22 Q11, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx
- note: The transcription matches the source. Errors in the SOA's own answer are open.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:59Z/225f
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: A note gives the total of 403,480. Recomputed in code.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:59Z/225f
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: The same note gives the homeowners row with 77,700: 59,490, 138,810 and 147,910.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:59Z/225f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's note added since the last check: its figures recomputed and its wording read against the source of the finding it answers. The rest of the file is unchanged.
- sources_checked: Exam GI 302 curated past exam questions, pp. 71-73, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, pp. 102-104, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; Exam GI 302 curated solutions workbook, tab F22 Q11, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx
- note: The SOA's words are kept; the note corrects them.
