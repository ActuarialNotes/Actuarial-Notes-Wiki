---
target: questions/exam-ret-201/ret201-retda-2023s-q9.md
created: 2026-12-23
---

## [F-001] Part b's answer was filed under part a
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/5384
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts a and b
- claim: Part a showed the buy-out figures with their row labels gone, and part b showed only the examiners' comments.
- evidence: The workbook, tab DAC-Spring23-Q9Ans, puts the buy-out working, with a 2023 cost of 13,708,101, under part b.
- source_rank: 1
- proposed_action: Give each part its own labelled tables.
- applied: true
- fingerprint: 0467bc76cc3f

## [F-002] A full half year of contributions earns the whole half year's return
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/5384
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, expense for July 1 to December 31
- claim: The expected return of 1,674,972 treats the second half's contributions of 1,122,500 as if all were paid on July 1.
- evidence: The question says contributions are uniformly distributed, and the solution's own full-year figure counts half of them. On that basis the return is 1,660,099 and the 2023 cost is 13,722,974.
- source_rank: 1
- proposed_action: Add a note giving 1,660,099 and 13,722,974.
- applied: false
- fingerprint: 598fb6aa70cb

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/5384
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/5384
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Both parts recomputed in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 90-91, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 157-159, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Exam RET 201 curated past exam workbook, tab DAC-Spring23-Q9Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx
- note: Matches the source.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:06Z/689c
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The SOA's answer is kept as printed and an editor's note under it gives the correction. The note was checked against the SOA's solution and recomputed.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:06Z/faa3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Both parts recomputed in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 90-91, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 157-159, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Exam RET 201 curated past exam workbook, tab DAC-Spring23-Q9Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx
- note: The answer matches the source, and the editor's note is right.
