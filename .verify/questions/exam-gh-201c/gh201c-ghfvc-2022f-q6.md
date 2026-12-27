---
target: questions/exam-gh-201c/gh201c-ghfvc-2022f-q6.md
created: 2026-12-23
---

## [F-001] Points were missing from some parts
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: major
- status: open
- locus: Part headings and total points
- claim: Some parts showed no points, and the question counted for 2.
- evidence: The SOA's question prints the points of each part beside a learning objective label. They add up to 11.
- source_rank: 1
- proposed_action: Moved the points into the part headings, took out the labels and set the total to 11.
- applied: true
- fingerprint: 28a41ab9e755

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Moved the points into the part headings, took out the labels and set the total to 11.

## [F-002] A label was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a, answer
- claim: The first list had no (i) above it.
- evidence: The SOA's PDF labels it.
- source_rank: 1
- proposed_action: Added the label.
- applied: true
- fingerprint: e0cf0fb6f544

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Added the label.

## [F-003] Table rows were split
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, question and answer
- claim: Two labels were broken over two rows, and the conclusion stood in the first cell of the answer table.
- evidence: The SOA's PDF has one row for each label and the conclusion under the table.
- source_rank: 1
- proposed_action: Joined the labels and moved the conclusion under the table.
- applied: true
- fingerprint: 3046da63baf0

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Joined the labels and moved the conclusion under the table.

## [F-004] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: major
- status: open
- locus: Part e, question
- claim: Part e relies on the weekly salaries and the best weeks for each EI region, which the page did not show.
- evidence: The SOA's workbook gives the weekly salaries and the best weeks for each EI region in tab GH FVC Fall 22 #6 DATA; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the weekly salaries and the best weeks for each EI region from the SOA's workbook.
- applied: true
- fingerprint: df38a6fe88ac

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Copied the weekly salaries and the best weeks for each EI region from the SOA's workbook.

## [F-005] A sentence about the Tribunal case reads the wrong way
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a(ii), answer
- claim: The answer says the case was not limited to LTD.
- evidence: The answer to (i) says LTD was not part of the challenge, so the case did not cover LTD.
- source_rank: 1
- proposed_action: Mention this in a note.
- applied: false
- fingerprint: f7d61471fe69

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:38Z/d66d
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the three drug plan costs in part c, both weekly EI benefits and the 75% replacement ratio recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVC, Fall 2022, Q6, pp. 108-110, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVC, Fall 2022, Q6, pp. 199-203, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH FVC Fall 22 #6, GH FVC Fall 22 #6 DATA, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.
