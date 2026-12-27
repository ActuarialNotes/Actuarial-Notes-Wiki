---
target: questions/exam-gh-201c/gh201c-ghfvc-2022s-q1.md
created: 2026-12-23
---

## [F-001] Row labels were split over several lines
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, factor table
- claim: Some row labels were broken into separate empty rows around their figures.
- evidence: The SOA's table has one row for each label.
- source_rank: 1
- proposed_action: Joined each label to its row.
- applied: true
- fingerprint: de1d4894c4bf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Joined each label to its row.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the whole calculation rerun from the workbook's claims: factors, completion, the $186.99 PMPM and the $3,495,902 total. The claims triangle stays in the linked workbook; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Spring 2022, Q1, p. 21, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Spring 2022, Q1, pp. 28-31, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH FVC Spring 22 #1, GH FVC Spring 22 #1 Data, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's.

## [F-002] The SOA has struck out part of this question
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

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Removed part a, which the SOA has crossed out, and corrected the points.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the parts kept compared with the SOA's curated question pages, the points added up, and the concept tags checked against the parts that remain
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Spring 2022, Q1, p. 21, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Spring 2022, Q1, pp. 28-31, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH FVC Spring 22 #1, GH FVC Spring 22 #1 Data, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The page now holds only the parts the SOA still sets.
