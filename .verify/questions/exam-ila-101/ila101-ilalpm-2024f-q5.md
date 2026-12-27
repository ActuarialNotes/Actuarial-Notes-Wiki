---
target: questions/exam-ila-101/ila101-ilalpm-2024f-q5.md
created: 2026-12-23
---

## [F-001] The answer to (c)(i) was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c
- claim: The answer to part (c)(i) was missing and its tables were broken.
- evidence: The SOA solutions workbook, tab F24 5(c) Sol, gives 8,958 and 99.53%. Both are now shown.
- source_rank: 1
- proposed_action: Copied from the source.
- applied: true
- fingerprint: de78a4fea21b

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA document.

## [F-002] A cost is given in the wrong unit
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part d, answer
- claim: The answer gives the cost as 90%.
- evidence: 540 ÷ 600,000 is 0.90 per 1,000 of face, 0.10 above the proposed 0.80. SOA solutions PDF p.290-293.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a marked note with the right figure.
- applied: false
- fingerprint: cab6773d640e

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every line, table, part, point value and answer compared with the SOA questions and solutions PDFs; every figure recomputed in code; concept tags and objective checked against the 2026-2027 syllabus.
- sources_checked: ILA101 Questions, Fall 2024 LPM Question 5, p.160-163, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf; ILA101 Solutions, Fall 2024 LPM Question 5, p.290-293, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf; https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-excel.xlsx, tabs F24 5(c) Sol and F24 5(d) Sol, sha256:96c2a613217a6f01451009891dbc616898ad5c3ea08ae869b35625dfcc36833c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-excel.xlsx
