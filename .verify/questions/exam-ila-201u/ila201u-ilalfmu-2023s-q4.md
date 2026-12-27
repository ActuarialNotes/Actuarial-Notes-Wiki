---
target: questions/exam-ila-201u/ila201u-ilalfmu-2023s-q4.md
created: 2026-12-23
---

## [F-001] The answer had no figures
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, answer
- claim: The answer listed the steps and sent the reader to a workbook.
- evidence: SOA curated questions workbook, tab S23 Q4 Solution: GAAP reserve 37,164.46, AOCI 1,356.14.
- source_rank: 1
- applied: true
- fingerprint: a37a91417608

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every word, table and point value of the question and answer compared with the SOA's documents. Reserves of 38,520.61 and 37,164.46 and the 1,356.14 recomputed from the given rates. Concepts and parts checked against the current syllabus.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 63-65, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 97-99, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U curated questions workbook, tab S23 Q4 Solution, sha256:5b600f92bb1da4f2a623efc84c206be71759bd5c7c4ca14529f68bd2afb304c4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf
- note: Matches the SOA's question and model solution.
