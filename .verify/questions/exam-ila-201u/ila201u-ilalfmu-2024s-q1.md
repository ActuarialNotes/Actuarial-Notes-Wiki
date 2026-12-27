---
target: questions/exam-ila-201u/ila201u-ilalfmu-2024s-q1.md
created: 2026-12-23
---

## [F-001] The data tables were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- severity: minor
- status: open
- locus: Question
- claim: The mortality, interest and projection tables were only in the workbook.
- evidence: SOA workbook, tab S24 Q1(b),(c) Question. They are now in the question.
- source_rank: 1
- applied: true
- fingerprint: c967b71d1419

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] The answers were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts b and c, answers
- claim: The answers only linked to a workbook.
- evidence: SOA workbook, tab S24 Q1 Solution: MRB of 515.63 and AOCI of -5.07.
- source_rank: 1
- applied: true
- fingerprint: 1db1b950d1f6

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every word, table and point value of the question and answer compared with the SOA's documents. Both scenarios recomputed from the question data: fee ratio 9.7056%, MRB of 515.63 and 520.70, AOCI of -5.07. Concepts and parts checked against the current syllabus.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 21-22, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 31-33, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U curated questions workbook, tab S24 Q1(b),(c) Question; S24 Q1 Solution, sha256:5b600f92bb1da4f2a623efc84c206be71759bd5c7c4ca14529f68bd2afb304c4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf
- note: Matches the SOA's question and model solution.
