---
target: Concepts/Funds Withheld Reinsurance.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Settlement formula derived from the SOA's roll-forward of the balance, then the example recomputed; balance sheet statement checked against the SOA's two balance sheets; collateral example checked against OSFI's own.
- sources_checked: SOA, Exam CP-341 questions and solutions from earlier exams (PDF page numbers), Spring 2024 question 2, pp. 17-19, Spring 2023 question 6, pp. 53-56 (settlement and balance) and Spring 2021 question 6, pp. 66-67 (balance sheets), sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf; SOA, Exam CP-341 July 2026 solutions, question 1, p. 2, question 2, p. 6 (treaty investment guidelines), and question 7, p. 30 (security), sha256:acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf; SOA, Exam CP-341 November 2025 solutions, question 1, pp. 2-3, sha256:39e81c46185cb9c7b0721cb94a72f2f861b4f553a3c295e879ac134bbf0f7f89 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp341-solutions.pdf; OSFI, Life Insurance Capital Adequacy Test (2025), Chapter 10, Section 10.3.1 (collateral, funds withheld and the 5-year example), sha256:0ddfe31f86876948f1908a9c331d94546d6315d5faa5a308c61a315164a4a2d3 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-10-credit-reinsurance
- note: In the SOA solution the closing balance is the opening balance plus the amount due less the risk charge. Rearranged, the cash paid is the page's formula. The SOA balance sheets show assets of 1,176 and liabilities of 500 with funds withheld, and the same with no ceded reserve. OSFI's guideline gives no credit for collateral that lasts 5 years of a 30-year treaty.

## [F-001] The settlement is a gain only before the reinsurer's own expenses
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- severity: minor
- status: open
- locus: first example, last line
- claim: The cedant pays the reinsurer 4 million, which is the reinsurer's gain for the year.
- evidence: The SOA solution to Fall 2024 question 5 (PDF p. 8) says the reinsurer has its own acquisition and maintenance costs. The 4 million is premiums, income, benefits, allowance and reserve increase only, so it is the gain before those costs. The coinsurance page already says so.
- source_rank: 1
- proposed_action: Add that the gain is before the reinsurer's own expenses.
- applied: false
- fingerprint: aa8fcc4ce747

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The last line of the example now says the 4 million is the reinsurer's gain before its own expenses.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The edited line read against the SOA's Fall 2024 question 5 solution (PDF p. 8); the example recomputed; the collateral example read again in OSFI's section 10.3.1; the rest is as last checked.
- sources_checked: SOA, Exam CP-341 questions and solutions from earlier exams (PDF page numbers), Spring 2024 question 2, pp. 17-19, Spring 2023 question 6, pp. 53-56 (settlement and balance) and Spring 2021 question 6, pp. 66-67 (balance sheets), sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf; SOA, Exam CP-341 July 2026 solutions, question 1, p. 2, question 2, p. 6 (treaty investment guidelines), and question 7, p. 30 (security), sha256:acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf; SOA, Exam CP-341 November 2025 solutions, question 1, pp. 2-3, sha256:39e81c46185cb9c7b0721cb94a72f2f861b4f553a3c295e879ac134bbf0f7f89 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp341-solutions.pdf; OSFI, Life Insurance Capital Adequacy Test (2025), Chapter 10, Section 10.3.1 (collateral, funds withheld and the 5-year example), sha256:0ddfe31f86876948f1908a9c331d94546d6315d5faa5a308c61a315164a4a2d3 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-10-credit-reinsurance
- note: The open issue is answered by the edit.
