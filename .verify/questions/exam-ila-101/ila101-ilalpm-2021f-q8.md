---
target: questions/exam-ila-101/ila101-ilalpm-2021f-q8.md
created: 2026-12-23
---

## [F-001] A bond amount is missing a digit
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part d (ii), answer
- claim: The answer sells short a 10.469M zero coupon bond.
- evidence: The loan repayment is 10M × 1.01469 = 10.1469M, which the next line uses. SOA solutions PDF p.102-107.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a marked note with the right figure.
- applied: false
- fingerprint: ae3d142868d2

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every line, table, part, point value and answer compared with the SOA questions and solutions PDFs; the forward rates and the zero coupon bond replication recomputed in code; concept tags and objective checked against the 2026-2027 syllabus.
- sources_checked: ILA101 Questions, Fall 2021 LPM Question 8, p.54-56, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf; ILA101 Solutions, Fall 2021 LPM Question 8, p.102-107, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf
