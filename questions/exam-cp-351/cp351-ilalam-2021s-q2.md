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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1125b5556c5cb12cf1bdd175e1aa6ed55f442ec160ae386629b5ebdfa61e9d0f
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.38-39, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.54-55, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab ILA LAM S21 Q2b; ILA LAM S21 Q2c, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-ilalam-2021s-q2.md
---

*Part (a) is no longer on this exam and left out.*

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

| Rate | Change |
|---|---|
| 10-year | +0.05 |
| 20-year | +0.1 |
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
