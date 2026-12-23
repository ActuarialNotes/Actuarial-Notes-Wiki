---
target: questions/exam-gh-201c/gh201c-ghfvc-2022s-q7.md
created: 2026-12-23
---

## [F-001] An instruction sat in the wrong part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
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
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Moved it to part b.

## [F-002] A sentence about a spreadsheet was left in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, question
- claim: The question says the spreadsheet has more data for it.
- evidence: The SOA's workbook tab repeats the question and has no more data.
- source_rank: 1
- proposed_action: Took the sentence out.
- applied: true
- fingerprint: ff77587e4c9e

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Took the sentence out.

## [F-003] The two parts treat the valuation change differently
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts a and b(ii), answers
- claim: Part a takes the full $650 for the change in valuation system out of the experience gain.
- evidence: Part b(ii) says the reinsurer bears half of it, $325. On that basis part a would also remove $325, and its experience gain would be $325 lower.
- source_rank: 1
- proposed_action: Mention the $325 in a note.
- applied: false
- fingerprint: 9bbff056d15c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the income statement figures in part a, the reinsurance and interest gains and the $1,720 expense loss recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Spring 2022, Q7, pp. 55-57, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Spring 2022, Q7, pp. 101-104, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVC Spring 22 #7, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.

## [F-004] The SOA has struck out part of this question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part a
- claim: The page shows part a with no sign that the SOA has dropped it.
- evidence: The SOA's curated set prints it crossed out. The set keeps only what fits the current course, so this part is no longer examinable.
- source_rank: 1
- proposed_action: Add a marked line saying the SOA has struck this part out.
- applied: false
- fingerprint: 57e782368f0a

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Removed part a, which the SOA has crossed out, and corrected the points.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Part a, the side that was wrong, is crossed out by the SOA and no longer on the page. Part b(ii) stands.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the parts kept compared with the SOA's curated question pages, the points added up, and the concept tags checked against the parts that remain
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Spring 2022, Q7, pp. 55-57, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Spring 2022, Q7, pp. 101-104, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVC Spring 22 #7, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The page now holds only the parts the SOA still sets.
