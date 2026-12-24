---
target: questions/exam-ila-201u/ila201u-ilalfmu-2024s-q8.md
created: 2026-12-23
---

## [F-001] The points were wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- severity: nit
- status: open
- locus: Question
- claim: The question showed 7 points.
- evidence: SOA curated questions PDF: 9 points.
- source_rank: 1
- applied: true
- fingerprint: e2b5b689fa6a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Answer to a part that is no longer on this exam
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a, answer (ii)
- claim: The range of appraisal values stood in the answer with no question for it.
- evidence: SOA curated questions PDF marks (a)(ii) not relevant. The answer is removed and noted.
- source_rank: 1
- applied: true
- fingerprint: c556d7362b78

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] A table was split or scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, answer
- claim: Two rows stood outside their table, and two tables were pictures with lines through the figures.
- evidence: SOA curated PDFs, same question. The table is rebuilt from the printed one.
- source_rank: 1
- applied: true
- fingerprint: 85becbc6cfa5

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] AMW is printed for ANW
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, answer (iv)
- claim: The formula reads "EV = AMW + IBV".
- evidence: The next line defines ANW, adjusted net worth, and 300 + 1,609 = 1,909.
- source_rank: 1
- proposed_action: Add a marked note: AMW is ANW.
- applied: false
- fingerprint: d343a712c827

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every word, table and point value of the question and answer compared with the SOA's documents. Book profits, cost of capital, inforce values and embedded values recomputed in all five years. Concepts and parts checked against the current syllabus.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 37-39, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 58-62, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf
- note: Matches the SOA's question and model solution.
