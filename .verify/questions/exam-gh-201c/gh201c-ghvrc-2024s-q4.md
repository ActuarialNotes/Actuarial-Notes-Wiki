---
target: questions/exam-gh-201c/gh201c-ghvrc-2024s-q4.md
created: 2026-12-23
---

## [F-001] Parts of the question and answer were out of place
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts a, c and d
- claim: The second half of question c stood at the start of part d, and two examiner comments opened the answer to part a.
- evidence: The SOA's PDF prints them as part c(ii) and as the end of the comment on part a.
- source_rank: 1
- proposed_action: Put each back in its place.
- applied: true
- fingerprint: c950f2876e03

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Put each back in its place.

## [F-002] Loose figures stood in the tables
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, answer tables
- claim: Three totals sat in an unlabelled column beside the premium table, and the $25,953.20 stood in its heading.
- evidence: In the SOA's workbook they are side notes of the results worked out below the table.
- source_rank: 1
- proposed_action: Rebuilt both tables without the side notes.
- applied: true
- fingerprint: 1a5b94f6a5e6

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Rebuilt both tables without the side notes.

## [F-003] The SOA has struck out part of this question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b
- claim: The page shows part b with no sign that the SOA has dropped it.
- evidence: The SOA's curated set prints it crossed out. The set keeps only what fits the current course, so this part is no longer examinable.
- source_rank: 1
- proposed_action: Add a marked line saying the SOA has struck this part out.
- applied: false
- fingerprint: e4d4c1d5e49d

## [F-004] A formula has the wrong divisor
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, STD insurance volume
- claim: The formula divides the salary by 12.
- evidence: The benefit is weekly. The SOA's figures divide by 52, such as $35,000 / 52 x 75% = $504.81.
- source_rank: 1
- proposed_action: Mention this in a note.
- applied: false
- fingerprint: cd59b660ad35

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; every EI contribution and STD premium, the $62,287.68 saving, the $156,786.32 cost and the net rebate of $16,392.32 recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2024, Q4, pp. 167-169, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2024, Q4, pp. 310-312, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Spring 24 #4, GH VRC Spring 24 #4 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 2 points in the SOA's own text are noted as open.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Removed part b, which the SOA has crossed out, and corrected the points. The data and the SOA's working for the $62,287.68 EI saving moved to part c, which uses them.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: The formula was in part b, which the SOA has crossed out and the page no longer has.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the parts kept compared with the SOA's curated question pages, the points added up, and the concept tags checked against the parts that remain
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2024, Q4, pp. 167-169, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2024, Q4, pp. 310-312, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Spring 24 #4, GH VRC Spring 24 #4 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The page now holds only the parts the SOA still sets. Part c has the data and working it needs.
