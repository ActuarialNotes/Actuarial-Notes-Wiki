---
target: questions/exam-gh-201c/gh201c-ghfvc-2021s-q5.md
created: 2026-12-23
---

## [F-001] A heading was missing and a table was broken up
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts b and c, answers
- claim: Part b had no heading over the management actions. In part c one table was split in two and lost its last row.
- evidence: The SOA's PDF prints the heading Management Actions and one table ending with income before tax.
- source_rank: 1
- proposed_action: Put the heading and the table back together, with footnote numbers in brackets.
- applied: true
- fingerprint: 44983e79601d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Put the heading and the table back together, with footnote numbers in brackets.

## [F-002] Two signs are wrong in a formula
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, experience gain on interest
- claim: Interest expense and amortization are added to income in the formula.
- evidence: 546 + 0 - 45 - 287 = 214 and 351 + 321 - 50 - 298 = 324. The gain is 324 - 214 = $110, as printed. Adding them would give 142.
- source_rank: 1
- proposed_action: Mention the signs in a note.
- applied: false
- fingerprint: 820ac582d133

## [F-003] The 2018 and 2019 statements are no longer published
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts c and d, questions
- claim: Both parts rely on income statements in a case study the SOA has taken down.
- evidence: The answers show the 2019 statement and three 2018 figures. The 2018 investment income of 546, interest of 45 and amortization of 287 can be read off the budget column. The tax of $1,251 can't be checked.
- source_rank: 1
- proposed_action: Say in part c that the statements are in the answer.
- applied: false
- fingerprint: 004645782fcf

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the budget and actual totals, the three gains, the disclosure and the percentages in part d recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVCC, Spring 2021, Q5, pp. 50-51, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVCC, Spring 2021, Q5, pp. 85-90, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVCC Spring 21 #5, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 2 points in the SOA's own text are noted as open.

## [F-004] The SOA has struck out part of this question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b
- claim: The page shows part b with no sign that the SOA has dropped it.
- evidence: The SOA's curated set prints it crossed out. The set keeps only what fits the current course, so this part is no longer examinable.
- source_rank: 1
- proposed_action: Add a marked line saying the SOA has struck this part out.
- applied: false
- fingerprint: e4d4c1d5e49d

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Removed part b, which the SOA has crossed out, and corrected the points.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the parts kept compared with the SOA's curated question pages, the points added up, and the concept tags checked against the parts that remain
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVCC, Spring 2021, Q5, pp. 50-51, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVCC, Spring 2021, Q5, pp. 85-90, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVCC Spring 21 #5, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The page now holds only the parts the SOA still sets. 2 minor points in the SOA's text stay open.
