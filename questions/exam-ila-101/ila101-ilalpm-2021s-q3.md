---
id: "ila101-ilalpm-2021s-q3"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Actuarial Assumptions"
learning_objective: "Assumption Development and Experience Studies"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Actuarial+Assumptions
  - Concepts/Annuity+Contract
  - Concepts/Guaranteed+Minimum+Death+Benefit
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2426eff75e5ffe05cf2f79d00be837d185d23138194ac661f6a6cdf20b461fa0
  sources:
    - "ILA101 Questions, Spring 2021 LPM Question 3, p.27-30, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Spring 2021 LPM Question 3, p.49-53, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
    - "https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-excel.xlsx, tab S21 3(d) Sol, sha256:96c2a613217a6f01451009891dbc616898ad5c3ea08ae869b35625dfcc36833c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2021s-q3.md
---

You are given the following pricing model review report of a variable annuity (VA) pricing model for company DXF that has previously only sold fixed annuities (FA):

**VA Pricing Model Review**

| Policyholder | Issue age | Fund allocation (fixed income funds/equity funds) | Additional death benefit option elected |
|---|---|---|---|
| 1 | 40 | 0%/100% | Greater of step-up & 5% roll-up |
| 2 | 50 | 5%/95% | Greater of step-up & 5% roll-up |
| 3 | 60 | 15%/85% | None |
| 4 | 70 | 30%/70% | None |

Product Features and Pricing Assumptions:

- To improve product profitability, surrender charges are set slightly above the industry average and agent commissions are set slightly below the industry average.
- The expense assumption is based on the DXF's fixed annuity expense study (i.e. 60 per FA contract on an annual basis) and is set at 55 annually per VA contract because VA expenses are expected to be lower than FA expenses.
- The mortality assumption is the same as the fixed annuity block since the VA will be sold to the same customer base as the FA
- Annuitization rates are assumed to be immaterial, because the FA experience demonstrated that very few policyholders choose to annuitize
- Return of premium guaranteed minimum death benefit is standard on all policies.

Results:

- When running a stochastic analysis, the cost of the death benefit guarantees was 0.05% of the account value per year for the return of premium benefit and 0.15% of the account value per year for the step-up benefit. These cost assumptions were vetted and reconstructed by the Financial Risk Management area using their option pricing model.
- In one of the stochastic scenarios, where the first five years' annual equity fund returns were -1%, 6%, 7%, 9%, 1%, the model's calculated values for death benefits were demonstrated to be consistent with the product design.
- The policyholder fund allocation assumption appears to be appropriate given that the company has seen similar elections in brokerage accounts of other products.
- These results will be useful for the Investments area for setting up their hedging strategy.

*Part (b) is no longer on this exam and left out.*

## Part a (3 points)

Critique three assumptions in the VA Pricing Model Review report.

### Explanation

Setting the mortality assumption to be equal to the fixed annuity mortality assumption may not be appropriate. Because the variable annuity contains a guaranteed minimum death benefit (GMDB) feature, the company may experience some anti-selective mortality. This indicates that it may be appropriate to set the mortality assumption higher for the variable annuity product compared to the fixed annuity.

It is likely not appropriate to assume that variable annuity expenses will be lower than fixed annuity expenses. In fact, because of the greater regulation associated with variable products as well as the additional expenses associated with tracking unit value calculations, it is likely appropriate to assume that variable annuity expenses are greater than fixed annuity expenses instead.

Setting surrender charges above the industry average as well as agent commissions below the industry average are both likely to deter sales. Producers will be less motivated to sell the product with lower commissions, and higher surrender charges will decrease the attractiveness of the product. Because of this, it may not be true that these features will improve product profitability once the likely change in sales is factored in to the calculation.

### Examiner Report

This question tested candidates' knowledge of pricing, product design, and assumption setting as it relates to variable annuity product features. Overall, candidates displayed good understanding of the variable annuity product and performed well on the question as a whole.

Candidates performed well on part (a). Additional answers were possible, such as discussing the annuitization assumption given in the question. Some candidates lost credit because they discussed recommended changes to product features rather than changes to assumptions as the question asked.

## Part c (2 points)

Recommend product features and/or assumption changes, based on behavioral economics insights, required to accommodate each of the following policyholder behavior changes:

(i) A higher percentage allocation to fixed income funds

(ii) An increase in annuitization rates

### Explanation

(i) The annuity application could include a suggested allocation of 50% equity funds and 50% fixed income funds, or another percentage that is higher compared to the allocations the company currently experiences. This is based on the concept of "anchoring", where annuitant behavior is very likely to be influenced by numbers that are suggested by the company.

(ii) Based on the concept of "reliance on defaults", the company could set up a default annuitization age that triggers annuitization if no action is taken, but that allows for an "opt out" or resetting the annuitization to occur at a different age. Reliance on defaults refers to the concept that people are unlikely to override set defaults especially as decision complexity increases.

### Examiner Report

Candidates performed reasonably well on part (c). To receive full credit, candidates needed to both make a recommendation on both parts as well as justify how the recommendation is based on behavioral economics insights.

Some candidates only received partial credit because they only discussed behavioral economics without making a recommendation, or because they made recommendations with no justification.

## Part d (3 points)

You are given the following additional information for Policyholder 1 (i.e. Age 40) in the table above:

- An initial premium of 10,000
- No withdrawals

Calculate the Death Benefit for each of the first five policy years. Show all work.

### Explanation

| Year | Return | Account Value | Step up | 5% Rollup | Death Benefit |
|---|---|---|---|---|---|
| 0 | | 10,000 | 10,000 | 10,000 | |
| 1 | -1% | 9,900 | 10,000 | 10,500 | 10,500 |
| 2 | 6% | 10,494 | 10,494 | 11,025 | 11,025 |
| 3 | 7% | 11,229 | 11,229 | 11,576 | 11,576 |
| 4 | 9% | 12,239 | 12,239 | 12,155 | 12,239 |
| 5 | 1% | 12,362 | 12,362 | 12,763 | 12,763 |

### Examiner Report

Candidates were largely successful on part (d). One common mistake was using the modeling assumption for the cost of the return-of-premium benefit and the step-up benefit as well as the per-contract expense assumption as deductions to be taken from the account value. Also, some candidates did not correctly perform the "step-up" calculation, or used incorrect timing assumptions in their calculations. Candidates did receive partial credit for those elements of their calculations that were correct.
