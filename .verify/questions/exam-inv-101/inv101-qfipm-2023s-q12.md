---
target: questions/exam-inv-101/inv101-qfipm-2023s-q12.md
created: 2026-12-23
---

## [F-001] Scrambled statements
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: major
- status: open
- locus: part d
- claim: The income statement and balance sheet had lost their columns.
- evidence: The SOA prints both statements whole (SOA, INV 101 Curated Past Exam Questions, question 17, pp. 36-39; SOA, INV 101 Curated Past Exam Solutions, question 17, pp. 62-65). The page now matches.
- source_rank: 1
- proposed_action: Copy it from the source.
- applied: true
- fingerprint: 68df6705286f

## [F-002] Statement figures and a ratio misnamed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: minor
- status: open
- locus: part d
- claim: Company C's operating income prints as 1,800, and the answer calls 51% and 76% debt to equity.
- evidence: 19,000 - 14,000 - 3,000 is 2,000. 5,000/9,900 and 8,500/11,200 are debt to assets. (SOA, INV 101 Curated Past Exam Questions, question 17, pp. 36-39; SOA, INV 101 Curated Past Exam Solutions, question 17, pp. 62-65)
- source_rank: 1
- proposed_action: Add a note: the ratios are debt to assets.
- applied: false
- fingerprint: 876314fa15a2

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
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 17, pp. 36-39, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 17, pp. 62-65, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf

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
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 17, pp. 36-39, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 17, pp. 62-65, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf
