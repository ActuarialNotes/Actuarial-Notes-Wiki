---
target: questions/exam-gh-201c/gh201c-ghvrc-2024s-q9.md
created: 2026-12-23
---

## [F-001] Points were missing from some parts
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: major
- status: open
- locus: Part headings and total points
- claim: Some parts showed no points, and the question counted for 2.
- evidence: The SOA's question prints the points of each part beside a learning objective label. They add up to 7.
- source_rank: 1
- proposed_action: Moved the points into the part headings, took out the labels and set the total to 7.
- applied: true
- fingerprint: 28a41ab9e755

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Moved the points into the part headings, took out the labels and set the total to 7.

## [F-002] A sentence about a spreadsheet was left in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, question
- claim: The question says the spreadsheet has more data for it.
- evidence: The SOA's workbook has no data for this question.
- source_rank: 1
- proposed_action: Took the sentence out.
- applied: true
- fingerprint: ff77587e4c9e

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Took the sentence out.

## [F-003] Ontario no longer has a waiting period
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts b and c, answers
- claim: The answer gives Ontario a waiting period of up to three months and says Employee 2 is not yet eligible for the Ontario plan.
- evidence: Ontario amended Regulation 552 on March 19, 2020 to remove the waiting period for all new and returning residents, and there is currently none (Health Canada, Canada Health Act Annual Report 2024-2025, Ontario, section 4.1). Employee 2 would not have to wait three months for OHIP.
- source_rank: 1
- proposed_action: Add a marked note that the waiting period has been removed and what this changes for Employee 2.
- applied: false
- fingerprint: ce309120f33a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs; no calculation to rework; the April 1 eligibility date checked against the arrival date; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2024, Q9, pp. 131-132, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2024, Q9, pp. 239-243, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; Health Canada, Canada Health Act Annual Report 2024-2025, Ontario, section 4.1, read 2026-12-23 — https://www.canada.ca/en/health-canada/services/publications/health-system-services/canada-health-act-annual-report-2024-2025.html
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-003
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
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2024, Q9, pp. 131-132, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2024, Q9, pp. 239-243, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; Health Canada, Canada Health Act Annual Report 2024-2025, Ontario, section 4.1, read 2026-12-23 — https://www.canada.ca/en/health-canada/services/publications/health-system-services/canada-health-act-annual-report-2024-2025.html
- note: The note says what the source says, in the right place.
