---
target: questions/exam-ret-201/ret201-retrpirm-2024f-q1.md
created: 2026-12-23
---

## [F-001] The answer was only a link to the workbook
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/5384
- date: 2026-12-23
- severity: minor
- status: open
- locus: All three parts
- claim: The answer pointed to the SOA's workbook and showed no working or result.
- evidence: The workbook, tab RPIRM-Fall24-Q1Ans, holds the working and the results.
- source_rank: 1
- proposed_action: Copy the working and results from the workbook.
- applied: true
- fingerprint: 84c41bb9a12d

## [F-002] The post-transaction duration rounds to 16.90 years
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/5384
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b (ii)
- claim: The solution prints 16.89 years.
- evidence: Its own figure is 16.896.
- source_rank: 1
- proposed_action: None needed; it is the SOA's rounding.
- applied: false
- fingerprint: a5021de1e210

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
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Present values, durations and shifted liabilities recomputed in code from the workbook's cash flows.
- sources_checked: Exam RET 201 curated past exam questions, p. 117, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, p. 210, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Exam RET 201 curated past exam workbook, tabs RPIRM-Fall24-Q1 and RPIRM-Fall24-Q1Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx
- note: The cash flows and the yield curve stay in the SOA's workbook, which the question links.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/c628
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Present values, durations and shifted liabilities recomputed in code from the workbook's cash flows.
- sources_checked: Exam RET 201 curated past exam questions, p. 117, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, p. 210, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Exam RET 201 curated past exam workbook, tabs RPIRM-Fall24-Q1 and RPIRM-Fall24-Q1Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx
- note: Minus signs set to the plain character; no words or figures changed.
