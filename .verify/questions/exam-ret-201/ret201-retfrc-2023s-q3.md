---
target: questions/exam-ret-201/ret201-retfrc-2023s-q3.md
created: 2026-12-23
---

## [F-001] The annuity factors were missing from the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- severity: major
- status: open
- locus: Annuity factors
- claim: The question said the factors were in the Excel worksheet and gave none.
- evidence: The SOA's workbook, tab FRC-Spring23-Q3, prints the going concern factors at 3.5% and 5.0% and the solvency factors at 2.3%.
- source_rank: 1
- proposed_action: Copy the factors into the question.
- applied: true
- fingerprint: c872e58c6ba1

## [F-002] Points were short and summary tables ran together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- severity: minor
- status: open
- locus: Heading data; parts b, c and d
- claim: The file gave the question 6 points and merged several rows of the summary tables.
- evidence: The question booklet gives parts b, c and d 9, 10 and 6 points, 25 in all, and the solutions PDF sets each row apart.
- source_rank: 1
- proposed_action: Give 25 points and separate the rows.
- applied: true
- fingerprint: b80e6c61d8d8

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the source.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Going concern and solvency liabilities, normal cost and each gain or loss recomputed in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 15-18, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 32-38, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Exam RET 201 curated past exam workbook, tabs FRC-Spring23-Q3 and FRC-Spring23-Q3Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx
- note: Matches the source.
