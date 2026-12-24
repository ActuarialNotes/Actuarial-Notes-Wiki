---
target: questions/exam-inv-101/inv101-ilalam-2023f-q4-2.md
created: 2026-12-23
---

## [F-001] Answer only in pictures
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: major
- status: open
- locus: part a, answer
- claim: The whole answer stood in two pictures.
- evidence: The SOA prints every formula and figure as text (SOA, INV 101 Curated Past Exam Questions, question 44, pp. 152-153; SOA, INV 101 Curated Past Exam Solutions, question 44, pp. 263-265). The page now carries them as text.
- source_rank: 1
- proposed_action: Copy it from the source.
- applied: true
- fingerprint: 7834506a5197

## [F-002] Alternative utility figures are wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: major
- status: open
- locus: part a (i), alternative solution
- claim: The SOA gives utilities of 8.9%, 4.5%, 7.9% and 6.9%, and full credit for choosing mix W.
- evidence: The factor 0.005 is for returns in percent. With decimals it is 0.5, so U = E(R) - 2 x variance. That gives 1.8%, 2.5%, 4.0% and 4.0%, as in the first solution, and W is lowest. (SOA, INV 101 Curated Past Exam Questions, question 44, pp. 152-153; SOA, INV 101 Curated Past Exam Solutions, question 44, pp. 263-265)
- source_rank: 1
- proposed_action: Add a note with the right figures.
- applied: true
- fingerprint: 5c9f50e1394c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The formulas and figures are now text, copied from the SOA solutions.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note gives the right figures. The SOA's own words are unchanged.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, figures and points compared with the SOA document; every calculation recomputed; each editor's note checked
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 44, pp. 152-153, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 44, pp. 263-265, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf
