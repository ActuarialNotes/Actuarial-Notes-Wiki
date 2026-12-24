---
target: questions/exam-gh-201u/gh201u-ghfv-2022f-q9.md
created: 2026-12-23
---

## [F-001] The bid formula has the wrong sign
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:25Z/3f6e
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (b), answer
- claim: The bid is written as $66.77 / (1 + 0.2) / 1.
- evidence: That gives $55.64. The $83.46 shown is $66.77 / (1 – 0.2), since the 20% load is a share of revenue.
- source_rank: 1
- proposed_action: Add a note that the divisor is 1 – 0.2.
- applied: false
- fingerprint: c18ca92800f3

## [F-002] Tables were run together and one image was cut off
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:25Z/3f6e
- date: 2026-12-23
- severity: minor
- status: open
- locus: parts (b) and (c), answers
- claim: The totals and their formulas shared cells, and the risk sharing table was an image with its heading cut off.
- evidence: The SOA's solutions PDF, pp. 179 and 180, prints each label, value and formula in its own cell.
- source_rank: 1
- proposed_action: Rebuild the tables from the PDF.
- applied: true
- fingerprint: ecd27da41023

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:25Z/3f6e
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:25Z/3f6e
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The claims of all ten members trended and shared in code; the bid, the $81.46 premium and the $829.31 settlement recomputed.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 124-125, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 178-180, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO4 Q6 and A6, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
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
- sources_checked: Exam GH 201-U curated past exam questions, pp. 124-125, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 178-180, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO4 Q6 and A6, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: The editor's notes are right.
