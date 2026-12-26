---
target: questions/exam-cp-312/cp312-cfefd-2024s-q3.md
created: 2026-12-23
---

## [F-001] A part the SOA removed was asked, and the current part was hidden inside it
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: major
- status: open
- locus: part a
- claim: The part on the choice of data was shown as current, the back-testing part was run into it, and its answer was missing.
- evidence: The SOA's curated PDF, pp. 48–49, strikes out the first part and the question on CRISP-DM, and keeps 'Describe the purpose of back-testing in this context' for 1 point. The solutions, PDF p. 83, give the answer that was missing. The page now has parts b (1 point) and c (5 points).
- source_rank: 1
- applied: true
- fingerprint: 96a5c519eaa8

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
- checks_run: Every stem, table, part, point value, answer and commentary compared word by word with the SOA PDFs; parts and sentences the SOA has struck out checked against its page marks; concept tags read against the question. Recomputed all 250 transformed values, equal to the solution tab; largest gap from uniform 0.033 against a 5% critical value of 0.086, so the SOA is right to keep the null hypothesis.
- sources_checked: SOA, CP 312 curated past exam questions, PDF pp. 48–49, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf; SOA, CP 312 curated past exam solutions, PDF pp. 82–83, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf; SOA, CP 312 curated past exam workbook, tab CFEFD S24 Q3b and Sol Q3b, sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx
