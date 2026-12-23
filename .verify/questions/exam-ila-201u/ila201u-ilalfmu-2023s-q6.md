---
target: questions/exam-ila-201u/ila201u-ilalfmu-2023s-q6.md
created: 2026-12-23
---

## [F-001] A concept did not fit
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- severity: nit
- status: open
- locus: Concepts
- claim: Limited fluctuation credibility is tested only in part (a), which was dropped.
- evidence: The SOA marks parts (a) and (b) "NO LONGER RELEVANT".
- source_rank: 1
- applied: true
- fingerprint: ff77a00e397b

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Lines were broken mid-sentence
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- severity: nit
- status: open
- locus: Question and answers
- claim: Some sentences were cut in two.
- evidence: Joined to read as in the SOA's PDFs.
- source_rank: 1
- applied: true
- fingerprint: 5d0190495d4b

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] The mortality improvement rule is out of date
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, statement A, answer
- claim: The answer says improvement can't be projected past the valuation date.
- evidence: VM-20 Section 9.C.7.f (2022 edition and since): twenty years of future mortality improvement that the company anticipates beyond the valuation date is applied to the prudent estimate assumptions, up to the SOA's published factors. Improvement stops at the valuation date only in the company experience rates and the industry table (9.C.2.h, 9.C.3.g).
- source_rank: 1
- proposed_action: Add a marked note: since the 2022 Valuation Manual, up to 20 years of future improvement, no greater than the SOA's published factors, is applied to the prudent estimate.
- applied: false
- fingerprint: 250ceed43c68

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every word, table and point value of the question and answer compared with the SOA's documents. No calculations in this question. Concepts and parts checked against the current syllabus.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 69-70, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 103-105, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf; NAIC Valuation Manual, 2022 edition, VM-20 Section 9.C, PDF pp. 90, 92, 106, sha256:803e9c23ae8a26abf8bdfda8452cb7bedbd223bc6ad90454d6cff7bea19e0023 — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_2022_edition.pdf
- note: Matches the SOA's question and model solution.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/69e5
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Answered by the editor's note under the answer. VM-20 Section 9.C.7.f and 9.C.2.h and 9.C.3.g, 2022 edition, support the note's wording.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/69e5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The editor's note checked: its figures, wording and place. VM-20 Section 9.C.7.f and 9.C.2.h and 9.C.3.g, 2022 edition, support the note's wording. The rest was compared with the SOA's documents earlier today and hasn't changed since.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 69-70, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 103-105, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf; NAIC Valuation Manual, 2022 edition, VM-20 Section 9.C, PDF pp. 90, 92, 106, sha256:803e9c23ae8a26abf8bdfda8452cb7bedbd223bc6ad90454d6cff7bea19e0023 — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_2022_edition.pdf
- note: Matches the SOA's question and answer, with the SOA's slip marked in a note.
