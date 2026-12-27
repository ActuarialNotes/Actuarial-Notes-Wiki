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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f3fa748ae4ae6a9d39f63829b0b917bc2af3cda428304096c6a227f0c5606dcd
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 30–32, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 58–62, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs S21 Q7(b) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
    - "IFRS 17 as adopted in Commission Regulation (EU) 2021/2036, paragraphs 63 and 64, sha256:42c903d0e0a5b8f812e54c857318ebcbf392d2209306ec6dca4a512aab54d1fa — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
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

(i) Advantages in using a reference portfolio to determine the IFRS 17 discount rates:

- Using a reference portfolio makes the construction of discount rate curves operationally simpler.
- Separation between insurance contract reference portfolio and actual asset portfolios, easier to make adjustments to align liquidity.
- Actual trading activity will not affect the discount rates.

Disadvantages in using a reference portfolio to determine the IFRS 17 discount rates:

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

IFRS 17 discount rate based on the reference portfolio is then calculated by blending the adjusted yields of the Corporate Bond and the NHA NBS by the fair MV.

$$\frac{600}{600+200}\times(2.0\%+1.2\%-0.15\%-0.15\%)+\frac{200}{600+200}\times(2.0\%+0.5\%)=2.80\%$$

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

Therefore, Risk Adjustment (RA) = σ (benefit payment) × P(Z ≤ 0.8):

$$\sqrt{3000}\times0.842=46.12$$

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

> [!note] Editor's note
> Statement C in (ii) is incorrect. The risk that the reinsurer doesn't pay goes into the estimates of future cash flows for the reinsurance contract (IFRS 17, paragraph 63). The risk adjustment covers only the non-financial risk passed to the reinsurer (paragraph 64). In (i), 1.12% and -0.12% should be 1.12 and -0.12. The 995.55 is right.

### Examiner Report

This part of the question tested the candidates' understanding of the fulfillment cash flows. Most candidates were able to calculate the Risk Adjustment using the correct confidence level.

Common errors in the critiques include the following:

- Not commenting on whether income tax should be reflected in FCF or not.
- Agreeing that DDT Re can model the reinsurance contract using PAA due to YRT contract.
- Identifying counterparty risk as a financial risk.
