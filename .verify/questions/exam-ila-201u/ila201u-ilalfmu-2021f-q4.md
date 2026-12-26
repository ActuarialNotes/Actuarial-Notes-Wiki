---
target: questions/exam-ila-201u/ila201u-ilalfmu-2021f-q4.md
created: 2026-12-23
---

## [F-001] The table was a picture
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b
- claim: The premium and insurance in force table was an image, so it could not be searched or read aloud.
- evidence: SOA questions PDF, Question 4(b).
- source_rank: 1
- applied: true
- fingerprint: b5ab705ad3af

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] 180 is printed for 108
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, answer (i), Method 2, step 3
- claim: The line reads "1800 – 180 = 1692".
- evidence: SOA solutions PDF, Question 4(b). Step 2 gives 108, and 1,800 - 108 = 1,692.
- source_rank: 1
- proposed_action: Add a marked note: the amount taken off is 108.
- applied: false
- fingerprint: e83cb36cb6ad

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every word, table and point value of the question and answer compared with the SOA's documents. DAC amortization of 105.84 by both methods and DAC tax amortization of 137.08 recomputed. Concepts and parts checked against the current syllabus.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 125-126, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 188-192, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf
- note: Matches the SOA's question and model solution.
