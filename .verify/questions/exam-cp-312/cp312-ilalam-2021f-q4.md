---
target: questions/exam-cp-312/cp312-ilalam-2021f-q4.md
created: 2026-12-23
---

## [F-001] Two charts missing or cut up
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: major
- status: open
- locus: part c
- claim: The default rate chart was reduced to its axis numbers and the yield spread chart was cut into pieces.
- evidence: The curated questions, PDF p. 20, print both charts, and the findings to assess depend on them. Both are now shown whole as the SOA printed them. Lines broken in the answer are joined.
- source_rank: 1
- applied: true
- fingerprint: 1842c956a2be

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
- checks_run: Every stem, table, part, point value, answer and commentary compared word by word with the SOA PDFs; parts and sentences the SOA has struck out checked against its page marks; concept tags read against the question. Recomputed the mean cost, 32.5, and its standard deviation, 18.0 (55% of the mean). The three charts compared with the page images.
- sources_checked: SOA, CP 312 curated past exam questions, PDF pp. 18–22, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf; SOA, CP 312 curated past exam solutions, PDF pp. 26–31, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf; SOA, CP 312 curated past exam workbook, tab F2021 ILA LAM 4b Question, sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx
