---
id: "cas6c-practice-8"
exam: "Exam 6C"
topic: "IFRS 17 Discount Rates"
learning_objective: "Canadian Financial Reporting, Solvency, and Professional Responsibility"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/IFRS+17+Discount+Rates
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
  - Concepts/Liability+for+Incurred+Claims
  - Concepts/Premium+Allocation+Approach
  - Concepts/Macaulay+Duration
points: 4.5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:507a69db7144ab047eeda952411305a7a4f801f8f0a5b2fe94c91e496b2f65c6
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6c/cas6c-practice-8.md
---

The following information is available for a federally regulated property and casualty insurance company as at December 31, 2024.

- The risk-free yield curve is constructed using Government of Canada zero-coupon bonds
- The illiquidity premium for insurance contract liabilities is estimated to be the spread between Corporate A bonds and risk-free assets, plus a 50bps margin.
- All rates and yields are assumed to be spot rates and all assets provide no coupons
- The risk adjustment for non-financial risk is determined using the cost of capital method
- There are no cash flows other than the unpaid claims and loss adjustment expenses to consider in the LIC
- Claims and expense payments are assumed to occur in the middle of each year

| - The best estimate of the undiscounted unpaid claims and loss adjustment expenses is: | 2,000,000 |
|---|---|
| - The company's cost of capital is: | 12% |

Asset Information

| Maturity (Years) | 0.5 | 1.5 | 2.5 | 3.5 | 4.5 |
|---|---|---|---|---|---|
| Federal Government | 2.00% | 2.25% | 2.50% | 2.75% | 3.00% |
| Corporate AA | 3.00% | 3.25% | 3.50% | 3.75% | 4.00% |
| Corporate A | 3.50% | 4.00% | 4.50% | 5.00% | 5.50% |
| Corporate BBB | 4.25% | 4.75% | 5.25% | 5.75% | 6.25% |

| Year | 2025 | 2026 | 2027 | 2028 | 2029 |
|---|---|---|---|---|---|
| Incremental Payment Pattern (\$) | 600,000 | 500,000 | 400,000 | 300,000 | 200,000 |
| Capital Held to Support the Company | 1,000,000 | 700,000 | 450,000 | 250,000 | 100,000 |

## Part a (0.5 points)

Briefly describe the two methods an entity can use to determine the discount rates to be used for the valuation of insurance contract liabilities under IFRS 17:

i) Bottom-up Approach

ii) Top-Down Approach

### Explanation

CIA Discount rates - page 14/43 for Bottom-up and page 15/43 for top-down

Bottom-up approach: A liquid risk-free yield curve is adjusted to reflect the differences between the liquidity characteristics of the financial instruments that underlie the rates observed in the market and the liquidity characteristics of the insurance contracts.

A top-down approach: The yield to maturity of a reference portfolio of assets is adjusted to eliminate any factors that are not relevant to insurance contracts.

and then adjusts the portfolio to remove items which are not relevant to insurance contracts (e.g. credit risk).

Other solutions:

The bottom-up method starts with the risk free rate and adds an illiquidity premium.

The risk free rate is generally derived using Government of Canada bonds, which would be considered risk-free due to the low probability of default of the Canadian Government

The illiquidity premium is an adjustment to reflect the liquidity characteristics of the insurance contracts (i.e., the fact that insurance contract liabilities tend to be less liquid than the assets the rates are derived from)

## Part b (0.5 points)

Describe how the two methods from part a. above can be combined in a "hybrid approach" to derive the discount rate under IFRS 17.

### Explanation

CIA Discount Rates, page 17/43

The combined method leverages the bottom-up formula of Discount Rate = Risk-Free Rate + Reference Portfolio Illiquidity premium

The illiquidity premium is derived using the top-down approach, conceptually, the Reference Portfolio Illiquidity Premium = (Top-Down Discount Rate) - (Risk-free Rate)

Extra detail, not required for full points:

In practice, the illiquidity premium = (r \* asset portfolio liquidity premium) + Constant Illiquidity Premium Difference

The constant term and the multiplicative factor (r) are set based on judgement and any available data

## Part c (0.75 points)

Calculate the discount curve using this combined method.

### Explanation

CIA Discount Rates, page 14-17/43

|  | 0.5 | 1.5 | 2.5 | 3.5 | 4.5 |
|---|---|---|---|---|---|
| Spread | 1.50% | 1.75% | 2.00% | 2.25% | 2.50% |
| Illiquidity premium | 2.00% | 2.25% | 2.50% | 2.75% | 3.00% |
| Risk-free rate | 2.00% | 2.25% | 2.50% | 2.75% | 3.00% |
| Discount Curve | 4.00% | 4.50% | 5.00% | 5.50% | 6.00% |

## Part d (0.5 points)

Briefly describe what a locked-in yield curve is and identify one situation in which it would be used in.

### Explanation

CIA Discount Rates, page 24/43

Locked-in yield curve refers to yield curves determined either at the initial recognition of the group of contracts or at the date of incurred claims

The three purposes include (identify one of 3):

- Adjusting and accreting interest on the CSM
- Systematic allocation of IFIE to the income statement if the entity chooses to disaggregate the IFIE between profit and loss and the OCI
- The entity uses the PAA and there is a significant financing component, as defined in IFRS 15

## Part e (0.5 points)

Define the risk adjustment.

### Explanation

CIA IFRS 2 (Risk Adjustment), p.6/42

An entity shall adjust the estimate of the present value of the future cash flows to reflect the compensation that the entity requires for bearing the uncertainty about the amount and timing of the cash flows that arises from non-financial risk

Any 2 of the following:

- compensation
- bearing uncertainty
- amount and timing of cashflows
- non-financial risk

## Part f (0.25 points)

Briefly describe whether an explicit risk adjustment calculation is required for the liability for remaining coverage (LRC) under premium allocation approach (PAA).

### Explanation

CIA IFRS 2 (Risk Adjustment), p.18/42

For an entity using PAA, an explicit RA calculation for the LRC is not required for financial reporting purposes for groups that are not deemed onerous.

## Part g (1 point)

Calculate the liability for incurred claims (LIC).

### Explanation

CIA IFRS 2 (Risk Adjustment), page 24-26/42

| Timing | 0.5 | 1.5 | 2.5 | 3.5 | 4.5 | Total |
|---|---|---|---|---|---|---|
| Undisc CFs | 600,000 | 500,000 | 400,000 | 300,000 | 200,000 | 2,000,000 |
| Disc CFs | 588,348 | 468,054 | 354,068 | 248,735 | 153,870 | 1,813,075 |
| Cost of Capital (CoC) | 120,000 | 84,000 | 54,000 | 30,000 | 12,000 | 300,000 |
| Disc CoC | 117,670 | 78,633 | 47,799 | 24,874 | 9,232 | 278,208 |

| PV CFs | 1,813,075 |
|---|---|
| Risk Adj | 278,208 |
| LIC | 2,091,283 |

## Part h (0.5 points)

Calculate the Macaulay duration of the total LIC from part g. above.

### Explanation

CIA Duration, page 5/11

| Timing / t = | 0.5 | 1.5 | 2.5 | 3.5 | 4.5 | Total |
|---|---|---|---|---|---|---|
| PVCF(t) | 706,018 | 546,687 | 401,867 | 273,609 | 163,102 | 2,091,283 |

Macaulay Duration = 1.850

### Examiner Report

Reference: CIA - Discount Rates, CIA - IFRS 2 (Risk Adjustment), CIA - Duration

Selection Criteria: Candidates generally performed well on this question, although some subparts were more challenging. This is a question that covers a lot of details of IFRS 17 discounting.

Full Credit Narrative:

This was a long question with many parts going into the details of IFRS 17 discount rates. Candidates generally did well

Perhaps due to the question length, there was no candidate who got full credit so this solution is the model solution

Pitfalls/Mistakes:

1. Most candidates did not understand the purpose and meaning of the locked-in yield curve (part d.)

2. for part f., many candidates did not recognize that an explicit risk adjustment calculation is still required in the PAA method if the insurance contracts are onerous
