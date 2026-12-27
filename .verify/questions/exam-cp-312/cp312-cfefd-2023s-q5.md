---
target: questions/exam-cp-312/cp312-cfefd-2023s-q5.md
created: 2026-12-23
---

## [F-001] Results table scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: major
- status: open
- locus: part e, explanation
- claim: The VaR labels, percentages and scenario numbers stood on different rows from their figures.
- evidence: The curated solutions, PDF p. 91, print VaR(99.5): (42.007), (41.990), 0.017, 0.04%, 5, 99.5%, and VaR(10): 52.342, 66.447, 14.105, 26.95%, 900, 10.0%. The table is reset to match. The broken list in part b, a workbook tab that belongs to another question and page headings are fixed as well.
- source_rank: 1
- applied: true
- fingerprint: e2b48408241d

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
- checks_run: Every stem, table, part, point value, answer and commentary compared word by word with the SOA PDFs; parts and sentences the SOA has struck out checked against its page marks; concept tags read against the question. Recomputed from the 1,000 scenarios: 5th values –42.007 and –41.990, 900th values 52.342 and 66.447, errors 0.04% and 26.95%; the 50th values and the –0.06% error in part d.
- sources_checked: SOA, CP 312 curated past exam questions, PDF pp. 52–54, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf; SOA, CP 312 curated past exam solutions, PDF pp. 88–92, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf; SOA, CP 312 curated past exam workbook, tab CFEFD S23 Q5d and Q5e, sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx
