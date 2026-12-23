---
target: questions/exam-ila-101/ila101-ilalpm-2021s-q9.md
created: 2026-12-23
---

## [F-001] The return calculation in part (a) has several errors
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: major
- status: open
- locus: Part a, answer
- claim: The answer gives a time-weighted return of about -29%.
- evidence: In the SOA solutions PDF p.74-79: Bond 2's coupon uses 4% where the question gives 5%; the first money-weighted equation repeats the third year's figures (it should be 1,400,000(1+R)² + 14,000(1+R) + 14,000); the return at time 0.5 is printed as -27.50% and is -37.50%; the working ends at -29.60% and the conclusion says -29.26%. The answer also treats reinvested coupons as new money. With only the 400,000 deposit as new money, both returns are about -21.1%.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a marked note with the right figure.
- applied: false
- fingerprint: 857abdcdb464

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every line, table, part, point value and answer compared with the SOA questions and solutions PDFs; both returns, from the stated cash flows recomputed in code; concept tags and objective checked against the 2026-2027 syllabus.
- sources_checked: ILA101 Questions, Spring 2021 LPM Question 9, p.40-42, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf; ILA101 Solutions, Spring 2021 LPM Question 9, p.74-79, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:50Z/41a8
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: An editor's note under the answer now gives the right figures. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:50Z/41a8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's note read against the question and the SOA answer. Recalculated in code: -29.37% and -29.62% (the SOA prints -29.60%) on the SOA's treatment of coupons, and -21.1% for both returns when only the deposit is new money. One sentence of the note was corrected: the SOA counts coupons as money paid in.
- sources_checked: ILA101 Questions, Spring 2021 LPM Question 9, p.40-42, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf; ILA101 Solutions, Spring 2021 LPM Question 9, p.74-79, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf
