---
target: questions/exam-ila-201u/ila201u-ilalfmu-2023f-q3.md
created: 2026-12-23
---

## [F-001] Other questions were printed inside part c
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:07Z/f53c
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c to the end of the page
- claim: Nineteen other questions, from Fall 2023 Question 5 to Fall 2022 Question 10, ran on after part c and into a false part d.
- evidence: SOA curated questions PDF, p. 46: Question 3 ends at part (c). The extra text is removed.
- source_rank: 1
- applied: true
- fingerprint: e0402f1df958

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:07Z/f53c
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Part c had no answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:07Z/f53c
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, answer
- claim: The page gave another question's answer.
- evidence: SOA solutions workbook, tab F23 Q3(c) Solutions: a remeasurement gain of 18,629.48.
- source_rank: 1
- applied: true
- fingerprint: 44d06c4b539d

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:07Z/f53c
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] The points were wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:07Z/f53c
- date: 2026-12-23
- severity: nit
- status: open
- locus: Question
- claim: The question showed 16 points.
- evidence: SOA curated questions PDF: 12 points, 5 + 4 + 3.
- source_rank: 1
- applied: true
- fingerprint: 03d7b38bc6f1

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:07Z/f53c
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] The wrong duration is named
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:07Z/f53c
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, examiner report
- claim: It speaks of elevated mortality "in duration 3" and "in year 3".
- evidence: The question puts the 60% mortality in 2026, which is policy year 4 for contracts issued on January 1, 2023.
- source_rank: 1
- proposed_action: Add a marked note: the higher mortality is in policy year 4.
- applied: false
- fingerprint: 1cbf7ddcba20

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:07Z/f53c
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every word, table and point value of the question and answer compared with the SOA's documents. Reserves of 690,134, 609,465 and 590,835 and DAC of 67,921.62 recomputed from the mortality and discount rates. Concepts and parts checked against the current syllabus.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 45-46, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 72-74, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U curated questions workbook, tab F23 Q3(a)(b)(c); F23 Q3(a) Solution; F23 Q3(b) Solution; F23 Q3(c) Solutions, sha256:5b600f92bb1da4f2a623efc84c206be71759bd5c7c4ca14529f68bd2afb304c4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf
- note: Matches the SOA's question and model solution.

## [C-002] Correction to F-001
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/0edf
- date: 2026-12-23
- note: The text removed was sixteen other questions, from Fall 2023 Question 5 to Fall 2022 Question 7, not nineteen. None of these has a page of its own yet, and nor do Fall 2022 Questions 8, 9 and 10.
