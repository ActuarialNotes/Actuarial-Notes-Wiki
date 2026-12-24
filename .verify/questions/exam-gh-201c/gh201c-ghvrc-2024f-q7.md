---
target: questions/exam-gh-201c/gh201c-ghvrc-2024f-q7.md
created: 2026-12-23
---

## [F-001] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, question
- claim: Part c relies on the tax returns as filed, which the page did not show.
- evidence: The SOA's workbook gives the tax returns as filed in tab GH VRC Fall 24 #7c DATA; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the tax returns as filed from the SOA's workbook.
- applied: true
- fingerprint: 455e5f554c82

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Copied the tax returns as filed from the SOA's workbook.

## [F-002] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d, question
- claim: Part d relies on the 2024 assumptions, which the page did not show.
- evidence: The SOA's workbook gives the 2024 assumptions in tab GH VRC Fall 24 #7d DATA; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the 2024 assumptions from the SOA's workbook.
- applied: true
- fingerprint: 93002308b7f3

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Copied the 2024 assumptions from the SOA's workbook.

## [F-003] The three tax returns had run together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, answer
- claim: The steps of the 2021, 2022 and 2023 returns were stacked under repeated headings, so no figure said which year it was for.
- evidence: The SOA's workbook sets the three returns side by side.
- source_rank: 1
- proposed_action: Rebuilt the answer as one table with a column for each year.
- applied: true
- fingerprint: 5d95d99a8774

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Rebuilt the answer as one table with a column for each year.

## [F-004] The SOA's logo stood in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part d, question
- claim: The question ended with a picture of the SOA's logo and the words Exam GH 201-C.
- evidence: They belong to the booklet's next cover page, not the question.
- source_rank: 1
- proposed_action: Took them out.
- applied: true
- fingerprint: 4054486e23ed

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Took them out.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; every income, expense, carry-forward and tax figure for 2021 to 2024 recomputed, including the $87,000 owing; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2024, Q7, pp. 134-136, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2024, Q7, pp. 247-249, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH VRC Fall 24 #7, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's.
