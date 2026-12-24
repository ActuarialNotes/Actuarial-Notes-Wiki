---
target: questions/exam-gh-201u/gh201u-ghfv-2022s-q1.md
created: 2026-12-23
---

## [F-001] Part (a) had no answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- severity: major
- status: open
- locus: part (a), answer
- claim: The answer repeated the examiners' comment and listed no considerations.
- evidence: The curated solutions PDF, p. 23, prints the comment twice and no answer. The SOA's own Spring 2022 GH FVU solutions, p. 1, print four considerations under the same comment.
- source_rank: 1
- proposed_action: Give the SOA's four considerations from its Spring 2022 solutions.
- applied: true
- fingerprint: 7bcdc78c8ca4

## [F-002] A table's row labels were split across rows
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c), step 4 and step 5
- claim: Labels such as 'Lag Factor (6 Mo Avg)' were broken into three rows, and the trended PMPM fell outside its table.
- evidence: The curated solutions PDF, p. 25, prints one row for each label.
- source_rank: 1
- proposed_action: Set the rows back.
- applied: true
- fingerprint: a3f4cbca45f5

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The four considerations are copied from the SOA's Spring 2022 solutions.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Lag factors, completion factors, the PMPM of $155.15 trended to $186.99 and the reserve of $3,495,902 recomputed in code from the workbook.
- sources_checked: Exam GH 201-U curated past exam questions, p. 20, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 23-25, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tab LO1 Q8, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx; SOA GH FVU Spring 2022 solutions, Q1, pp. 1-3, sha256:c0a5313ac4e2c40f6171c01e6cf2b122b6d6a4134a861f36dc57d61b98edb631 — https://www.soa.org/globalassets/assets/files/edu/2022/spring/solutions/edu-2022-spring-solutions-ghfvu.pdf
- note: Matches the source.
