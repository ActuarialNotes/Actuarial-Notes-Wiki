---
target: questions/exam-ila-101/ila101-ilalpm-2022s-q2.md
created: 2026-12-23
---

## [F-001] One figure in the first table is off
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c (i), first table, duration 1
- claim: The table gives Abar of 0.695 at duration 1 for the policies that do not convert.
- evidence: The rule that gives the other nineteen values gives 0.661 (0.062 + 0.938 × 0.639). The premium is then 279.0, not 280.3, and the conversion cost 45.9, not 44.6. The SOA gave full credit for any reasonable Abar. SOA solutions PDF p.117-123.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a marked note with the right figure.
- applied: false
- fingerprint: 507efec6e4c8

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every line, table, part, point value and answer compared with the SOA questions and solutions PDFs; both ten-year tables recomputed in code; concept tags and objective checked against the 2026-2027 syllabus.
- sources_checked: ILA101 Questions, Spring 2022 LPM Question 2, p.61-64, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf; ILA101 Solutions, Spring 2022 LPM Question 2, p.117-123, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf
