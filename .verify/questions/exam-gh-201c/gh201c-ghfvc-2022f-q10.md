---
target: questions/exam-gh-201c/gh201c-ghfvc-2022f-q10.md
created: 2026-12-23
---

## [F-001] A sentence about a spreadsheet was left in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part d, question
- claim: The question says the spreadsheet has more data for it.
- evidence: The SOA's workbook tab repeats the question.
- source_rank: 1
- proposed_action: Took the sentence out.
- applied: true
- fingerprint: bca783c715ac

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Took the sentence out.

## [F-002] Two tables were scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, answer
- claim: The label for unearned premium reserves had run into the row above it, and the tax calculation was loose lines with one figure as a picture.
- evidence: The SOA's PDF has a row for each reserve and each step of the tax.
- source_rank: 1
- proposed_action: Rebuilt both tables.
- applied: true
- fingerprint: d8ee1cf23eb1

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Rebuilt both tables.

## [F-003] The Assuris limits are out of date
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: major
- status: open
- locus: Part a, answer
- claim: The answer gives $200,000 or 85% for group life, $2,000 a month or 85% for disability and $60,000 or 85% for health.
- evidence: Assuris now guarantees up to $1,000,000 or 90% of a group death benefit, $5,000 a month or 90% of group disability income, and $250,000 or 90% of group health expense, whichever is higher.
- source_rank: 1
- proposed_action: Add a marked note with the current limits.
- applied: false
- fingerprint: 66f607b125ed

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the average reserve of $3,243,000 and the $7,097 tax recomputed, and the guarantees compared with Assuris; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Fall 2022, Q10, pp. 113-115, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Fall 2022, Q10, pp. 207-209, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVC Fall 22 #10, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; Assuris, Group Life Insurance, read 2026-12-23, sha256:3a4978b919feaa87de049208b27ec03b8f795c11c040de4bb4110d828f319ace — https://assuris.ca/how-am-i-protected/assuris-protection/life-insurance/group-life-insurance/; Assuris, Group Health Expense, read 2026-12-23, sha256:5708f3f5cac77b8d2947ec1625a89c0409eb44cf6ed75d576f0b8132393f1dbf — https://assuris.ca/how-am-i-protected/assuris-protection/health-expense/group-health-expense/; Assuris, Group Disability Income, read 2026-12-23, sha256:b676dd7df5004f7c1ba571ffd2cc1bdb626ae9583a5f8ee269dba11172a7c533 — https://assuris.ca/how-am-i-protected/assuris-protection/disability-income/group-disability-income/
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.

## [F-004] The SOA has struck out part of this question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts b and c
- claim: The page shows parts b and c with no sign that the SOA has dropped them.
- evidence: The SOA's curated set prints them crossed out. The set keeps only what fits the current course, so these parts are no longer examinable.
- source_rank: 1
- proposed_action: Add a marked line saying the SOA has struck these parts out.
- applied: false
- fingerprint: 796b06b74945

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Removed parts b and c, which the SOA has crossed out, and corrected the points. Part d keeps the sentence that the merger went ahead.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: The note gives Assuris's current limits: $1,000,000, $5,000 a month and $250,000, each with 90%.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the parts kept compared with the SOA's curated question pages, the points added up, and the concept tags checked against the parts that remain
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Fall 2022, Q10, pp. 113-115, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Fall 2022, Q10, pp. 207-209, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVC Fall 22 #10, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; Assuris, Group Life Insurance, read 2026-12-23, sha256:3a4978b919feaa87de049208b27ec03b8f795c11c040de4bb4110d828f319ace — https://assuris.ca/how-am-i-protected/assuris-protection/life-insurance/group-life-insurance/; Assuris, Group Health Expense, read 2026-12-23, sha256:5708f3f5cac77b8d2947ec1625a89c0409eb44cf6ed75d576f0b8132393f1dbf — https://assuris.ca/how-am-i-protected/assuris-protection/health-expense/group-health-expense/; Assuris, Group Disability Income, read 2026-12-23, sha256:b676dd7df5004f7c1ba571ffd2cc1bdb626ae9583a5f8ee269dba11172a7c533 — https://assuris.ca/how-am-i-protected/assuris-protection/disability-income/group-disability-income/
- note: The page now holds only the parts the SOA still sets. The note gives Assuris's current limits.
