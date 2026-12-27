---
target: questions/exam-gh-201c/gh201c-ghvrc-2023s-q2.md
created: 2026-12-23
---

## [F-001] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, question
- claim: Part c relies on Nancy's claims, incomes and plan terms, which the page did not show.
- evidence: The SOA's workbook gives Nancy's claims, incomes and plan terms in tab GH VRC Spring 23 #2 DATA Case#1; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied Nancy's claims, incomes and plan terms from the SOA's workbook.
- applied: true
- fingerprint: 7fd5d22a35c2

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Copied Nancy's claims, incomes and plan terms from the SOA's workbook.

## [F-002] A sentence was broken in two
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: nit
- status: open
- locus: Parts c and d, questions
- claim: The city stood on a line of its own.
- evidence: The SOA prints one sentence.
- source_rank: 1
- proposed_action: Joined it.
- applied: true
- fingerprint: d9df420f002c

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Joined it.

## [F-003] A sentence about a spreadsheet was left in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part e, question
- claim: The question says the spreadsheet has more data for it.
- evidence: The SOA's workbook has no data for Kevin.
- source_rank: 1
- proposed_action: Took the sentence out.
- applied: true
- fingerprint: 3910deaea0b9

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Took the sentence out.

## [F-004] The data for two cases are not published
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts d and e, questions
- claim: Both parts refer to a spreadsheet for John and Kevin.
- evidence: The SOA's workbook only has the data for Nancy. The answers show John's income of $120,000 growing 9.5% a year, the $37,330 and 46.8% lower drug costs, his plan's 80% up to $2,000, and Kevin's salaries by year with a $5,000 monthly maximum.
- source_rank: 1
- proposed_action: Give these figures in the questions.
- applied: false
- fingerprint: 361955b9ca6d

## [F-005] The CPP pension rate is too high
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: major
- status: open
- locus: Part e(ii), steps 4 to 6
- claim: The answer takes 33.33% of all average earnings since 2017 as the retirement pension, reaches the $1,464.83 maximum and has ABC pay $2,146.46.
- evidence: The higher rate applies only to contributions made since 2019 and builds up over time, as the SOA's own answer to GH FVC Fall 2022 Q11(b) says. At the 25% base rate the CPP benefit is $524.64 + 75% x $1,033.20 = $1,299.54, below the maximum, and ABC would pay $2,311.75. The enhancement would add only a small amount to the CPP benefit.
- source_rank: 1
- proposed_action: Add a marked note giving the 25% base result.
- applied: false
- fingerprint: 61fb133172e1

## [F-006] Part e(i) has no answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: major
- status: open
- locus: Part e(i), answer
- claim: The question asks for the qualifying conditions for CPP disability benefits and the answer starts with the calculation.
- evidence: The SOA's solution leaves (i) out. Its answer to GH FVC Fall 2022 Q11(e) gives them: contributions in four of the last six years on at least 10% of the YMPE, or three of the last six with 25 years of contributions, and a severe and prolonged disability.
- source_rank: 1
- proposed_action: Add the conditions in a marked note.
- applied: false
- fingerprint: 7f363783912e

## [F-007] The payer is named wrongly
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part d, option 1
- claim: The answer says BC pays $36,930.
- evidence: The amount is what ABC pays, as the comparison at the end says.
- source_rank: 1
- proposed_action: Mention this in a note.
- applied: false
- fingerprint: c274a72724e0

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; every quarter of Nancy's claims, both of John's drug options and Kevin's average earnings recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2023, Q2, pp. 157-158, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2023, Q2, pp. 285-290, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Spring 23 #2, GH VRC Spring 23 #2 DATA Case#1, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; SOA Exam GH 201-C curated past solutions, GH FVC, Fall 2022, Q11(b) and (e), pp. 281-284, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf
- note: The question and answer match the SOA's. 4 points in the SOA's own text are noted as open.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: A note on the page gives the right figure or fact.

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-006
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
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2023, Q2, pp. 157-158, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2023, Q2, pp. 285-290, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Spring 23 #2, GH VRC Spring 23 #2 DATA Case#1, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; SOA Exam GH 201-C curated past solutions, GH FVC, Fall 2022, Q11(b) and (e), pp. 281-284, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf
- note: The note says what the source says, in the right place. 2 minor points in the SOA's text stay open.
