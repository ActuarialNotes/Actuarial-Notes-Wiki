---
target: questions/exam-gh-201c/gh201c-ghvrc-2023f-q5.md
created: 2026-12-23
---

## [F-001] An instruction sat in the wrong part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts b and c, questions
- claim: "State any assumptions and show your work." opened part c.
- evidence: The SOA's question prints it at the end of part b, which has the calculation.
- source_rank: 1
- proposed_action: Moved it to part b.
- applied: true
- fingerprint: af3d33009885

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Moved it to part b.

## [F-002] Examiner comments stood in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part d, answer
- claim: The answer opened with the question again and the examiners' comment.
- evidence: The SOA prints the comment apart from the answer.
- source_rank: 1
- proposed_action: Moved the comment to the Examiner Report.
- applied: true
- fingerprint: 8355eac91f19

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Moved the comment to the Examiner Report.

## [F-003] Categories and types shared a cell
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, answer table
- claim: Six rows held the category and the type of expense in one cell.
- evidence: The SOA has a column for each.
- source_rank: 1
- proposed_action: Split them and corrected the spelling of acquisition.
- applied: true
- fingerprint: 4f02fc0c2aeb

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Split them and corrected the spelling of acquisition.

## [F-004] One year of other expenses is off by 1
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part e, statement for scenario 2, year 3
- claim: Other expenses are 60.00 and profit is 91.75.
- evidence: Other expenses are 59 in every year after the first, so year 3 should show 59.00 and a profit of 92.75. Total profit is then 331, the same as in scenario 1.
- source_rank: 1
- proposed_action: Mention this in a note.
- applied: false
- fingerprint: 8286cc84f76d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; both expense splits, both contractual service margins and each year of the two statements recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2023, Q5, pp. 70-72, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2023, Q5, pp. 129-134, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH VRC Fall 23 #5, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-004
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
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2023, Q5, pp. 70-72, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2023, Q5, pp. 129-134, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH VRC Fall 23 #5, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The note says what the source says, in the right place.
