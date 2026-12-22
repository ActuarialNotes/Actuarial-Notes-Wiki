---
id: "ila201i-ilalfmc-2021s-q7"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "IFRS 17"
learning_objective: "International Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/IFRS+17
points: 9
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e746d21d8a5ca1fecf4cdf0b1824a8ad7468cee6058f1254202f2f26e87beaf3
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2021s-q7.md
---

## Part a (4 points)

A company has a liability of 1,000 payable on December 31, 2028 with no exit value.

You are given the following reference portfolio:

| As at December 31, 2023 | 5-Year Corporate Bond | 5-Year NHA Mortgage- Backed Securities |
|---|---|---|
| Fair Market Value | 600 | 200 |
| Asset Spread | 1.20% | 0.50% |
| Expected Credit Loss Experience | 0.15% | 0.00% |
| 2023 Credit Loss Experience | 0.23% | 0.00% |

The risk-free rate as at December 31, 2023 is 2.0%.

(i) (1 point) List the advantages and disadvantages in using a reference portfolio to determine the IFRS 17 discount rates.

(ii) (2 points) Calculate the IFRS 17 discount rate on December 31, 2023 using a top-down approach. Explain your approach.

(iii) (1 point) Calculate the IFRS 17 discount rate on December 31, 2023 using a bottom-up approach. Explain your approach.

### Explanation

- Using a reference portfolio makes the construction of discount rate curves operationally simpler.
- Separation between insurance contract reference portfolio and actual asset portfolios, easier to make adjustments to align liquidity.
- Actual trading activity will not affect the discount rates.

Disadvantages in using a reference portfolio to determine the IFRS 17 discount

rates:

- Can increase earnings and/or balance sheet volatility if there are differences between underlying assets held and the custom reference portfolio.

(ii) Top-Down method: Gross yield is calculated based on the reference portfolio provided. The gross yield is then adjusted by removing factors not relevant to the insurance contracts such as credit spread, and market risk adjustment if non-fixed income assets are included in the reference portfolio. The reference portfolio must reflect the characteristics of the insurance contracts.

Credit spread needs to be calculated using Credit Loss Model approach. Since no non-fixed income assets are included in the reference portfolio, market risk adjustment is not required for this reference portfolio.

Credit spread calculation:

- Expected Credit Loss is provided

ECL (Corporate Bond) = 0.15%

ECL (NHA NBS) = 0.00%

- Unexpected Credit Loss

Assume a 100% margin (or any other margin the candidate chooses that is reasonable). UCL (Corporate Bond) = 0.15%\*100% = 0.15%

UCL (NHA NBS) = 0.00%

IFRS 17 discount rate based on the reference portfolio is then calculated by blending the

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ila201i-ilalfmc-2021s-q7-1.png)

= 2.80%

(iii) Bottom-Up method: Start with the risk-free rates and add back a liquidity premium. The liquidity premium can be determined using a market-based approach.

Since the NHA MBS provided has no credit risk and has the same duration as the liability, it can be used to determine the liquidity premium.

Liquidity premium = spread over risk free rate = 0.5%

Therefore, the discount rate = risk-free rate + liquidity premium = 2% + 0.5% = 2.5%

### Examiner Report

This question tested the candidates' knowledge of IFRS 17.

For the top-down approach, common mistakes included (i) calculating the discount rate using only the Corporate Bond yield instead of blending the Corporate bond and NHA NBS based on their fair market value in the reference portfolio; and (ii) calculating the adjusted spread above risk-free rate based on the reference portfolio and not adding the risk-free rate back to the discount rate.

## Part b (5 points)

BMS Life issues a new universal life insurance product with an 80% confidence level that the premium less a profit charge will cover the benefit payments. Benefit payments are assumed to be normally distributed. At issue, you have the following:

| PV Fulfilment Cash Flows | -125 |
|---|---|
| Premium Margin | 12% |
| Variance of benefit payments | 3,000 |

You are given the following Standard Normal Cumulative Probability Table.

| z | 0.000 | 0.253 | 0.526 | 0.842 | 1.282 |
|---|---|---|---|---|---|
| P(Z≤ z) | 0.5 | 0.6 | 0.7 | 0.8 | 0.9 |

(i) (2.5 points) Calculate the best estimate benefit claim cost at issue. Show all work.

(ii) (2.5 points) It has been determined that the new universal life insurance product will be reinsured by DDT Re on a yearly renewable term basis. DDT Re has priced the reinsurance premium using its lower mortality experience and lower income tax rates relative to BMS Life. DDT Re uses the same discount rate as BMS Life.

Critique each of the following statements:

A. BMS Life's fulfillment cash flows reflect DDT Re's lower mortality assumption and lower income tax.

B. BMS Life measures the direct contract and the reinsurance contract using the variable fee approach. DDT Re measures the reinsurance contract using the premium allocation approach.

C. BMS Life's risk adjustment reflects DDT Re's counterparty risk.

D. DDT Re will have a longer contract boundary than BMS Life due to DDT Re's lower mortality assumption.

### Explanation

(i) With a 80% confidence level, from the standard Normal Table, find P(Z ≤ 0.8) = 0.842

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ila201i-ilalfmc-2021s-q7-2.png)

PV (FCF) = RA + PV (Benefits) – PV (Premiums)

Given that the premium margin = 12%,

PV (Premiums) = 1.12% × ( RA + PV (Benefits))

Therefore,

PV (FCF) = RA + PV (Benefits) – PV (Premiums)

= (RA + PV (Benefits)) - 1.12% × ( RA + PV (Benefits))

= -0.12% × ( RA + PV (Benefits))

PV (FCF) = -125, RA = 46.12

Therefore,

-125 =-0.12% × (46.12 + PV (Benefits))

PV (Benefits) = 995.55

(ii) A: This is incorrect. The fulfillment cash flows for the direct and reinsured portions of the block should be modelled separately under IFRS 17. BMS should reflect its own mortality assumptions in the direct FCF. The reinsurance premium will be lower reflecting the reinsurer's lower mortality experience. Income tax should not be reflected in FCF.

B: This is incorrect. Reinsurance contract should not be modelled using variable fee approach. BMS's direct contract may be modeled using VFA provided the criteria for using VFA are met. DDT Re should use general model since this is a long-term contract. Note that the fact that the reinsurance contract is on a yearly renewable term does not mean this is a short-term contract.

C: This is correct.

D: This is incorrect. Contract boundary is the period when there are sustentative rights and obligations exist between the reinsurer and BMS. Contract boundary is not determined by the experience of the reinsurer. The boundary of a reinsurance contract held is the same as the boundary of the corresponding reinsurance contract issued.

### Examiner Report

This part of the question tested the candidates' understanding of the fulfillment cash flows. Most candidates were able to calculate the Risk Adjustment using the correct confidence level.

Common errors in the critiques include the following:

- Not commenting on whether income tax should be reflected in FCF or not.
- Agreeing that DDT Re can model the reinsurance contract using PAA due to YRT contract.
- Identifying counterparty risk as a financial risk.
