---
target: questions/exam-inv-101/inv101-qfipm-2022f-q2.md
created: 2026-12-23
---

## [F-001] Table in a picture
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: minor
- status: open
- locus: part b
- claim: The working table was a picture.
- evidence: The SOA prints the figures (SOA, INV 101 Curated Past Exam Questions, question 18, pp. 101-102; SOA, INV 101 Curated Past Exam Solutions, question 18, pp. 166-168). The page now matches.
- source_rank: 1
- proposed_action: Copy it from the source.
- applied: true
- fingerprint: baade69dbbcb

## [F-002] Attribution results 100 times too large
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: major
- status: open
- locus: part b
- claim: The SOA gives 8.18%, 0.89%, -8.45% and a total of 0.62%, and its examiner calls 0.0818% wrong.
- evidence: The portfolio returned 3.1212% and the index 3.115%, a difference of 0.0062%. The three effects are 0.0818%, 0.0089% and -0.0845%. Part c also prints "+ 1" for "+ I". (SOA, INV 101 Curated Past Exam Questions, question 18, pp. 101-102; SOA, INV 101 Curated Past Exam Solutions, question 18, pp. 166-168)
- source_rank: 1
- proposed_action: Add a note: the effects are 0.0818%, 0.0089% and -0.0845%, and the total is 0.0062%.
- applied: false
- fingerprint: a850eb14e5c9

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
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 18, pp. 101-102, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 18, pp. 166-168, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf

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
- sources_checked: SOA, INV 101 Curated Past Exam Questions, question 18, pp. 101-102, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf; SOA, INV 101 Curated Past Exam Solutions, question 18, pp. 166-168, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf
