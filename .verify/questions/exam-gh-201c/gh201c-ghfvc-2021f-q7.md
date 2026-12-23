---
target: questions/exam-gh-201c/gh201c-ghfvc-2021f-q7.md
created: 2026-12-23
---

## [F-001] A table heading was broken
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, answer
- claim: The words Provincial Sale stood alone above the last table and its column was headed Taxes.
- evidence: The SOA's table heads that column Provincial Sales Taxes.
- source_rank: 1
- proposed_action: Put the heading back together.
- applied: true
- fingerprint: d5f6e429765f

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Put the heading back together.

## [F-002] Manitoba's sales tax rate is out of date
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- severity: major
- status: open
- locus: Part f, Category 2 answer
- claim: The answer charges 8% on the Manitoba premium, $68.00, for a total of $918.04.
- evidence: Manitoba's sales tax has been 7% since July 1, 2019, before this sitting, and its bulletin on insurance taxes group disability premiums at that rate. At 7% the tax is $59.50 and the total $909.54.
- source_rank: 3
- proposed_action: Add a marked note giving 7%, $59.50 and $909.54.
- applied: false
- fingerprint: b800deb4eae9

## [F-003] A digit is wrong in the last sum
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part f, Category 3 answer
- claim: The last line starts from $2,190.06.
- evidence: The premium is $1,190.06, and the printed total of $1,190.06 is right.
- source_rank: 1
- proposed_action: Mention $1,190.06 in a note.
- applied: false
- fingerprint: 596a5578c43c

## [F-004] Two figures come from a case study that is no longer published
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts c and f, questions
- claim: The questions don't give Jack's earlier vision limit or the disability premium rate.
- evidence: The answers show a $200 vision limit, and premiums of $510.03 on $1,666.67 of monthly benefit, which is $2.55 a month for each $100.
- source_rank: 1
- proposed_action: Give the $200 limit and the $2.55 rate in the questions.
- applied: false
- fingerprint: d250941b0760

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; all taxes, the vision claim before and after the change, and the three disability premiums recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVCC, Fall 2021, Q7, pp. 98-100, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVCC, Fall 2021, Q7, pp. 183-187, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVCC Fall 21 #7, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; Manitoba Finance, Retail Sales Tax Bulletin No. 061, Insurance (revised July 2020), sha256:5ab5fd0c23c9a9808783cda6609e05943ab7a9647559deff464fe5d5813b4b1a — https://www.gov.mb.ca/finance/taxation/pubs/bulletins/061.pdf
- note: The question and answer match the SOA's. 3 points in the SOA's own text are noted as open.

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
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVCC, Fall 2021, Q7, pp. 98-100, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVCC, Fall 2021, Q7, pp. 183-187, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVCC Fall 21 #7, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; Manitoba Finance, Retail Sales Tax Bulletin No. 061, Insurance (revised July 2020), sha256:5ab5fd0c23c9a9808783cda6609e05943ab7a9647559deff464fe5d5813b4b1a — https://www.gov.mb.ca/finance/taxation/pubs/bulletins/061.pdf
- note: The note says what the source says, in the right place. 2 minor points in the SOA's text stay open.
