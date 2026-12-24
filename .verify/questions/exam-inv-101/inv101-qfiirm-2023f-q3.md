---
target: questions/exam-inv-101/inv101-qfiirm-2023f-q3.md
created: 2026-12-23
---

## [F-001] Two of the three parts were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: critical
- status: open
- locus: parts b and c
- claim: Only part a was on the page. The question and answers for b and c were inside pictures.
- evidence: The SOA prints three parts worth 4 points, with a VaR of 20 when defaults are independent and 30 under the threshold model (SOA, INV 101 Curated Past Exam Questions, question 16, pp. 187-189; SOA, INV 101 Curated Past Exam Solutions, question 16, pp. 331-333). The page now matches.
- source_rank: 1
- proposed_action: Copy it from the source.
- applied: true
- fingerprint: 72448cb17b05

## [F-002] Wrong level named
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: nit
- status: open
- locus: parts a and b
- claim: The SOA says the CDF first exceeds 0.95.
- evidence: A 97.5% VaR uses 0.975. The answers of 20 and 30 are right at that level. (SOA, INV 101 Curated Past Exam Questions, question 16, pp. 187-189; SOA, INV 101 Curated Past Exam Solutions, question 16, pp. 331-333)
- source_rank: 1
- proposed_action: Add a note: read 0.975.
- applied: false
- fingerprint: 88b96f00e846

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
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 16, pp. 187-189, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 16, pp. 331-333, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf
