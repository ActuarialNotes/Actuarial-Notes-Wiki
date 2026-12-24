---
target: questions/exam-gh-201u/gh201u-ghspc-2021s-q6.md
created: 2026-12-23
---

## [F-001] Commentary was in the answer and formulas were broken
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- severity: minor
- status: open
- locus: parts (a) and (b)
- claim: A paragraph about how credit was given opened the answer to (b), the commentary before it was cut off, and the squared terms had stray dollar signs.
- evidence: The SOA's solutions PDF, p. 152, prints the paragraph as commentary.
- source_rank: 1
- proposed_action: Move it and set the formulas.
- applied: true
- fingerprint: 99429396d382

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The ratios 34.3%, 254.8%, 29.95% and 240.74% and the 98.82% cash mix recomputed in code.
- sources_checked: Exam GH 201-U curated past exam questions, p. 105, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 151-152, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO3 Q12 and A12, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
