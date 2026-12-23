---
target: questions/exam-gh-201c/gh201c-ghvrc-2024f-q1.md
created: 2026-12-23
---

## [F-001] Terms were numbered from (iii)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a, question and answer
- claim: The five terms ran from (iii) to (vii), and the reporting date had run into the incurral date.
- evidence: They are the first five items of the question.
- source_rank: 1
- proposed_action: Numbered them from (i) and split the line.
- applied: true
- fingerprint: 3658add0b9e6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Numbered them from (i) and split the line.

## [F-002] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, question
- claim: Part b relies on the claims, membership and premiums, which the page did not show.
- evidence: The SOA's workbook gives the claims, membership and premiums in tab GH VRC Fall 24 #1 DATA; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the claims, membership and premiums from the SOA's workbook.
- applied: true
- fingerprint: 16148b17eea4

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Copied the claims, membership and premiums from the SOA's workbook.

## [F-003] The answer tables were scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, answer
- claim: The factor table was headed as claims, its months stood under the wrong heading, and the comments on each month had fallen out of the last table.
- evidence: The SOA's workbook shows month-to-month factors there and a comment beside each incurral month.
- source_rank: 1
- proposed_action: Rebuilt the heading and put the comments and total back in the table.
- applied: true
- fingerprint: e3116ec1f12b

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Rebuilt the heading and put the comments and total back in the table.

## [F-004] The valuation month is a month late
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b
- claim: The question asks for the IBNR as of June 20X2.
- evidence: The paid claims stop at May 20X2, and the answer uses May as the latest month.
- source_rank: 1
- proposed_action: Mention this in a note.
- applied: false
- fingerprint: e2fa5792949d

## [F-005] The SOA's logo stood in the question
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

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: Took them out.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the development factors, both averages, both completion factors and the $675,996 IBNR recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2024, Q1, pp. 41-43, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2024, Q1, pp. 70-73, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 24 #1 DATA, GH VRC Fall 24 #1 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.
