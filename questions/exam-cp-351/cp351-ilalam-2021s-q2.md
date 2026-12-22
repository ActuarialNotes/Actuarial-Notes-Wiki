---
id: "cp351-ilalam-2021s-q2"
exam: "Exam CP-351"
originally_exam: "Exam ILALAM"
topic: "Interest Rate Risk"
learning_objective: "Measuring Risks from Assets and Liabilities"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Interest+Rate+Risk
  - Concepts/Asset-Liability+Management
  - Concepts/Interest+Rate+Derivative
points: 6
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:1c2c73c58b6aa0da270316c1c6ae455c9a90b8698cb8e6e01afe84704915e841
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-ilalam-2021s-q2.md
---

MRK Life is a company writing long duration interest-sensitive insurance policies.

## Part b (4 points)

(i) (1 point) Explain why MRK might want to minimize surplus volatility instead of minimizing asset-only volatility in their ALM practice.

(ii) (1 point) You are given the following information on MRK Life's balance sheet:

| | Market Value | Effective Duration |
|---|---|---|
| Assets | 1,000 | 10 |
| Liability | 800 | 15 |

Assume a -0.5% parallel shift in the interest rate curve. Calculate the change to MRK's surplus. Show all work.

(iii) (2 points) You are given the following information on two types of interest rate hedging instruments available in the market:

| Hedging Instrument | Notional | Effective Duration |
|---|---|---|
| Swap 1 | 100 | 15 |
| Swap 2 | 100 | -10 |

Recommend a suitable hedging portfolio using the above swaps to minimize the surplus volatility solved for in part (ii). Show all work.

### Explanation

b(i):

Given that MRK Life's insurance liabilities are interest sensitive, minimizing surplus volatility is more advantageous as it aims to manage both assets and liability interest rate exposure. Managing surplus volatility aims to address the duration mismatch from both asset and liability.

b(ii)

MV change = - MV\*Duration\*Shock

Change to Assets = 1,000\*10\*(-0.5%) = +50

Change to Liabilities = 800\*15\*(-0.5%) = +60

Change to Surplus = 50 - 60 = -10

b(iii)

MRK would need a MV of +10 to offset its surplus decrease in part ii.

Change to swap = - Notional\*Duration\*Shock

Change to swap 1 = 100\*15\*(-0.5%) = +7.5

Change to swap 2 = 100\*15\*(-0.5%) = -5

MRK should execute 133.33 notional of swap 1 to offset its surplus decrease (10/7.5\*100 = 133.33)

### Examiner Report

For full credit, candidate should relate the answer to the given company information (aka MRK has interest sensitive products and thus would choose to minimize liability int rate exposure)

## Part c (2 points)

MRK is considering the following two bond portfolios:

| | Market Value of Zero-Coupon Bonds | | | Effective Duration |
|---|---|---|---|---|
| | 10-year | 20-year | 30-year | |
| Portfolio 1 | 100 | 100 | 400 | 25 |
| Portfolio 2 | 0 | 300 | 300 | 25 |

Interest rates experience the following change:

| Rate 10-year 20-year | Change +0.05 +0.1 |
|---|---|
| 30-year | -0.05 |

Calculate the change in return for each portfolio. Show all work.

### Explanation

Since the bonds are zero coupon, their durations are 10, 20, and 30 (which can also be proven from the given effective duration).

The key rate duration (KRD) for each portfolio = the proportion of MV \* duration of bond

The scenario return at each duration = - KRD \* change in spot rate

The change in return for each portfolio is the sum of changes of each KRD

Rate of Return:

Portfolio 1 = +0.583

Portfolio 2 = -0.25

Amount of Return:

Portfolio 1 = 350

Portfolio 2 = -150

### Examiner Report

Candidate could calculate either the rate of return or the amount of return.
