---
target: questions/exam-gh-201c/gh201c-ghvrc-2024s-q7.md
created: 2026-12-23
---

## [F-001] The answer to part a was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: critical
- status: open
- locus: Part a, answer
- claim: Part a pointed to a workbook tab for its answer. That tab only has the answers to parts c and d.
- evidence: The SOA's curated solutions print the answer on pp. 235 and 236.
- source_rank: 1
- proposed_action: Copied the answer from the SOA's PDF.
- applied: true
- fingerprint: 34e66ef9f63f

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Copied the answer from the SOA's PDF.

## [F-002] The SOA's answer was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, answer
- claim: Part c had only a link to the workbook in place of an answer.
- evidence: The SOA's workbook, tab GH VRC Spring 24 #7 SOLUTION, holds the worked answer.
- source_rank: 1
- proposed_action: Copied the SOA's results from its workbook and put the Member heading in its column.
- applied: true
- fingerprint: 4d0da6b69921

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Copied the SOA's results from its workbook and put the Member heading in its column.

## [F-003] A heading was repeated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part d, answer
- claim: The words Part (d) stood twice above the table.
- evidence: They come from the workbook tab.
- source_rank: 1
- proposed_action: Took them out.
- applied: true
- fingerprint: 652e1d3bd1cf

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Took them out.

## [F-004] The benefit is misnamed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b(iv), new benefit
- claim: The new critical illness guarantee is given as 90% of the death benefit.
- evidence: It is 90% of the coverage benefit, as the old one says.
- source_rank: 1
- proposed_action: Mention this in a note.
- applied: false
- fingerprint: 34149f8a2327

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; every guaranteed and recovered amount recomputed; the new limits compared with Assuris; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2024, Q7, pp. 129-130, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2024, Q7, pp. 236-238, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Spring 24 #7, GH VRC Spring 24 #7 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; Assuris, Group Life Insurance, read 2026-12-23, sha256:3a4978b919feaa87de049208b27ec03b8f795c11c040de4bb4110d828f319ace — https://assuris.ca/how-am-i-protected/assuris-protection/life-insurance/group-life-insurance/; Assuris, Group Health Expense, read 2026-12-23, sha256:5708f3f5cac77b8d2947ec1625a89c0409eb44cf6ed75d576f0b8132393f1dbf — https://assuris.ca/how-am-i-protected/assuris-protection/health-expense/group-health-expense/; Assuris, Group Disability Income, read 2026-12-23, sha256:b676dd7df5004f7c1ba571ffd2cc1bdb626ae9583a5f8ee269dba11172a7c533 — https://assuris.ca/how-am-i-protected/assuris-protection/disability-income/group-disability-income/
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.
