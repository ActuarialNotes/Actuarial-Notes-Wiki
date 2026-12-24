---
target: questions/exam-gh-201c/gh201c-ghvrc-2023f-q4.md
created: 2026-12-23
---

## [F-001] A label stood in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a(i), question
- claim: A learning objective label was printed between (i) and the text.
- evidence: The SOA uses it to sort questions; it isn't part of this one.
- source_rank: 1
- proposed_action: Took it out.
- applied: true
- fingerprint: 20370d384fc2

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Took it out.

## [F-002] Points were missing from some parts
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: major
- status: open
- locus: Part headings and total points
- claim: Some parts showed no points, and the question counted for 8.
- evidence: The SOA's question prints the points of each part beside a learning objective label. They add up to 11.
- source_rank: 1
- proposed_action: Moved the points into the part headings, took out the labels and set the total to 11.
- applied: true
- fingerprint: 2751e5ea4387

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Moved the points into the part headings, took out the labels and set the total to 11.

## [F-003] An instruction sat in the wrong part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts c and d, questions
- claim: "State any assumptions and show your work." opened part d.
- evidence: The SOA's question prints it at the end of part c, which has the calculation.
- source_rank: 1
- proposed_action: Moved it to part c.
- applied: true
- fingerprint: b4947cf5766e

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Moved it to part c.

## [F-004] The premium tables were scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, answer
- claim: Employees, premiums and calculations were packed into single cells, and two salary columns had the same heading.
- evidence: The SOA's PDF has a row for each employee under each benefit. Its figures all recompute from the workbook's plan provisions.
- source_rank: 1
- proposed_action: Rebuilt the premiums as one table with the calculations above it, and gave the salary columns their meaning.
- applied: true
- fingerprint: 28c4de93feaf

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Rebuilt the premiums as one table with the calculations above it, and gave the salary columns their meaning.

## [F-005] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, question
- claim: Part c relies on the employee profiles, plan provisions, rates and taxes, which the page did not show.
- evidence: The SOA's workbook gives the employee profiles, plan provisions, rates and taxes in tab GH VRC Fall 23 #4 DATA; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the employee profiles, plan provisions, rates and taxes from the SOA's workbook.
- applied: true
- fingerprint: 3f799b1a2398

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: Copied the employee profiles, plan provisions, rates and taxes from the SOA's workbook.

## [F-006] The SOA has struck out part of this question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part d
- claim: The page shows part d with no sign that the SOA has dropped it.
- evidence: The SOA's curated set prints it crossed out. The set keeps only what fits the current course, so this part is no longer examinable.
- source_rank: 1
- proposed_action: Add a marked line saying the SOA has struck this part out.
- applied: false
- fingerprint: befd2207a8ad

## [F-007] The CPP maximum is slightly off
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part a(i), answer
- claim: The answer gives the 2023 monthly maximum for the CPP disability benefit as $1,536.67.
- evidence: The Government of Canada gives $1,538.67 for 2023.
- source_rank: 1
- proposed_action: Mention the right figure in a note.
- applied: false
- fingerprint: 6bb4163f0783

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; every premium, the taxes, the $67,844.36 and $78,021.02 totals, the 10.6% raise and the payroll costs of each employee recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2023, Q4, pp. 120-122, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2023, Q4, pp. 220-225, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 23 #4, GH VRC Fall 23 #4 DATA, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; Government of Canada, Quarterly Canada Pension Plan and Old Age Security benefit amounts, April to June 2023, read 2026-12-23 — https://www.canada.ca/en/employment-social-development/programs/pensions/pension/statistics/2023-quarterly-april-june.html
- note: The question and answer match the SOA's. 2 points in the SOA's own text are noted as open.

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-006
- status: resolved
- note: Part d stays. The SOA prints this question three times, and part d is crossed out only on page 180, under another learning objective. It is live on pages 121 and 165.

## [F-007/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-007
- status: resolved
- note: The note gives $1,538.67.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the note's wording, place and figures checked against the SOA's answer, the source and a fresh calculation
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2023, Q4, pp. 120-122, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2023, Q4, pp. 220-225, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 23 #4, GH VRC Fall 23 #4 DATA, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; Government of Canada, Quarterly Canada Pension Plan and Old Age Security benefit amounts, April to June 2023, read 2026-12-23 — https://www.canada.ca/en/employment-social-development/programs/pensions/pension/statistics/2023-quarterly-april-june.html
- note: The note gives the right CPP maximum. Part d is still set.
