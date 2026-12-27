---
target: questions/exam-inv-101/inv101-qfipm-2022f-q15.md
created: 2026-12-23
---

## [F-001] Working only in pictures
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: major
- status: open
- locus: parts b to e
- claim: The working stood in six pictures and the examiner's comment on part c was cut short.
- evidence: The SOA prints the formulas, the figures and the full comment (SOA, INV 101 Curated Past Exam Questions, question 11, pp. 180-182; SOA, INV 101 Curated Past Exam Solutions, question 11, pp. 315-318). The page now matches.
- source_rank: 1
- proposed_action: Copy it from the source.
- applied: true
- fingerprint: fda28aa37ba3

## [F-002] Misprints in the SOA formulas
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: minor
- status: open
- locus: part c
- claim: The variance of L prints a square root, and the volatility of S divides by 100 times the root of N.
- evidence: The variance is N x c^2 x (1 - R)^2 x p(1 - p). The volatility of S divides by 100N, which gives the stated 0.1526 over the root of N. (SOA, INV 101 Curated Past Exam Questions, question 11, pp. 180-182; SOA, INV 101 Curated Past Exam Solutions, question 11, pp. 315-318)
- source_rank: 1
- proposed_action: Add a note with both formulas.
- applied: false
- fingerprint: 2b5f14fef6b4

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
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 11, pp. 180-182, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 11, pp. 315-318, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf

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
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 11, pp. 180-182, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 11, pp. 315-318, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf
