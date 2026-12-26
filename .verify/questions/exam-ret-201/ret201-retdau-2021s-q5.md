---
target: questions/exam-ret-201/ret201-retdau-2021s-q5.md
created: 2026-12-23
---

## [F-001] The answers were only a link and the plan formula was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/00b2
- date: 2026-12-23
- severity: major
- status: open
- locus: Stem; parts a and b
- claim: Both answers pointed to the workbook, and the question did not give the pension formula or its $3,000 limit.
- evidence: The workbook, tab DAU-Spring21-Q5Ans, holds the working. The 2021 case study gives the formula on p. 4 and the limit on p. 2.
- source_rank: 1
- proposed_action: Copy the working into the answers and the formula and limit into the question.
- applied: true
- fingerprint: c59a92bfb685

## [F-002] The prior service credit is treated as a cost
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/00b2
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts a and b
- claim: The question gives an unamortized prior service credit of $60,000 with $7,000 a year of amortization, and the solution adds the $7,000 to the cost and charges the balance at the freeze.
- evidence: The solution labels the $60,000 a prior service cost. Amortizing a credit lowers the cost: part a would then be 361,787 in place of 375,787, and part b 29,249 in place of 149,249.
- source_rank: 1
- proposed_action: Add a note that the solution reads the $60,000 as a prior service cost, and give 361,787 and 29,249 for a credit.
- applied: false
- fingerprint: bfcf86a0200c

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
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Obligation, service cost, net cost and the curtailment recomputed in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 65-66, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 121-122, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Exam RET 201 curated past exam workbook, tab DAU-Spring21-Q5Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx; SOA RETDAU Case Study, Spring/Fall 2021, pp. 2 and 4, sha256:ae1b9d708009e29557a6c649ab769e05cc97c7af537576163033cea1bd06af82 — https://www.soa.org/globalassets/assets/files/edu/2021/spring/case-study/ret-dau-case-study.pdf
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
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Obligation, service cost, net cost and the curtailment recomputed in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 65-66, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 121-122, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Exam RET 201 curated past exam workbook, tab DAU-Spring21-Q5Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx; SOA RETDAU Case Study, Spring/Fall 2021, pp. 2 and 4, sha256:ae1b9d708009e29557a6c649ab769e05cc97c7af537576163033cea1bd06af82 — https://www.soa.org/globalassets/assets/files/edu/2021/spring/case-study/ret-dau-case-study.pdf
- note: The answer matches the source, and the editor's note is right.
