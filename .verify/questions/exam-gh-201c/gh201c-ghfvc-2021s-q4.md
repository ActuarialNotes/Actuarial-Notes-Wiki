---
target: questions/exam-gh-201c/gh201c-ghfvc-2021s-q4.md
created: 2026-12-23
---

## [F-001] Family details were run together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, table in the question
- claim: Name, employment, age and drug claims for each family member were squeezed into one row.
- evidence: The SOA's table prints them on separate lines.
- source_rank: 1
- proposed_action: Gave each detail its own row.
- applied: true
- fingerprint: 474bed265d91

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Gave each detail its own row.

## [F-002] OHIP is written for the drug program
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, answer
- claim: The answer sorts people by who is eligible for OHIP and starts from 2019 cost.
- evidence: It means the Ontario Drug Benefit, which covers Sally at 66, and the claims in the question are for 2020. The amounts are right.
- source_rank: 1
- proposed_action: Mention both in a note.
- applied: false
- fingerprint: 672a5bea2aee

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:32Z/1118
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the health tax, the premiums, the average cost of $5.02 and the three coverage options recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVCC, Spring 2021, Q4, pp. 141-142, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVCC, Spring 2021, Q4, pp. 259-262, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVCC Spring 21 #4, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.
