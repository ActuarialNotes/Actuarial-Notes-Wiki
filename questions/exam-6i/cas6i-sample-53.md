---
id: "cas6i-sample-53"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/IFRS+17+Discount+Rates
  - Concepts/Liability+for+Incurred+Claims
points: 2.75
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:244784d8ced44609ad32449cef70245c4f6e4ddc2b2a66fb802874f1d56c98bf
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 27, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on discount rates and cash flows, October 17, 2025 edition, p.13, 15-17, 22, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628504&fid=628505 (sha256:ba5d55e4e3429fa74681b03719336d5e186a812856f0445a5c4f8438fec5c4dc)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-53.md
---

The following information is available for a federally regulated property and casualty insurance company as at December 31, 2023.

The insurance company only writes one line of business and the following details about it are given below:

| Earned premium in 2023 | \$1,000,000 |
|---|---|
| Loss ratio | 70% |
| Loss Adjustment Expense (LAE) ratio (% of premium) | 10% |

- There are no cash flows other than the unpaid claims and LAE to consider in the Liability for Incurred Claims (LIC).
- The company started to write business in 2023.
- Claims payments are assumed to occur in the middle of each year.

- The risk adjustment for the LIC is estimated at: 5% of the present value of the best estimate of the unpaid claims and allocated expenses.

| Year | year 1 | year 2 | year 3 |
|---|---|---|---|
| Cumulative accident year payment pattern | 50% | 80% | 100% |

The actuary has calculated the following discount curves.

| Maturity (Years) | 0.5 | 1.5 | 2.5 | 3.5 |
|---|---|---|---|---|
| Discount curve A | 4.00% | 4.10% | 4.20% | 4.40% |
| Discount curve B | 4.40% | 4.50% | 4.60% | 4.80% |

- Discount curve A is the Government of Canada zero-coupon bond yield curve.
- Discount curve B is a reference portfolio comprised solely of bonds.

- The credit risk adjustment for discount curve B is: 0.25%

## Part a (0.75 points)

Calculate the illiquidity premium.

### Explanation

6C_CIA_Revised_Educational_Note_IFRS_17_Discount_Rates_and_Cash_Flow_C

| Credit Risk | 0.25% | 0.25% | 0.25% | 0.25% |  | p.18 : The credit risk adjustment includes default risk and downgrade risk |
|---|---|---|---|---|---|---|
| Market risk | 0.00% | 0.00% | 0.00% | 0.00% |  | p.18: A market risk adjustment is generally not required if the reference portfolio is comprised solely of bonds. |
| IFRS17 DR - Top Down | 4.15% | 4.25% | 4.35% | 4.55% | 0.25 taking the right curve and 0.25pt for removing the credit risk and market risk | p.14 |
| Illiquidity premium | 0.15% | 0.15% | 0.15% | 0.15% |  | p.14 |

## Part b (1.5 points)

Calculate the LIC for this group of residential policies as at December 31, 2023.

### Explanation

Total unpaid claims & LAE = \$400,000

| Timing | 0.5 | 1.5 |  |
|---|---|---|---|
| Incremental PP | 60% | 40% | p.12-13 |
| Undisc Cash Flows | \$240,000 | \$160,000 |  |
| Disc Cash Flows | \$235,170 | \$150,316 |  |

| PV CFs | \$385,486 |
|---|---|
| Risk A | \$19,274 |
| LIC | \$404,760 |

## Part c (0.5 points)

Describe an advantage of using a single liquidity curve applied to both LIC and LRC.

### Explanation

One of the two:

p.24

An approach with a single liquidity curve applied to both LIC and LRC could provide the following benefits:

- Fewer yield curves to manage. Generally, it is operationally simpler to reduce the number of calculations.

This could reduce the number of curves to manage by half.

- Single view of the profitability of portfolios. The valuation of the fulfilment cash flows of the portfolios and groups would be more consistent when transitioning from LRC to LIC. This is especially true for long-tail coverages like auto accident benefits and auto bodily injury.
