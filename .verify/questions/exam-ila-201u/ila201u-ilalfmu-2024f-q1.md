---
target: questions/exam-ila-201u/ila201u-ilalfmu-2024f-q1.md
created: 2026-12-23
---

## [F-001] Formulas were broken across lines
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- severity: nit
- status: open
- locus: Parts a and b, answers
- claim: Exponents such as "1.045^-10" were cut in two.
- evidence: SOA curated solutions PDF, Question 1.
- source_rank: 1
- applied: true
- fingerprint: 78e0fc8ed2c6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] The question was repeated in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, answer
- claim: The question's table stood in the answer a second time.
- evidence: SOA curated solutions PDF. The copy is removed.
- source_rank: 1
- applied: true
- fingerprint: 80c5cccc4db8

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] Examiners' comments sat in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, answer
- claim: The examiners' comments opened the answer.
- evidence: SOA curated solutions PDF, "Commentary on Question". They are now under Examiner Report.
- source_rank: 1
- applied: true
- fingerprint: b8835320cc67

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] Two sums are out by 1
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, answers (i) and (ii)
- claim: The time 0 LFPB is printed as 1,006,396.91 and the AOCI as 22,697.59.
- evidence: The printed terms add to 1,006,395.91, and 551,059.92 - 528,363.33 = 22,696.59. The DPL is 0 either way.
- source_rank: 1
- proposed_action: Add a marked note: 1,006,395.91 and 22,696.59.
- applied: false
- fingerprint: caf4b7f3772b

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:09Z/5fc3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every word, table and point value of the question and answer compared with the SOA's documents. Every present value, the 40,909.09 DAC and the 45,017.28 DPL recomputed. Concepts and parts checked against the current syllabus.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 5-8, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 5-11, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf
- note: Matches the SOA's question and model solution.
