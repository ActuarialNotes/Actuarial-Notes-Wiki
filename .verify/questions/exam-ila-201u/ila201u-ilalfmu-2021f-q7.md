---
target: questions/exam-ila-201u/ila201u-ilalfmu-2021f-q7.md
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
- claim: The action level table was half picture and half broken rows.
- evidence: SOA curated PDFs, same question. The table is rebuilt from the printed one.
- source_rank: 1
- applied: true
- fingerprint: 196bc7919b1f

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] The ACL formula was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, answer
- claim: The line read "ACL =" with nothing after it.
- evidence: SOA questions and solutions PDFs, Question 7(c).
- source_rank: 1
- applied: true
- fingerprint: 5409fc31a4e0

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] The lowest level has the wrong name
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, answer, action level table
- claim: Below 70% is labelled "Authorized Control", the same as 70-100%.
- evidence: The SOA's March 2026 solution to Question 5(c) names the level below 70% the Mandatory Control Level.
- source_rank: 1
- proposed_action: Add a marked note: below 70% is the Mandatory Control Level.
- applied: false
- fingerprint: 36e802130117

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/5693
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every word, table and point value of the question and answer compared with the SOA's documents. Total adjusted capital of 14, each risk charge, the ACL of 6.0267 and the 232% ratio recomputed. Concepts and parts checked against the current syllabus.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 133-135, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 201-205, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf; SOA ILA 201U Solutions, March 2026, Question 5(c), sha256:02fade98bc5fb0820f95bcd6582048ccea9d1f1122151bf0c3e8ab3ba9b2f720 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ila201u-solution.pdf
- note: Matches the SOA's question and model solution.
