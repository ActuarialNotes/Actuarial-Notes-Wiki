---
id: "ila101-ilalpm-2020f-q1"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Profit Testing"
learning_objective: "Individual Life and Annuity Product Design and Pricing"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Profit+Testing
  - Concepts/Mortality
  - Concepts/Internal+Rate+of+Return
  - Concepts/GAAP
points: 9
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a94b68cfae76f64eaabc44a7acacd9bff71471f1db389183ee74d10cebccf5e5
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2020f-q1.md
---

You are given the following information about Term Co's 5 and 10-year level term life insurance products:

- They are renewable at a higher premium amount beyond the initial level term period pattern
- The issue age range is 18-65
- There is no maximum face amount
- Premium rates per 1,000 do not vary by face amount
- The mortality pricing assumption is based on Term Co experience and varies by gender and attained age

## Part a (1 point)

Critique the mortality pricing assumption.

### Explanation

- Attained age mortality tables make it difficult to be competitively priced across a range of issue ages
- Currently there is no face bands, mortality is generally better for higher bands than the rest.
- Renewal mortality in the post-level period is influenced by unhealthy lives retaining coverage (anti-selection)
- Post-level term mortality is largely dependent on the magnitude of the shock lapse
- Consider separating smoker/non-smoker or other underwriting criteria

### Examiner Report

This question compares Term Insurance and UL product characteristics and the selection of appropriate assumptions. A secondary focus is on profitability measurement comparisons & a source of earnings analysis. Candidates did well on parts (a) and (c) and struggled more on parts (b) and (d). See separate comments below.

This question tests candidates' understanding of types of assumptions commonly used in actuarial pricing and product development. Candidates were asked to evaluate mortality assumption for a Term product. Many candidates did well on this question. Full credit was awarded to candidates who made two well explained points below.

## Part b (4 points)

You are given Term Co's 10-year term GAAP results for the prior quarter:

| Aggregate Reserve Rollforward | |
|---|---|
| Beginning of Period Reserves | 675,000 |
| Net Premium | 370,000 |
| Reserve Released for Maintenance Expenses | (125,000) |
| Interest Added to Reserves | X |
| Reserve Released for Death Benefits | (220,000) |
| Reserve Released for Surrenders | (18,000) |
| End of Period Reserves | 695,500 |

| Actual Experience | |
|---|---|
| Net Premium | 390,000 |
| Investment Income | 9,500 |
| Death Benefits Paid | 245,000 |
| Surrender Benefits Paid | 0 |
| Maintenance Expenses Paid | 128,000 |

(i) (LO 1c) (0.5 point) Calculate X in the Aggregate Reserve Rollforward. Show all work, including writing out relevant formulas used in any calculations.

### Explanation

| Aggregate Reserve Rollforward | |
|---|---|
| Beginning of Period Reserves | 675,000 |
| Net Premium | 370,000 |
| Reserve Released for Maintenance Expenses | (125,000) |
| Interest Added to Reserves | X |
| Reserve Released for Death Benefits | (220,000) |
| Reserve Released for Surrenders | (18,000) |
| End of Period Reserves | 695,500 |

| Actual Experience | |
|---|---|
| Net Premium | 390,000 |
| Investment Income | 9,500 |
| Death Benefits Paid | 245,000 |
| Surrender Benefits Paid | 0 |
| Maintenance Expenses Paid | 128,000 |

(i)

(i) Interest Added to Reserves

= End of Period Reserves - (Beginning of Period Reserves + Net Premium + Reserve Released for Maintenance Expenses + Reserve Released for Death Benefits + Reserve Released for Surrenders)

= 695,500 – (675,000+370,000-125,000-220,000-18,000) = 13,500

(ii) Source of Earnings Analysis Actual Results In Force Profit Margin

| | Actual Gross Premium | 390,000 |
|---|---|---|
| | GAAP Reserve Premium | (370,000) |
| Net | | 20,000 |

**Experience - Investment Gains**

| | Investment Income | 9,500 |
|---|---|---|
| | GAAP Reserve Interest | (13,500) |
| Net | | (4,000) |

**Experience - Mortality**

| | Actual Death Benefits | (245,000) |
|---|---|---|
| | GAAP Reserve Released for Death Benefits | 220,000 |
| Net | | (25,000) |

**Experience - Lapse**

| | Actual Surrender Benefits | - |
|---|---|---|
| | GAAP Reserve Released for Surrender Benefits | 18,000 |
| Net | | 18,000 |

**Experience - Expenses**

| | Actual Expenses | (128,000) |
|---|---|---|
| | GAAP Reserve Released for Expenses | 125,000 |
| Net | | (3,000) |
| TOTAL | | 6,000 |

(iii) On the Valuation basis, it will just be the inforce profit margin (or difference in actual gross premium and GAAP reserve premium that results in a profit margin), which is 20,000

The net profit from actual results is 6,000 from part (ii)

Therefore, the expected total variance between actual results and projected valuation results is 6,000 – 20,000 = 14,000

### Examiner Report

This question tests candidate's understanding of Source of Earnings analyses. Candidates were asked to apply the methodology to perform a numerical calculation for a given scenario with different drivers of earnings. Most of candidates did relatively well in part (i) and (ii), but poorly on part (iii). Many candidates don't understand what's the difference between the net profit on valuation basis vs. actual result basis.

## Part c (3 points)

Term Co plans to sell Universal Life (UL) to the same issue ages with face amounts up to one million. Term Co will price this product to achieve the same internal rate of return (IRR) as the 10-year term product. The UL product will use an automated underwriting process for those that qualify ("AUW"). Those that do not qualify for AUW will have identical underwriting as the term product.

Describe considerations that should be incorporated into the following term assumptions before they are used to price the UL product:

(i) Mortality

(ii) Lapse

(iii) Interest

### Explanation

(i) Mortality

Mortality can generally be expected to be similar across term and UL although adjustments would be needed for:

- Mortality is influenced by shock lapses on term which do not impact UL
- Term mortality is based on higher face amounts leading to better mortality
- Term has low long term persistency leading to improved mortality rates
- Implementation of the AUW program can result in 5-10% increase in expected mortality for those that qualify
- For those who do not qualify and need to go through full underwriting, the mortality should be similar

(ii) Lapse

- Term will have selective lapsation after level period, which does not apply to UL
- UL lapses need to be supplemented with an assumption for partial withdrawals
- UL lapses tied to market performance, guarantees, the level of crediting rates, as well as overall interest environment etc.

(iii) Interest

- Term reserve interest rates will not be directly applicable to UL
- UL interest rate assumptions will need to be more complicated. In addition to a rate of return on assets, UL needs assumption for the rate credited to the account which can either be guaranteed, or based on portfolio of assets backing the fund

### Examiner Report

This question continues to test candidates' understanding of types of assumptions commonly used in actuarial pricing and product development. Candidates were expected to focus the arguments on difference for each assumption between Term and UL products based on different characteristics of the products. Candidates generally did well on this question.

## Part d (1 point)

List considerations when selecting a profitability metric.

### Explanation

- The expected pattern of profits over time (for example, the pattern of gains and losses, however measured);
- the significance of the product's underlying risks (for example, the size and pattern of risk capital); and
- any other considerations that the actuary determines are relevant (for example, limitations of the profitability metric for the product being priced; multiple metrics may be adopted if deemed appropriate and relevant)

### Examiner Report

This question asks candidates to make general comments on the considerations when selecting a profitability metric. Some candidates misunderstood the question to propose different profitability metrics for Term and UL products. Partial credit was given when candidates provided valid explanation and consideration for selected profitability metric.
