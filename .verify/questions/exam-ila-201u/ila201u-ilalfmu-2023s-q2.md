---
target: questions/exam-ila-201u/ila201u-ilalfmu-2023s-q2.md
created: 2026-12-23
---

## [F-001] Part (a)'s answer sat under part (b)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts a and b, answers
- claim: Most of the answer to part (a), and a second copy of part (b)'s question, were under part (b).
- evidence: SOA curated solutions PDF, Spring 2023 Question 2.
- source_rank: 1
- applied: true
- fingerprint: 394acf002832

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] The results table was scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, answer
- claim: Figures were cut in two and columns had no headings.
- evidence: SOA curated solutions PDF, Spring 2023 Question 2(b).
- source_rank: 1
- applied: true
- fingerprint: a56e2c88643a

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] The year 5 maturity value counts policies that have already ended by death
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, answer, item (2)
- claim: The maturity value is the full index account value of 1,221,340 less the year 5 deaths, or 1,210,946.
- evidence: Only 0.97523 of the policies are left at the end of year 5, so maturities are 1,191,086, the decremented value in the question's own table. With it, and the SOA's other steps, the year 2 embedded derivative is 238,463 and the host value 839,872, not 242,367 and 842,888.
- source_rank: 1
- proposed_action: Add a marked note: maturity should be 1,191,086, which gives 238,463 and 839,872 at year 2.
- applied: false
- fingerprint: bacab0a42417

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every word, table and point value of the question and answer compared with the SOA's documents. Every figure of the calculated table reproduced by the SOA's method. Concepts and parts checked against the current syllabus.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 58-59, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 90-93, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf
- note: Matches the SOA's question and model solution.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/69e5
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Answered by the editor's note under the answer. 1,191,086, 238,463 and 839,872 recomputed.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/69e5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The editor's note checked: its figures, wording and place. 1,191,086, 238,463 and 839,872 recomputed. The rest was compared with the SOA's documents earlier today and hasn't changed since.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 58-59, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 90-93, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf
- note: Matches the SOA's question and answer, with the SOA's slip marked in a note.
