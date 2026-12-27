---
target: questions/exam-cp-312/cp312-cfefd-2023f-q1.md
created: 2026-12-23
---

## [F-001] Backtest part run into a part the SOA removed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: major
- status: open
- locus: part c
- claim: Part c (VaR against stress testing) was shown as current, and the 3-point backtest part was run into it.
- evidence: The SOA's curated PDF, pp. 50–51, strikes out part (c) and keeps the backtest part for 3 points, 6 in all. The page now shows parts a, b and d. Sentences struck out in the solutions, PDF pp. 84–85, are removed too.
- source_rank: 1
- applied: true
- fingerprint: eb957087754d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page from the source named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every stem, table, part, point value, answer and commentary compared word by word with the SOA PDFs; parts and sentences the SOA has struck out checked against its page marks; concept tags read against the question. Recomputed the binomial tails: 15.15% for 36 or more and 4.20% for 40 or more.
- sources_checked: SOA, CP 312 curated past exam questions, PDF pp. 50–51, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf; SOA, CP 312 curated past exam solutions, PDF pp. 84–87, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf; SOA, CP 312 curated past exam workbook, tab CFEFD F23 1c(ii), sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx
