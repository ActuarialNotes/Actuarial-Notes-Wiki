---
target: questions/exam-gh-201u/gh201u-ghvru-2024s-q4.md
created: 2026-12-23
---

## [F-001] The reserve in the answer doesn't follow the formula in part (a)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- severity: major
- status: open
- locus: part (c)(i), answer
- claim: The answer gives $106,000 as the reserves held, from a deficiency of $1,094,000 before reserves and a stated premium deficiency reserve of $1,200,000.
- evidence: Part (a) subtracts current reserves from the deficiency: $1,094,000 – reserves = $1,200,000 makes the reserves –$106,000. The $106,000 follows only if $1,200,000 is the premium deficiency reserve and the claim and contract reserves together. The SOA's workbook, tab LO1 A15, prints $106,000, and its gain of $1,288,000 is $2,488,000 – $1,200,000.
- source_rank: 1
- proposed_action: Add a note that $106,000 reads the $1,200,000 as the total of all three reserves, since the formula in part (a) would give –$106,000.
- applied: false
- fingerprint: c5211dd424a5

## [F-002] A sentence was set as a table, and another table lost its labels
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (b)(ii) and part (c), answers
- claim: The first sentence of (b)(ii) was in table cells, and the gain and loss lines were apart from their descriptions.
- evidence: The solutions PDF prints the sentence as text; the workbook, tab LO1 A15, has each figure beside its description.
- source_rank: 1
- proposed_action: Set both as the SOA prints them.
- applied: true
- fingerprint: 28292242b741

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Profit by line, the grouped deficiencies of $1,086,000 and $8,000 and the $1,288,000 gain recomputed in code.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 37-38, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 52-54, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO1 Q15 and A15, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: An editor's note under the answer gives the right figure or rule. The SOA's text is unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The editor's notes read against the evidence of the findings and the SOA's answer, their figures recomputed. The rest of the page is unchanged since the last check.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 37-38, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 52-54, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO1 Q15 and A15, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: The editor's notes are right.
