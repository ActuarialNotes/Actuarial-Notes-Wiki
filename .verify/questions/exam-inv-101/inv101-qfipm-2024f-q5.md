---
target: questions/exam-inv-101/inv101-qfipm-2024f-q5.md
created: 2026-12-23
---

## [F-001] Information ratio uses the wrong risk
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: major
- status: open
- locus: part e (ii)
- claim: The SOA divides by total active risk and gives 0.156.
- evidence: The answer defines the ratio as true active return over true active risk. True active risk is 5%, so the ratio is 1% / 5% = 0.20. (SOA, INV 101 Curated Past Exam Questions, question 39, pp. 143-146; SOA, INV 101 Curated Past Exam Solutions, question 39, pp. 245-250)
- source_rank: 1
- proposed_action: Add a note: the information ratio is 0.20.
- applied: false
- fingerprint: 04c2acc26442

## [F-002] No published answer to part c
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: major
- status: open
- locus: part c
- claim: The SOA's solutions print the examiner's comment for part c and no answer.
- evidence: The information ratio is IC x the root of breadth: A 0.03 x 14.14 = 0.424, B 0.04 x 10 = 0.40, C 0.02 x 14.14 = 0.283, since dependent forecasts add nothing. Manager A is highest. (SOA, INV 101 Curated Past Exam Questions, question 39, pp. 143-146; SOA, INV 101 Curated Past Exam Solutions, question 39, pp. 245-250)
- source_rank: 1
- proposed_action: Add these figures as our own answer.
- applied: false
- fingerprint: 508df75d7957

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, figures and points compared with the SOA document; every calculation recomputed; wording the SOA has crossed out checked on the page image; concept tags read against the question
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 39, pp. 143-146, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 39, pp. 245-250, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: A worked answer, marked as our own, is on the page. Every figure was recomputed separately and agrees.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: A worked answer, marked as our own, is on the page. Every figure was recomputed separately and agrees.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, figures and points compared with the SOA document; every calculation recomputed; each editor's note checked; the worked answer is our own, recomputed separately, and the SOA publishes none
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 39, pp. 143-146, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 39, pp. 245-250, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf

## [C-003] Correction to the F-001 resolution
- entry_type: correction
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- locus: part e (ii)
- note: The resolution of F-001 carries the wrong text. F-001 is closed by the editor's note in part e, which gives an information ratio of 0.20. The worked answer it mentions is part c's, F-002.
