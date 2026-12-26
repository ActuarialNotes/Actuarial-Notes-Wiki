---
id: "cp351-ilalam-2023s-q3"
exam: "Exam CP-351"
originally_exam: "Exam ILALAM"
topic: "Interest Rate Risk"
learning_objective: "Measuring Risks from Assets and Liabilities"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Interest+Rate+Risk
  - Concepts/Risk+Identification
  - Concepts/Immunization
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c7ba0f7e5bd20069f3339a3a9bd32a9efb02968d5c8f7f306506dfc27b37ace5
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.42-43, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.59-62, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab ILA LAM S23 Q3(b)(i), sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-ilalam-2023s-q3.md
---

*Part (a) is no longer on this exam and left out.*

Your company is reviewing an annuity product which provides policyholders level annual annuity payments for the next 10 years. The company plans to invest evenly between 5- year and 10-year zero coupon bonds to back this liability.

You are provided with three yield curve shocks and liability portfolio key rate durations (KRD).

Yield Curve Shocks (in basis points):

| | 1 yr | 2 yr | 3 yr | 4 yr | 5 yr | 6 yr | 7 yr | 8 yr | 9 yr | 10 yr |
|---|---|---|---|---|---|---|---|---|---|---|
| Shock 1 | 25 | 25 | 25 | 25 | 25 | 25 | 25 | 25 | 25 | 25 |
| Shock 2 | 70 | 66 | 55 | 33 | 0 | 25 | 35 | 45 | 55 | 65 |
| Shock 3 | -75 | -55 | -35 | -15 | -10 | -1 | 10 | 25 | 45 | 55 |

Liability Portfolio KRD:

| | 1 yr | 2 yr | 3 yr | 4 yr | 5 yr | 6 yr | 7 yr | 8 yr | 9 yr | 10 yr |
|---|---|---|---|---|---|---|---|---|---|---|
| KRD | 0.1 | 0.3 | 0.7 | 0.9 | 1.2 | 1.4 | 1.5 | 1.1 | 0.3 | 0.2 |

Assume the asset and liability values are 100 million at time zero.

## Part b (6 points)

(i) Calculate the change in surplus under each shock. Show all work.

(ii) Assess if the investment strategy immunizes the company's surplus.

(iii) Identify key considerations if implementing a liquidity risk policy for this product.

### Explanation

(i)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-ilalam-2023s-q3-1.png)

New liability value\_1 = (1 + % change in liability\_1) \* P = [ (1 + (-1.93%)

] \* 100 million = \$98.08

New liability value\_2 = (1 + % change in liability\_2) \* P = [ (1 + (-1.67%)

] \* 100 million = \$97.39

New liability value\_3 = (1 + % change in liability\_3) \* P = [ (1 + (0.08%)

] \* 100 million = \$100.084

% change in Asset = (-1) \* [ wgt1 \* D1\*d1 + wgt2 \* D1\*d1 ] = (-1) \* [ 1/2 \* 5yr \* d1 + 1/2 \* 10yr \* d1 ]

New Asset value = (1 + % change in Asset) \* P = ( 1 + ∆ P / P ) \* 100 million

New Asset value\_1 = [ (1 + (-1.88%) ] \* 100 million = \$98.125

New Asset value\_2 = [ (1 + (-3.25%) ] \* 100 million = \$96.75

New Asset value\_3 = [ (1 + (-2.50%) ] \* 100 million = \$97.5

| | Scenario 1 | Scenario 2 | Scenario 3 |
|---|---|---|---|
| ∆% in Liab | -1.925% | -2.615% | 0.084% |
| New Liab | \$ 98.08 | \$ 97.39 | \$ 100.0840 |
| ∆% in Asset | -1.8750% | -3.2500% | -2.5000% |
| New Asset | \$ 98.125 | \$ 96.75 | \$ 97.5000 |
| \$∆ in Surplus | \$ 0.050 | \$ (0.635) | \$ (2.584) |

(ii) Shock #1 is small parallel shifts to the yield curve; #2 is curvature shift of {1,0,1} where short rate drops and long rate raises. #3 is a steepness shift of {-1, 0,1} where short rate moves more than long rate;

As can been seen from part i's calculated results, surplus changes are much higher in non-parallel shifts (shock #2 and #3), than parallel shifts (shock #1). This indicates the assets and liabilities are not fully immunized against each other, causing the CFO's objective not being satisfied. Since the yield curve rarely moves in parallel fashion, to minimize surplus movements caused by non-parallel shifts, portfolios that are immunized based on a KRD strategy is recommended since it doesn't need significant rebalancing of assets/liabilities. For example, trying to immunize the portfolio by investing the assets backing liabilities in a range of maturity levels (from 1yr to 10 yrs) could lower surplus movements.

(iii) Liquidity risk is both an asset and liability concern. The company needs to consider characteristics of both the annuity payments as well as the liability when setting a liquidity policy.

A company's strategic asset allocation and contingent liquidity planning should directly reflect the expected a contingent liquidity needs of its liabilities and potential sudden extreme shifts of liquidity in the financial market.

Because there is a cash flow timing mismatch of asset (5 and 10 year bonds) and liabilities (every year) this may lead to liquidity issues when selling or reinvesting bonds depending on shifts in the yield curve. The company should have a written liquidity policy, a written liquidity stress management plan and should continually monitor the liquidity risk.

### Examiner Report

This goal of this question is to test the candidate's understanding of the steps required to establish a process for strategic asset allocation. It also tests the candidate's ability to interpret various efficient frontiers, and the calculation and use of key rate durations.

Many of candidates were able to calculate the surplus change under each shock correctly. Almost all the candidates concluded the investment strategy does not immunize the company's surplus. However only a few candidates commented on the shocks and investment strategies.

Most candidate received partial credits on part iii.
