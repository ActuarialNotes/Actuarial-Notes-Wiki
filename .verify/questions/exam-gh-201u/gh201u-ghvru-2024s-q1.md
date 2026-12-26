---
target: questions/exam-gh-201u/gh201u-ghvru-2024s-q1.md
created: 2026-12-23
---

## [F-001] The ranking question was under the wrong part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- severity: major
- status: open
- locus: parts (a) and (b), question
- claim: Propose a ranking of the four methodologies was printed in part (b), while its answer is in part (a).
- evidence: The SOA's question PDF prints it as item b of part (a), before the hospital claims paragraph.
- source_rank: 1
- proposed_action: Move it back to part (a).
- applied: true
- fingerprint: ace31ba45c3e

## [F-002] The results were only in the SOA's workbook
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c), answer
- claim: The answer gave a link and no figures.
- evidence: The workbook, tab LO1 A14, gives unpaid claims of $1,133,159,387, $1,291,548,662 and $1,368,079,682.
- source_rank: 1
- proposed_action: Copy the results from the workbook.
- applied: true
- fingerprint: a83be5fffd01

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Part (a) has both of its questions again.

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
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The three unpaid claim liabilities recomputed in code from the 32-month triangle, agreeing to the dollar; the $43,896 reserve and $4,390 load recomputed.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 35-36, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 48-51, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO1 Q14 and A14, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
