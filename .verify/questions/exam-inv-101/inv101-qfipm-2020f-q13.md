---
target: questions/exam-inv-101/inv101-qfipm-2020f-q13.md
created: 2026-12-23
---

## [F-001] Formulas in pictures and facts in the wrong part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: minor
- status: open
- locus: parts b to e
- claim: Formulas stood in pictures, and facts for parts c and e stood at the end of the part before.
- evidence: The SOA prints the formulas, and the facts at the head of the part that uses them (SOA, INV 101 Curated Past Exam Questions, question 1, pp. 164-166; SOA, INV 101 Curated Past Exam Solutions, question 1, pp. 286-290). The page now matches.
- source_rank: 1
- proposed_action: Copy it from the source.
- applied: true
- fingerprint: b13527580abc

## [F-002] Misprint and wrong variance in the SOA answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: minor
- status: open
- locus: part b
- claim: The SOA prints ln(1/10), and gives 0.0475 as a variance of p(Z).
- evidence: The value used is ln(1/40). 0.0475 = 0.05 x 0.95 is the variance of the default indicator. The variance of p(Z) is 0.0075. (SOA, INV 101 Curated Past Exam Questions, question 1, pp. 164-166; SOA, INV 101 Curated Past Exam Solutions, question 1, pp. 286-290)
- source_rank: 1
- proposed_action: Add a note with both readings.
- applied: false
- fingerprint: 570ceb7f5d13

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page, copied from the SOA document named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, figures and points compared with the SOA document; every calculation recomputed; wording the SOA has crossed out checked on the page image; concept tags read against the question
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 1, pp. 164-166, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 1, pp. 286-290, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The editor's note on the page gives the right reading, checked against the SOA document and recomputed.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, figures and points compared with the SOA document; every calculation recomputed; each editor's note checked
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 1, pp. 164-166, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 1, pp. 286-290, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf
