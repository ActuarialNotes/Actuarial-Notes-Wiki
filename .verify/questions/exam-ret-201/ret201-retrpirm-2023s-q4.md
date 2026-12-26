---
target: questions/exam-ret-201/ret201-retrpirm-2023s-q4.md
created: 2026-12-23
---

## [F-001] A heading sat at the end of the examiner's report
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/5384
- date: 2026-12-23
- severity: nit
- status: open
- locus: Explanation
- claim: The heading for option (i) was printed after the report.
- evidence: The solutions PDF prints it at the start of the solution.
- source_rank: 1
- proposed_action: Move it back.
- applied: true
- fingerprint: 35342c193e9c

## [F-002] The weights in the buy-in duration use 180m
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/5384
- date: 2026-12-23
- severity: nit
- status: open
- locus: Option (iii), liability duration
- claim: The working divides each group's liability by 180m.
- evidence: The liabilities total 190m. Dividing by 190m gives the 13.6 years printed; 180m gives 14.3.
- source_rank: 1
- proposed_action: None needed; the printed result is right.
- applied: false
- fingerprint: 16d16c25b1bf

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
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Every asset, liability, duration and funded ratio recomputed in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 114-115, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 200-205, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Exam RET 201 curated past exam workbook, tab RPIRM-Spring23-Q4, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx
- note: Matches the source.
