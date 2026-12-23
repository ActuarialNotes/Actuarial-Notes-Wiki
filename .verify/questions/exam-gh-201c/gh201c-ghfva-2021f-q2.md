---
target: questions/exam-gh-201c/gh201c-ghfva-2021f-q2.md
created: 2026-12-23
---

## [F-001] Two products have each other's premium
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:29Z/3d1a
- date: 2026-12-23
- severity: major
- status: open
- locus: Part h, answer
- claim: The table gives Individual Medicare Supplement a premium of $472 and a PDR of $6.4, and Individual Major Medical $47 and $0.6.
- evidence: The stem and the SOA's workbook give Medicare Supplement $47 and Major Medical $472. Recomputed on the group premium of 1,262, Medicare Supplement is $0.6 thousand and Major Medical is $6.4 thousand.
- source_rank: 1
- proposed_action: Add a marked note giving Medicare Supplement $0.6 and Major Medical $6.4.
- applied: false
- fingerprint: d6cee271fe0d

## [F-002] A year 5 cash flow differs from the stem
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:29Z/3d1a
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts d and f, answer
- claim: The answer uses a year 5 gain of $15 for Individual Major Medical.
- evidence: The stem and the workbook give $5. With $5 the year 5 total is $10 instead of $20. The reserves of $24 and $17 don't change.
- source_rank: 1
- proposed_action: Mention $5 in the same note.
- applied: false
- fingerprint: afb8eed9a985

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:29Z/3d1a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; gains, testing-level reserves (2, 14, 25, 24), the reporting-level reserve (17) and the premium allocation recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVA, Fall 2021, Q2, pp. 15-17, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVA, Fall 2021, Q2, pp. 17-21, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVA Fall 21 #2, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 2 points in the SOA's own text are noted as open.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: A note on the page gives the right figure or fact.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: A note on the page gives the right figure or fact.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the note's wording, place and figures checked against the SOA's answer, the source and a fresh calculation
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVA, Fall 2021, Q2, pp. 15-17, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVA, Fall 2021, Q2, pp. 17-21, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVA Fall 21 #2, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The note says what the source says, in the right place.
