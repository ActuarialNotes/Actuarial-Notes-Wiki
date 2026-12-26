---
target: questions/exam-inv-101/inv101-qfipm-2022s-q6.md
created: 2026-12-23
---

## [F-001] A part no longer on the course
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: major
- status: open
- locus: parts a and d
- claim: Part a was still asked, and part d mixed old and new wording on infrastructure.
- evidence: The SOA prints part a crossed out and "Infrastructure" replaced by "Private equity and hedge fund" (SOA, INV 101 Curated Past Exam Questions, question 15, pp. 95-97; SOA, INV 101 Curated Past Exam Solutions, question 15, pp. 158-161). The page now matches.
- source_rank: 1
- proposed_action: Copy it from the source.
- applied: true
- fingerprint: f999d3d5b68b

## [F-002] Fund B's risk misprinted
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: minor
- status: open
- locus: part c
- claim: The SOA uses 6% for Fund B's standard deviation and prints ratios of "1.4%/1.3%".
- evidence: The question gives 7%, so the ratio is 9%/7% = 1.29. The ratios are 1.4 and 1.3, not percentages. Fund A still ranks first. (SOA, INV 101 Curated Past Exam Questions, question 15, pp. 95-97; SOA, INV 101 Curated Past Exam Solutions, question 15, pp. 158-161)
- source_rank: 1
- proposed_action: Add a note: read 7%, and 1.4 and 1.3.
- applied: false
- fingerprint: e455ee17ec04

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
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 15, pp. 95-97, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 15, pp. 158-161, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf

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
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 15, pp. 95-97, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 15, pp. 158-161, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf
