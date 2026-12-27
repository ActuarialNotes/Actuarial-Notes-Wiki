---
target: questions/exam-ila-201u/ila201u-ilalfmu-2023f-q7.md
created: 2026-12-23
---

## [F-001] A dropped item was still shown
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c (ii)
- claim: The AG 48 reserve was asked for and answered.
- evidence: The SOA marks item (ii) "NO LONGER RELEVANT".
- source_rank: 1
- applied: true
- fingerprint: 40e826ca032f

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

## [F-003] The r-ratio is upside down
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- severity: major
- status: open
- locus: Part a (ii), answer
- claim: The answer gives the r-ratio as max(1, GMF/FV).
- evidence: VM-20 Section 3.B.5.d.iv (2022) divides the actual fund value by the fund value needed to keep the policy in force, and caps it at 1. The SOA's own Spring 2023 Question 7 uses min(5,000/34,350, 1) = 0.15.
- source_rank: 1
- proposed_action: Add a marked note: r = min(FV/GMF, 1).
- applied: false
- fingerprint: 619f3b2b3042

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/111c
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every word, table and point value of the question and answer compared with the SOA's documents. VM-20 reserve of 95 recomputed. Concepts and parts checked against the current syllabus.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 52-53, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 82-85, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf; NAIC Valuation Manual, 2022 edition, VM-20 Section 3.B.5.d, PDF pp. 47-48, sha256:803e9c23ae8a26abf8bdfda8452cb7bedbd223bc6ad90454d6cff7bea19e0023 — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_2022_edition.pdf
- note: Matches the SOA's question and model solution.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/69e5
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Answered by the editor's note under the answer. VM-20 Section 3.B.5.d caps fund value over the funding needed at 1.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/69e5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The editor's note checked: its figures, wording and place. VM-20 Section 3.B.5.d caps fund value over the funding needed at 1. The rest was compared with the SOA's documents earlier today and hasn't changed since.
- sources_checked: SOA ILA 201U Curated Past Exam Questions, pp. 52-53, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 201U Curated Past Exam Solutions, pp. 82-85, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf; SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf; NAIC Valuation Manual, 2022 edition, VM-20 Section 3.B.5.d, PDF pp. 47-48, sha256:803e9c23ae8a26abf8bdfda8452cb7bedbd223bc6ad90454d6cff7bea19e0023 — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_2022_edition.pdf
- note: Matches the SOA's question and answer, with the SOA's slip marked in a note.
