---
id: "cp351-qfiirm-2024f-q8"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Market Risk"
learning_objective: "Tools and Strategies to Manage ALM Risks"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Market+Risk
  - Concepts/Delta+Hedging
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6143fe7cd9ea479f74787804bde19c965c6a6b8682f0e25a19b3dd6240126e8c
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.77-78, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.111-113, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab QFI IRM F24 Q8 (Solution), sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2024f-q8.md
---

In a recent risk committee meeting for NewTech, the committee members expressed their concerns on the market risks faced by NewTech. The risk committee also considers the following:

- Instead of eliminating risks, risk-return trade-off should be considered.
- The hedging portfolio should be efficiently managed by the current small investment team.

NewTech hires you as a financial analyst to review the company's market risk profile.

The risk committee is considering the following three hedging options to mitigate the company's equity exposure:

- Delta-neutral hedging
- Delta-gamma-neutral hedging
- Hedging with option combinations

## Part a (2 points)

(i) (1 point) Describe each of the three hedging options above.

(ii) (1 point) Assess the suitability of each option, in light of the risk committee's considerations.

### Explanation

(i)

Delta-neutral: Construct a portfolio with stock and options on the underlying to have zero delta

Delta-gamma-neutral hedging: Construct a portfolio with stock and options on the underlying to limit both delta and gamma value to zero

Hedging with option combinations:

- Construct a portfolio of options on the underlying
- Gives up some return to protect against tail loss due to equity prices drop

(ii)

Delta-neutral hedging is not suitable

- Removes the delta and does not prioritize the risk-return trade-off
- Requires constant rebalancing to keep zero delta
- Not sustainable for the small team

Delta-gamma-neutral hedging is not suitable

- Same shortfall as delta-neutral hedge
- Extra difficulty in rebalancing to keep zero gamma
- Further lowers the risk and drives down the return significantly

Hedging with option combinations is suitable

- Does not require frequent rebalancing and can be efficiently managed by the small investment team
- Can be constructed to provide a balance between risk-return trade-off to meet risk committee's requirement

### Examiner Report

Most candidates did not describe the details of Hedging with option combinations

Candidates need to assess both difficulty of rebalancing and risk-return trade-off to get full points. Most candidates considered only 1 area against risk committee's requirement hence earned partial points.

## Part b (1 point)

NewTech asks you to construct an example for delta-neutral hedging and compare it against the portfolio without hedging (assume fully invested in stock). You come up with the following portfolio as an example:

**Time = 0**

| Investment | 5,000 |
|---|---|
| Unit of stock | 202.8 |
| Unit of put | 624.3 |
| Stock price | 20 |
| Strike price | 19 |
| Option term | 1.00 |
| Risk free rate | 0.04 |
| Volatility | 0.3 |
| N(-d1) | 0.3248 |
| N(-d2) | 0.4387 |
| Trading days per year | 250 |
| $z_{99\%}$ | 2.3263 |

(i) (0.5 points) Verify that the portfolio value at time T=0 was \$5,000.

(ii) (0.5 points) Verify that the portfolio is delta-neutral at time T=0.

### Explanation

| | |
|---|---|
| put option price: | p\_0 = K \* exp(-r\*T) \* N(-d2) – S\_0 \* N(-d1) = 1.5121 |
| portfolio value: | S\_0 \* 202.8 + p\_0 \* 624.3 = 5,000 |

(ii)

| | |
|---|---|
| delta of put: | -N(-d1) = -0.3248 |
| portfolio delta: | 202.8 – 624.3 \* N(-d1) = 0 |

### Examiner Report

Most candidates earned full points on this part

## Part c (2 points)

At time T= 0.05, stock price increases to 22 per unit. Assume options are priced based on the Black–Scholes formula and that risk-free rate and volatility are constant. You compare this delta-neutral portfolio with the \$5,000 investment portfolio consisting of only stocks with no hedging.

Calculate the return of the portfolio with and without delta-neutral hedging.

### Explanation

Without hedging at t = 0.05, S = 22

- Units of stock = investment\_0 / S\_0 = 5000 / 20 = 250
- Return = 250 \* 22 / 5,000 = 500 or 10%

With hedging at t = 0.05, S = 22

- d1 = (ln(S / K) + (r + (σ^2) / 2) \* (T – t) / (σ \* sqrt(T - t)) = 0.7775
- d2 = d1- σ \* sqrt(T - t) = 0.485
- N(-d1) = 0.2184 and N(-d2) = 0.3138
- p = K \* exp(-r \* (T – t)) \* N(-d2) – S \* N(-d1) = 0.9345
- Portfolio Value = S \* 202.8 + p \* 624.3 = 5,045
- Return = 5,045 / 5,000 = 45 or 0.90%

### Examiner Report

For the candidates attempted this part, most of them were able to calculate the return for the portfolio without hedging. About half of the candidates were able to calculate the put option price at t=0.05 and the return for the hedging portoflio. For the candidates calculated the wrong d1 at t=0.05, they were not penalized for this again if the following calculations were correct based on the d1 they had.

## Part d (2 points)

Calculate the 1-day 99% VaR for the portfolio with and without delta-neutral hedging, as a percentage of the portfolio value, using the delta-normal method.

### Explanation

Without hedging at t = 0.05, S = 22

- Delta = 250 \* 22 = 5,500
- 1-day VaR\_99% = delta \* z\_99% \* sqrt(1/250) \* σ = 242.7644
- As % of portfolio value = 242.7644 / 5,500= 4.41%

With hedging at t = 0.05, S = 22

- Delta = 202.8 – 624.3 \* N(-d1) = 66.4389
- 1-day VaR\_99% = delta \* z\_99% \* sqrt(1/250) \* σ = 64.5166
- As % of portfolio value = 64.5166 / 5,045 = 1.28%

### Examiner Report

Most candidates did not do well or did not attempt this part. For the candidates attempted this part, some of them were able to calculate the portfolio deltas but did not apply the correct formula for 1-day VaR. For the Candidates correctly calculated the 1-day VaR, most of them did not express the VaR in percentage of the portfolio value as requested in the question.
