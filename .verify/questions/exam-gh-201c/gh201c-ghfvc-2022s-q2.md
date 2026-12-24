---
target: questions/exam-gh-201c/gh201c-ghfvc-2022s-q2.md
created: 2026-12-23
---

## [F-001] An examiners' comment was inside the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b
- claim: The answer opened with the comment on how candidates did on part (ii).
- evidence: The SOA's PDF prints it as commentary.
- source_rank: 1
- proposed_action: Moved it under Examiner Report.
- applied: true
- fingerprint: 4b3e9e417fdc

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Moved it under Examiner Report.

## [F-002] The fourth row is marked true for the wrong reason
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b(ii), claim expenses
- claim: The answer calls the row TRUE because claim expenses are a short-term consideration.
- evidence: The table in the question marks claim expenses as long term only. The answer then says they are both, so the row is incomplete.
- source_rank: 1
- proposed_action: Mention that the row should be marked under both columns.
- applied: false
- fingerprint: 729897314f1c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the tabular reserve of $4,578.79 and pending reserves of $3,347.27 and $2,747.27 recomputed. After the correction in (ii) the reserve falls to about $3,217; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Spring 2022, Q2, pp. 22-24, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Spring 2022, Q2, pp. 32-36, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVC Spring 22 #2, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.

## [F-003] The SOA has struck out part of this question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts a and c
- claim: The page shows parts a and c with no sign that the SOA has dropped them.
- evidence: The SOA's curated set prints them crossed out. The set keeps only what fits the current course, so these parts are no longer examinable.
- source_rank: 1
- proposed_action: Add a marked line saying the SOA has struck these parts out.
- applied: false
- fingerprint: 95a5d5f8c2c7

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Removed parts a and c, which the SOA has crossed out, and corrected the points.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the parts kept compared with the SOA's curated question pages, the points added up, and the concept tags checked against the parts that remain
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Spring 2022, Q2, pp. 22-24, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Spring 2022, Q2, pp. 32-36, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVC Spring 22 #2, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The page now holds only the parts the SOA still sets. 1 minor point in the SOA's text stays open.
