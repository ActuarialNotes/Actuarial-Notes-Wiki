---
target: questions/exam-ret-201/ret201-retrpirm-2022f-q4.md
created: 2026-12-23
---

## [F-001] Four parts were run together as one
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/5384
- date: 2026-12-23
- severity: major
- status: open
- locus: Whole question
- claim: The question was filed as one part of 1 point, with the text of parts b, c and d inside part a.
- evidence: The booklet prints parts of 1, 4, 1 and 3 points, 9 in all.
- source_rank: 1
- proposed_action: Split the parts and correct the points.
- applied: true
- fingerprint: 9502b2e37484

## [F-002] The pension deficit is added to liabilities where it should come out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/5384
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b
- claim: The answer raises total liabilities by the pension deficit of Companies A and E, and takes the surplus of B, C and D off liabilities.
- evidence: The deficit is already in the balance sheet's liabilities, so the holistic method takes it out before adding the pension liability, and takes a surplus out of assets. The SOA's Spring 2022 solution to question 5 on the same method does this. Done that way, debt to equity is A 4.85, B 4.02, C 14.46, D 3.24, E 9.12 (printed 5.28, 3.95, 14.28, 3.09, 9.23) and asset to equity is B 4.95, C 15.41, D 4.10 (printed 5.02, 15.60, 4.25). The long-term debt ratios and the choice of Company B stand.
- source_rank: 1
- proposed_action: Add a note giving the corrected ratios.
- applied: false
- fingerprint: db3634e4cb63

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
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. All ratios and the equity capital table recomputed in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 86-87, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 150-151, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Exam RET 201 curated past exam workbook, tab RPIRM-Fall22-Q4, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx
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
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. All ratios and the equity capital table recomputed in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 86-87, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 150-151, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Exam RET 201 curated past exam workbook, tab RPIRM-Fall22-Q4, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx
- note: The answer matches the source, and the editor's note is right.
