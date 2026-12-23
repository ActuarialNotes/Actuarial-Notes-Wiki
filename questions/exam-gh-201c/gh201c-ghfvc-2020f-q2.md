---
id: "gh201c-ghfvc-2020f-q2"
exam: "Exam GH-201C"
originally_exam: "Exam GHFVC"
topic: "IFRS"
learning_objective: "Financial Statements"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/IFRS
  - Concepts/IFRS+17
  - Concepts/Contractual+Service+Margin
points: 13
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:36ed74ae4c8b6177c9ecad42ad8f44114bb6ef8827b3a6256ffda80c1dc069d5
  sources:
    - "SOA Exam GH 201-C curated past questions, GH FVCC, Fall 2020, Q2, pp. 44-46, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH FVCC, Fall 2020, Q2, pp. 74-80, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghfvc-2020f-q2.md
---

You are the actuary responsible for the implementation of the International Financial Reporting Standard (IFRS) 17 at XYZ Life Insurance Company.

## Part a (1 point)

Briefly describe the three ''building blocks'' under IFRS 17 to measure insurance contract liabilities.

### Explanation

- Present value of future cash flows (i.e. best estimated cash flows)
  - This is similar to the current CIA liability without PfADs, although there are several important differences.
- Risk adjustment for non-financial risk
  - This is similar to current CIA PfADs for non-economic risk.
  - The sum of the present value of future cash flows and the risk adjustment for non-financial risk is called the fulfilment cash flows (FCF).
- Contractual Service Margin
  - The CSM represents unearned profit from a group of insurance contracts.
  - At the inception of the contract, if the future cash flows is less than zero, the CSM is stablished to offset negative amounts to prevent front-ending of profits. CSM is then released into income once the services are provided.

### Examiner Report

Commentary listed underneath question component.

Candidates generally had issues identifying the 3 building blocks.

## Part b (1 point)

List considerations for using provisions for adverse deviations (PfADs) to determine the risk adjustment for non-financial risk.

### Explanation

- Is the current level of PfAD consistent with the compensation the entity requires for bearing uncertainty?
- Are the diversification benefits included in current PfADs consistent with those that would be reflected in IFRS 17?
- How would the confidence level (to satisfy disclosure requirement of IFRS 17.B92) inherent in the current PfADs be determined?
- IFRS 17 requires reinsurance contracts held to be measured as separate contracts. How would the PfAD appropriate to the net liability be split between the direct and ceded contracts?
- Are any adjustments needed for pass-through features?

### Examiner Report

Candidates generally were not able to list considerations.

## Part c (1 point)

Compare how the discount rate is determined under the Canadian Asset Liability Method (CALM) versus IFRS 17.

### Explanation

- CALM
  - CALM sets the value of the insurance contract liabilities equal to the current statement value of supporting assets required to satisfy the obligations, taking into account reinvestment/ disinvestment.
  - While CALM does not result in explicit discount rates, it is common practice to solve for an equivalent discount rate that when applied to the insurance contract liability cash flows will give the same liability.
- IFRS 17
  - The discount rates do not depend on the assets used to support the liabilities (e.g., investment expenses are ignored) and there are no reinvestment/disinvestment assumptions.
  - Instead, under IFRS 17, discount rates for cash flows that are fixed (i.e., that do not vary with returns on underlying items) are based on a liquidity-adjusted risk-free discount rate curve.
  - The discount rate curve is set to reflect the characteristics of the liability cash flows (i.e., liquidity, currency, timing) only.

### Examiner Report

Candidates were able to generally describe the method of discount rate determination for both CALM and IFRS 17.

## Part d (2 points)

List and describe the approaches to develop the discount rate curve under IFRS 17.

### Explanation

- Bottom-up Approach:
  - A risk-free discount curve is adjusted by adding an illiquidity premium to reflect the characteristics of the insurance contract liabilities.
  - For cash flows denominated in Canadian dollars, the risk-free curve under CALM uses the first 20 years of the current risk-free curve in the Canadian market (which is usually a government bond curve).
- This same approach could be used for IFRS 17 if 20 years is considered the longest duration for which there is a reliable yield.
  - The CALM method for extending the risk-free yield curve beyond the first 20 years prescribes a URR and a method for interpolating between the 20- year term and the URR.
- This approach might be used as a reference point for how to extend the risk-free curve beyond the observable period for IFRS 17.
- Top-down Approach:
  - A reference portfolio of assets is selected with characteristics that are similar to those of the insurance contract liability.
  - The current yields on the reference assets are then adjusted to remove any characteristics of the asset(s) that are not relevant to the liability (i.e. credit risk and market risk).
  - The yield on the reference portfolio would be adjusted to account for differences in liquidity characteristics between the reference portfolio and the insurance contract liabilities.

### Examiner Report

Candidates were typically able to identify the methods, but descriptions were unsatisfactory

## Part e (2 points)

Describe the decision process in determining the level of aggregation when valuing insurance contracts under IFRS 17.

### Explanation

- Begin with individual insurance contracts.
- Determine if contracts are managed together, or if they are subject to similar risks.
- Once determined, they will be grouped in separate portfolios.
  - Contracts that fall into a group due to constraints on profitability due to law/regulation, these contracts may be grouped together.
- Determine if the contract is subject to the premium allocation approach or general measurement/variable fee approach.
  - Split contracts into the PAA or GMA/VFA.
- For PAA grouping, we can assume that the contracts are not onerous.
  - Assess likelihood of future changes in facts and circumstances.
- One grouping for not onerous/possibly onerous.
- One grouping for not onerous, no significant possibility to be onerous.
  - Facts and circumstances indicate that the contracts are onerous.
- Another grouping for onerous.
- For GMA/VFA, we need to measure if the contracts are onerous.
  - Assess likelihood of changes in assumptions resulting in onerous.
- One grouping for not onerous/possibly onerous.
- One grouping for not onerous, no significant possibility to be onerous.
- Another grouping for onerous.
- Groups should comprise contracts incepting no longer than 12 months apart.
- Once identified, split contracts into final groupings.

### Examiner Report

Candidates were unable to outline the full set of considerations for aggregation

## Part f (4 points)

You are given the following information for an IFRS 17 grouping, which consists of two group insurance contracts:

| | Contract #1 | Contract #2 |
|---|---|---|
| Rate guarantee (quarters) | 4 | 8 |
| Initial Contractual Service Margin (CSM) | \$25,000 | \$200,000 |

| | Contract #1 | | Contract #2 | |
|---|---|---|---|---|
| | Maximum benefit coverage | Expected total premiums per quarter | Maximum benefit coverage | Expected total premiums per quarter |
| Health | \$500,000 | \$50,000 | N/A | N/A |
| Dental | \$2,500 | \$25,000 | N/A | N/A |
| Short Term Disability | \$1,000 | \$25,000 | N/A | N/A |
| Long Term Disability | \$50,000 | \$50,000 | N/A | N/A |
| Life | \$50,000 | \$25,000 | \$100,000 | \$1,000,000 |

- Lapse rates are assumed to be 5% per quarter
- Insurance finance expenses and interest rate are assumed to be zero
- Coverage is the same for all certificates insured within a contract

Calculate the amortized amount of the CSM for each quarter under the following approaches:

(i) (2 points) Simple sum of the various contractual coverages

(ii) (2 points) Normalization of the coverage units based on expected premiums

State any assumptions and show your work.

### Explanation

(i)

| Period | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Quantity of Benefits | 703,500 | 703,500 | 703,500 | 703,500 |
| Probability of Survival (tpx) | 100% | 95% | 90% | 86% |
| (A) Current service (CUt) | 703,500 | 668,325 | 634,909 | 603,163 |
| (B) Current + future service | 2,912,069 | 2,208,569 | 1,540,244 | 905,335 |
| CSM amortization factor [(A)/(B)] | 24.2% | 30.3% | 41.2% | 66.6% |
| Opening CSM | 225,000 | 170,644 | 119,006 | 69,950 |
| Insurance finance expense | 0 | 0 | 0 | 0 |
| CSM amortized | 54,356 | 51,638 | 49,056 | 46,603 |
| Ending CSM | 170,644 | 119,006 | 69,950 | 23,347 |

| Period | 5 | 6 | 7 | 8 |
|---|---|---|---|---|
| Quantity of Benefits | 100,000 | 100,000 | 100,000 | 100,000 |
| Probability of Survival (tpx) | 81% | 77% | 74% | 70% |
| (A) Current service (CUt) | 81,451 | 77,378 | 73,509 | 69,834 |
| (B) Current + future service | 302,172 | 220,721 | 143,343 | 69,834 |
| CSM amortization factor [(A)/(B)] | 27.0% | 35.1% | 51.3% | 100.0% |
| Opening CSM | 23,347 | 17,054 | 11,075 | 5,396 |
| Insurance finance expense | 0 | 0 | 0 | 0 |
| CSM amortized | 6,293 | 5,979 | 5,680 | 5,396 |
| Ending CSM | 17,054 | 11,075 | 5,396 | 0 |

- Quantity of Benefits = Total Maximum Coverage of Contract #1 + Total Maximum Coverage of Contract #2
- tpx = prior tpx \* (1- lapse)
- CUt = Quantity of Benefits \* tpx
- CSM amortized = CSM Amortization factor \* Opening CSM
- Ending CSM = Opening CSM – CSM amortized

(ii)

| Period | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Quantity of Benefits | 1,175,000 | 1,175,000 | 1,175,000 | 1,175,000 |
| Probability of Survival (tpx) | 100% | 95% | 90% | 86% |
| (A) Current service (CUt) | 1,175,000 | 1,175,000 | 1,175,000 | 1,175,000 |
| (B) Current + future service | 8,700,000 | 7,525,000 | 6,350,000 | 5,175,000 |
| CSM amortization factor [(A)/(B)] | 13.5% | 15.6% | 18.5% | 22.7% |
| Opening CSM | 225,000 | 194,612 | 164,224 | 133,836 |
| Insurance finance expense | 0 | 0 | 0 | 0 |
| CSM amortized | 30,388 | 30,388 | 30,388 | 30,388 |
| Ending CSM | 194,612 | 164,224 | 133,836 | 103,448 |

| Period | 5 | 6 | 7 | 8 |
|---|---|---|---|---|
| Quantity of Benefits | 1,000,000 | 1,000,000 | 1,000,000 | 1,000,000 |
| Probability of Survival (tpx) | 81% | 77% | 74% | 70% |
| (A) Current service (CUt) | 1,000,000 | 1,000,000 | 1,000,000 | 1,000,000 |
| (B) Current + future service | 4,000,000 | 3,000,000 | 2,000,000 | 1,000,000 |
| CSM amortization factor [(A)/(B)] | 25.0% | 33.3% | 50.0% | 100.0% |
| Opening CSM | 103,448 | 77,586 | 51,724 | 25,862 |
| Insurance finance expense | 0 | 0 | 0 | 0 |
| CSM amortized | 25,862 | 25,862 | 25,862 | 25,862 |
| Ending CSM | 77,586 | 51,724 | 25,862 | 0 |

- Quantity of Benefits = Total Expected Premiums of Contract #1 + Total Expected Premiums of Contract #2
- tpx = prior tpx \* (1- lapse)
- CUt = Quantity of Benefits
- CSM amortized = CSM Amortization factor \* Opening CSM
- Ending CSM = Opening CSM – CSM amortized

### Examiner Report

Candidates were unable to replicate the calculations.

## Part g (1 point)

Recommend which one of the two approaches listed in part (f) produces the best proxy for the aggregate quantity of services provided. Justify your answer.

### Explanation

- The Normalization of the coverages units based on expected premiums approach produces a better representation of the services being provided under this group of contract.
- The exposures for each of the coverages are not easily comparable. It is difficult to compare the respective exposures of dental coverage and life coverage under a group insurance contract. Under the simple sum of the various contractual coverages approach, the CSM is amortized quickly over the first four quarters, driven by the first contract where the annual premium is lower, while the contract with a longer guarantee period has a higher annual premium.

### Examiner Report

Candidates were generally unable to explain which of the 2 approaches were the best as a proxy.

## Part h (1 point)

Propose another proxy for coverage units for this group of contracts. Justify your answer.

### Explanation

- The number of certificates would also be a good proxy for coverage units for group insurance, provided that the volume of coverage does not vary substantially between certificates.
- Where the use of premiums for normalization would not be appropriate, a more sophisticated normalization approach may be appropriate, such as calculation of a notional CSM for each coverage. A notional CSM approach would essentially amortize a CSM calculated for each coverage as if it was a separate contract, but the aggregate CSM for a group of contracts would be the sum of the notional CSMs for the underlying coverages in the contract.

### Examiner Report

Candidates were generally able to provide an adequate alternative.
