---
target: questions/exam-gh-201u/gh201u-ghvru-2024f-q2.md
created: 2026-12-23
---

## [F-001] The stock price answer was a figure from another part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:12Z/a2d8
- date: 2026-12-23
- severity: critical
- status: open
- locus: part (a), answer
- claim: The answer to the stock price question read a decrease of -0.8% in percentage points, and parts (b) and (c) had only a link.
- evidence: The workbook, tab LO2 A18, gives a price of $36.57 for part (a). The –0.8% is the fall in return on equity in part (c).
- source_rank: 1
- proposed_action: Copy each part's working and result from the workbook.
- applied: true
- fingerprint: e21fb23ca744

## [F-002] Two formulas in the workbook are misprinted
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:12Z/a2d8
- date: 2026-12-23
- severity: nit
- status: open
- locus: parts (b) and (c), SOA workbook
- claim: Tab LO2 A18 writes the total leverage ratio as total assets over total liabilities, and return on assets as profit margin over asset turnover.
- evidence: The ratios used are total assets over equity, and margin times turnover, as in the SOA's Spring 2023 VR question 4. The workbook's results don't use the misprinted formulas.
- source_rank: 1
- proposed_action: None needed; the formulas aren't in the answer here.
- applied: false
- fingerprint: 2904fa77925a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:12Z/a2d8
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Part (a) gives $36.57, and parts (b) and (c) show their tables.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:12Z/a2d8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The $36.57 price and the changes of 0.21, 0.80 and –0.81 percentage points recomputed in code from the income statement and balance sheet.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 81-82, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 117-118, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO2 Q18, Q18 Data and A18, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
