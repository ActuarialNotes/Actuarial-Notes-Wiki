---
target: questions/exam-gh-201c/gh201c-ghvrc-2024f-q5.md
created: 2026-12-23
---

## [F-001] Points were missing from some parts
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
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

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Moved the points into the part headings, took out the labels and set the total to 10.

## [F-002] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, question
- claim: Part b relies on the drug prices, employees and assumptions, which the page did not show.
- evidence: The SOA's workbook gives the drug prices, employees and assumptions in tab GH VRC Fall 24 #5 DATA; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the drug prices, employees and assumptions from the SOA's workbook.
- applied: true
- fingerprint: 07726287e3e3

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Copied the drug prices, employees and assumptions from the SOA's workbook.

## [F-003] Two cost columns had no heading
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, answer
- claim: The first amount in each opt-out table had no label.
- evidence: It is the cost of the employee aged 65, and the total adds the two younger employees.
- source_rank: 1
- proposed_action: Labelled them.
- applied: true
- fingerprint: b167abf6bfbc

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Labelled them.

## [F-004] The price comparison has changed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part a, answer
- claim: The answer says prices are set from the median of seven OECD countries.
- evidence: Since July 1, 2022 the PMPRB compares prices with eleven countries, the PMPRB11 (PMPRB, 2022-23 Departmental Results Report, p. 7).
- source_rank: 3
- proposed_action: Add a marked note that the comparison is now with eleven countries.
- applied: false
- fingerprint: b5e0da62c754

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
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the $17,440 current cost and all four projected totals recomputed, with the 9% sales tax and 90% loss ratio; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2024, Q5, p. 133, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2024, Q5, pp. 244-246, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 24 #5, GH VRC Fall 24 #5 DATA, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; PMPRB, 2022-23 Departmental Results Report, p. 7, sha256:698ec00fb16e8c36064fd6cb09519e0a15dc0742cc0a670425390e79371d0115 — https://www.canada.ca/content/dam/pmprb-cepmb/documents/transparency/departmental-results-report/2023/PMPRB_2022-23%20DRR_EN_Final.pdf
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
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2024, Q5, p. 133, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2024, Q5, pp. 244-246, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 24 #5, GH VRC Fall 24 #5 DATA, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; PMPRB, 2022-23 Departmental Results Report, p. 7, sha256:698ec00fb16e8c36064fd6cb09519e0a15dc0742cc0a670425390e79371d0115 — https://www.canada.ca/content/dam/pmprb-cepmb/documents/transparency/departmental-results-report/2023/PMPRB_2022-23%20DRR_EN_Final.pdf
- note: The note says what the source says, in the right place.
