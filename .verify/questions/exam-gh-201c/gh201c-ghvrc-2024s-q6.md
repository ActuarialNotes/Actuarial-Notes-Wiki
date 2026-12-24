---
target: questions/exam-gh-201c/gh201c-ghvrc-2024s-q6.md
created: 2026-12-23
---

## [F-001] A label stood in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b(ii), question
- claim: A learning objective label was printed between (ii) and the text.
- evidence: The SOA uses it to sort questions; it isn't part of this one.
- source_rank: 1
- proposed_action: Took it out.
- applied: true
- fingerprint: 9810e3e2d342

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Took it out.

## [F-002] Points were missing from some parts
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: major
- status: open
- locus: Part headings and total points
- claim: Some parts showed no points, and the question counted for 3.
- evidence: The SOA's question prints the points of each part beside a learning objective label. They add up to 10.
- source_rank: 1
- proposed_action: Moved the points into the part headings, took out the labels and set the total to 10.
- applied: true
- fingerprint: 4d97f643bbfa

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Moved the points into the part headings, took out the labels and set the total to 10.

## [F-003] Items were numbered wrongly
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts c and d, questions and answers
- claim: The lists ran from (vi) to (x) and from (iv) to (vi), and the points under QDIPC and CDIPC had lost their level.
- evidence: The SOA's question numbers both lists from (i).
- source_rank: 1
- proposed_action: Renumbered the lists and nested the points.
- applied: true
- fingerprint: d8e069c662cc

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Renumbered the lists and nested the points.

## [F-004] An instruction sat in the wrong part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts d and e, questions
- claim: "State any assumptions and show your work." opened part e.
- evidence: The SOA's question prints it at the end of part d, which has the calculation.
- source_rank: 1
- proposed_action: Moved it to part d.
- applied: true
- fingerprint: eb1e48efc8ed

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Moved it to part d.

## [F-005] Three tables had run together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: nit
- status: open
- locus: Stem, thresholds
- claim: The EP3, CDIPC and QDIPC tables shared one heading row, and the QDIPC column names were spread over four rows.
- evidence: The SOA prints them as separate tables.
- source_rank: 1
- proposed_action: Separated them.
- applied: true
- fingerprint: 78fb2b9064f2

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: Separated them.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; each certificate in both provinces and the totals of 529,975, 41,000, 176,525 and 706,500 recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2024, Q6, pp. 126-128, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2024, Q6, pp. 230-235, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Spring 24 #6, GH VRC Spring 24 #6 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's.
