---
target: questions/exam-ila-201u/ila201u-ilalfmu-2020f-q10.md
created: 2026-12-23
---

## [F-001] Broken formulas and a stray line
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:02Z/0146
- date: 2026-12-23
- severity: nit
- status: open
- locus: Parts b and c
- claim: The formulas for amortization and DAC were broken inside words, the two rate equations ran together, and "Spring 2025 Exam" stood at the end of the question.
- evidence: SOA solutions PDF, Question 10(b) and (c).
- source_rank: 1
- applied: true
- fingerprint: 0b2a2f75678d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:02Z/0146
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:02Z/0146
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every word, table and point value of the question and answer compared with the SOA's documents. Amortization rates of 2.1342% and 3.4908%, the experience adjustment of 81.03 and the balances of 344.82 and 287.35 recomputed. Concepts and parts checked against the current syllabus.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 179-182, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 270-274, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf
- note: Matches the SOA's question and model solution.
