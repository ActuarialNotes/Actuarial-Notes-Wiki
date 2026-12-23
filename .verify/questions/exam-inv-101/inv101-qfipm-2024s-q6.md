---
target: questions/exam-inv-101/inv101-qfipm-2024s-q6.md
created: 2026-12-23
---

## [F-001] Broken lines
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: nit
- status: open
- locus: parts a and c
- claim: Lines of the working were cut in the middle.
- evidence: The SOA prints whole lines (SOA, INV 101 Curated Past Exam Questions, question 34, pp. 132-134; SOA, INV 101 Curated Past Exam Solutions, question 34, pp. 222-226). The page now matches.
- source_rank: 1
- proposed_action: Copy it from the source.
- applied: true
- fingerprint: fb2237e6dad7

## [F-002] Maximum Sharpe ratio and weights are wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: major
- status: open
- locus: part c
- claim: The SOA gives a Sharpe ratio of 0.6 and a weight of 1.25 for portfolio A, then prints 1.5 and 6.5 for the weights.
- evidence: (0.4^2 + 0.4^2/(1 - 0.2^2))^0.5 is 0.57. The printed formula for weight A gives 0.78, so the market weight is about -6.03. The excess return stays 12.25%. (SOA, INV 101 Curated Past Exam Questions, question 34, pp. 132-134; SOA, INV 101 Curated Past Exam Solutions, question 34, pp. 222-226)
- source_rank: 1
- proposed_action: Add a note: the Sharpe ratio is 0.57 and the weights are 0.78, 6.25 and about -6.03.
- applied: false
- fingerprint: 5fb7f22a40d5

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
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 34, pp. 132-134, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 34, pp. 222-226, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The editor's note gives the right figures. The finding was wrong on one point: the formula as printed does give 1.25. The SOA divides B's term by B's active risk where A's belongs, and the right weight is 0.78.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, figures and points compared with the SOA document; every calculation recomputed; each editor's note checked
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 34, pp. 132-134, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 34, pp. 222-226, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf
