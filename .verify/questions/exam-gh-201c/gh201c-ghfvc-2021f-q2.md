---
target: questions/exam-gh-201c/gh201c-ghfvc-2021f-q2.md
created: 2026-12-23
---

## [F-001] The examiners' comment was inside the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c
- claim: The answer opened with the question again and the examiners' comment, and the table ran the issue dates into its headings.
- evidence: The SOA's PDFs print the comment apart from the answer and give issue dates their own row.
- source_rank: 1
- proposed_action: Moved the comment under Examiner Report, removed the repeat and gave the issue dates a row.
- applied: true
- fingerprint: cce83bc3bb11

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Moved the comment under Examiner Report, removed the repeat and gave the issue dates a row.

## [F-002] The total leaves out the group policy
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, last table
- claim: The total tax is given as $7,922.
- evidence: The three policies' taxes are $767, $404 and $7,154, which add to $8,326 before rounding. The SOA's Total column adds only the first and third policies on most rows, though its own last line says to sum all three.
- source_rank: 1
- proposed_action: Add a marked note giving a total of $8,326.
- applied: false
- fingerprint: ed5be0d484d6

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; every step for the three policies recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVCC, Fall 2021, Q2, pp. 93-94, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVCC, Fall 2021, Q2, pp. 173-179, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVCC Fall 21 #2, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.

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
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVCC, Fall 2021, Q2, pp. 93-94, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVCC, Fall 2021, Q2, pp. 173-179, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVCC Fall 21 #2, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The note says what the source says, in the right place.
