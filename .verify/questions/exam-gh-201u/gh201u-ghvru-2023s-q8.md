---
target: questions/exam-gh-201u/gh201u-ghvru-2023s-q8.md
created: 2026-12-23
---

## [F-001] The calculated answers were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:22Z/185a
- date: 2026-12-23
- severity: major
- status: open
- locus: parts (a) and (b), answers
- claim: Both parts had only a link to the workbook.
- evidence: The workbook, tab LO3 A8, gives a 42.4% health share for (a) and an authorized control level of $33,470,680 for (b).
- source_rank: 1
- proposed_action: Copy the working and results from the workbook.
- applied: true
- fingerprint: 137fd0d743e4

## [F-002] The capitation example doesn't match the question's method
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:22Z/185a
- date: 2026-12-23
- severity: major
- status: open
- locus: part (c), answer, first example
- claim: The example moves a $17,535,000 charge to $7,267,500 and writes this as ($25m*.15 + 80.75m*.15)*.6.
- evidence: That expression equals $9,517,500. The $17,535,000 is twice the premium charge of $8,767,500, and a 60% discount leaves 40% of a charge, not 60%. In part (b)'s method the charge on this business is $4,129,735, because it applies to claims. Moving its $40,375,000 of claims to Category 3 lowers the authorized control level from $33.47 million to $32.28 million.
- source_rank: 1
- proposed_action: Add a note with part (b)'s figures: $4,129,735 now, and an authorized control level of $32.28 million after the move.
- applied: false
- fingerprint: 702d295ea9c5

## [F-003] The bond charge leaves out the doubling for large holdings
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:22Z/185a
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c), answer, second example
- claim: The $1.4 million charge on Security 5 is compared with $235,548 in bonds.
- evidence: Part (b) doubles the charge on all ten securities, corporate bonds included. The $1,413,290 includes that doubling and the $235,548 doesn't; it would be $471,097.
- source_rank: 1
- proposed_action: Add a note that the bond charge is $471,097 with the same doubling.
- applied: false
- fingerprint: ef74dd7c081e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:22Z/185a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Both parts show the SOA's working.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:22Z/185a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Every component of part (b) and the 42.4% share recomputed in code; the examples in (c) recomputed.
- sources_checked: Exam GH 201-U curated past exam questions, p. 99, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 141-142, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO3 Q8 and A8, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note under the answer gives the right figure or rule. The SOA's text is unchanged.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- resolves: F-003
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
- sources_checked: Exam GH 201-U curated past exam questions, p. 99, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 141-142, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO3 Q8 and A8, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: The editor's notes are right.
