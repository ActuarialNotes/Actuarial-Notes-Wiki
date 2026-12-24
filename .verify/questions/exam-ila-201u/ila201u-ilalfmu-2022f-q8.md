---
target: questions/exam-ila-201u/ila201u-ilalfmu-2022f-q8.md
created: 2026-12-23
---

## [F-001] Statement F is false under the current rule
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- severity: major
- status: open
- locus: Part a, statement F, answer
- claim: The answer says results need no allocation to contracts when the reserve equals the standard scenario amount.
- evidence: VM-21 Section 3.F and Section 12 (2022): the aggregate reserve is allocated to the contracts, as cash surrender value plus a share of the excess. Since 2020 the reserve has been the stochastic reserve plus any additional standard projection amount, and no longer a standard scenario amount.
- source_rank: 1
- proposed_action: Add a marked note: under VM-21 since 2020 the statement is false, and the aggregate reserve is always allocated.
- applied: false
- fingerprint: 4b8bfe1e1c1d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every word, table and point value of the question and answer compared with the SOA's documents. No calculations in this question. Concepts and parts checked against the current syllabus.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 91-93, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 133-136, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf; NAIC Valuation Manual, 2022 edition, VM-21 Sections 3 and 12, PDF pp. 138-139, 206, sha256:803e9c23ae8a26abf8bdfda8452cb7bedbd223bc6ad90454d6cff7bea19e0023 — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_2022_edition.pdf
- note: Matches the SOA's question and model solution.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/69e5
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Answered by the editor's note under the answer. VM-21 Sections 3.A, 3.F and 12, 2022 edition, support the note.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/69e5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The editor's note checked: its figures, wording and place. VM-21 Sections 3.A, 3.F and 12, 2022 edition, support the note. The rest was compared with the SOA's documents earlier today and hasn't changed since.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 91-93, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 133-136, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf; NAIC Valuation Manual, 2022 edition, VM-21 Sections 3 and 12, PDF pp. 138-139, 206, sha256:803e9c23ae8a26abf8bdfda8452cb7bedbd223bc6ad90454d6cff7bea19e0023 — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_2022_edition.pdf
- note: Matches the SOA's question and answer, with the SOA's slip marked in a note.
