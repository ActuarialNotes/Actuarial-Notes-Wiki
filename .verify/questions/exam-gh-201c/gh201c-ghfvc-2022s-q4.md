---
target: questions/exam-gh-201c/gh201c-ghfvc-2022s-q4.md
created: 2026-12-23
---

## [F-001] A sentence about a spreadsheet was left in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part e, question
- claim: Part e says the spreadsheet has more data for it.
- evidence: The SOA's workbook tab only repeats the table for part c.
- source_rank: 1
- proposed_action: Took the sentence out.
- applied: true
- fingerprint: c969f0be358f

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Took the sentence out.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the premium deficiency result of -$23,220,000 recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Spring 2022, Q4, pp. 28-29, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Spring 2022, Q4, pp. 37-40, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVC Spring 22 #4, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's.

## [F-002] The rule on locked-in assumptions has changed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d(ii), answer
- claim: The answer says US GAAP assumptions for contract reserves are locked in at issue and cannot change unless a loss event occurs.
- evidence: ASU 2018-12 (p. 2) replaces that rule for traditional and limited-payment long-duration contracts. Cash flow assumptions are now reviewed at least once a year and updated if they have changed, and the discount rate is updated at each reporting date. The old rule still applied to a small company in Spring 2022. The recommendation to add no conservatism still stands.
- source_rank: 1
- proposed_action: Add a marked note giving the current rule.
- applied: false
- fingerprint: 9ce0298c439c

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the premium deficiency result of -$23,220,000 recomputed; the GAAP statement in part d compared with ASU 2018-12; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Spring 2022, Q4, pp. 28-29, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Spring 2022, Q4, pp. 37-40, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVC Spring 22 #4, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; FASB, Accounting Standards Update No. 2018-12, Targeted Improvements to the Accounting for Long-Duration Contracts, p. 2, sha256:bf0f479fa68098b0ea9fffa32854a174da74c15c378fb1cd32698cdef3165c4d — https://storage.fasb.org/ASU%202018-12.pdf
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.

## [F-003] The SOA has struck out part of this question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts b, d and e
- claim: The page shows parts b, d and e with no sign that the SOA has dropped them.
- evidence: The SOA's curated set prints them crossed out. The set keeps only what fits the current course, so these parts are no longer examinable.
- source_rank: 1
- proposed_action: Add a marked line saying the SOA has struck these parts out.
- applied: false
- fingerprint: 7e455b9645a9

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Removed parts b, d and e, which the SOA has crossed out, and corrected the points.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The answer was in part d, which the SOA has crossed out and the page no longer has.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the parts kept compared with the SOA's curated question pages, the points added up, and the concept tags checked against the parts that remain
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Spring 2022, Q4, pp. 28-29, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Spring 2022, Q4, pp. 37-40, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVC Spring 22 #4, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; FASB, Accounting Standards Update No. 2018-12, Targeted Improvements to the Accounting for Long-Duration Contracts, p. 2, sha256:bf0f479fa68098b0ea9fffa32854a174da74c15c378fb1cd32698cdef3165c4d — https://storage.fasb.org/ASU%202018-12.pdf
- note: The page now holds only the parts the SOA still sets.
