---
target: questions/exam-ila-201u/ila201u-ilalfmu-2021f-q3.md
created: 2026-12-23
---

## [F-001] A table was split or scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, answer
- claim: The table of present values was in two pieces.
- evidence: SOA curated PDFs, same question. The table is rebuilt from the printed one.
- source_rank: 1
- applied: true
- fingerprint: 9d26fe4a0494

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Examiners' comments sat in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, answer
- claim: The examiners' comment opened the answer.
- evidence: SOA solutions PDF, "Commentary on Question". It is now under Examiner Report.
- source_rank: 1
- applied: true
- fingerprint: 1cd1ea74b414

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] A comma is printed as a point
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part d, balance sheet
- claim: Total Cash Capital reads "2.000".
- evidence: SOA solutions PDF, p. 187. The parts, 1,000 + 1,000 + 0, add to 2,000.
- source_rank: 1
- proposed_action: Add a marked note: Total Cash Capital is 2,000.
- applied: false
- fingerprint: 397e5746a92c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every word, table and point value of the question and answer compared with the SOA's documents. The 1.16 size factor, all 20 present values and the C-3 measure of 47.99 recomputed. Concepts and parts checked against the current syllabus.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 122-124, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 183-187, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf
- note: Matches the SOA's question and model solution.
