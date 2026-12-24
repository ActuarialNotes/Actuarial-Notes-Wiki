---
target: questions/exam-ret-201/ret201-retdac-2021s-q5.md
created: 2026-12-23
---

## [F-001] The answers to parts a and b were mixed together and the plan formula was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/00b2
- date: 2026-12-23
- severity: major
- status: open
- locus: Stem; parts a and b
- claim: Tables from the two parts were interleaved, neither answer showed its result, and the question did not give the pension formula or its $3,000 limit.
- evidence: The workbook, tab DAC-Spring21-Q5Ans, sets the parts side by side, with benefit costs of 329,918 and -903,201. The 2021 case study gives the formula on p. 4 and the limit on p. 2.
- source_rank: 1
- proposed_action: Rebuild both answers from the workbook and copy the formula and limit from the case study.
- applied: true
- fingerprint: 50c2f66ecbb6

## [F-002] The change in other comprehensive income is not stated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/00b2
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b
- claim: The question asks for the cost including the change to other comprehensive income, and the solution does not state that change.
- evidence: The solution's own table moves the obligation from 2,418,180 expected to 2,710,631 remeasured, so the loss in other comprehensive income is 292,450.
- source_rank: 1
- proposed_action: Add a note that the remeasurement loss of 292,450 goes to other comprehensive income.
- applied: false
- fingerprint: a21a8b866f26

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/00b2
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/00b2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Obligation, service cost, benefit cost and the freeze recomputed in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 63-64, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 119-120, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Exam RET 201 curated past exam workbook, tab DAC-Spring21-Q5Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx; SOA RETDAC Case Study, Spring/Fall 2021, pp. 2 and 4, sha256:37d385a981c15dc12fff0b9ba7c53cecd0ebb1a53e0ecd1b0ddcc6436e9e0102 — https://www.soa.org/globalassets/assets/files/edu/2021/spring/case-study/ret-dac-case-study.pdf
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
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Obligation, service cost, benefit cost and the freeze recomputed in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 63-64, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 119-120, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Exam RET 201 curated past exam workbook, tab DAC-Spring21-Q5Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx; SOA RETDAC Case Study, Spring/Fall 2021, pp. 2 and 4, sha256:37d385a981c15dc12fff0b9ba7c53cecd0ebb1a53e0ecd1b0ddcc6436e9e0102 — https://www.soa.org/globalassets/assets/files/edu/2021/spring/case-study/ret-dac-case-study.pdf
- note: The answer matches the source, and the editor's note is right.
