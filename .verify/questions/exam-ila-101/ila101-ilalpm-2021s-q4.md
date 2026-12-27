---
target: questions/exam-ila-101/ila101-ilalpm-2021s-q4.md
created: 2026-12-23
---

## [F-001] The Sales Assumptions table was scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Question intro
- claim: The table of sales assumptions had its rows and columns broken.
- evidence: Rebuilt from the SOA questions PDF p.30-33.
- source_rank: 1
- proposed_action: Copied from the source.
- applied: true
- fingerprint: b8eb29f9ed0e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA document.

## [F-002] Year 5 net income is misquoted
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part (iv), answer
- claim: The answer quotes year 5 net income as 35.35.
- evidence: The income statement above it gives 35.58. SOA solutions PDF p.53-58.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a marked note with the right figure.
- applied: false
- fingerprint: d2fc2cdc1fb8

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every line, table, part, point value and answer compared with the SOA questions and solutions PDFs; the income statement and the net income figures recomputed in code; concept tags and objective checked against the 2026-2027 syllabus.
- sources_checked: ILA101 Questions, Spring 2021 LPM Question 4, p.30-33, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf; ILA101 Solutions, Spring 2021 LPM Question 4, p.53-58, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf
