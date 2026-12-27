---
id: "capstone-an-332"
exam: "Exam ACIA-CAPSTONE"
topic: "Option Elasticity"
learning_objective: "A3. Business, economics, and finance"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Option+Elasticity
  - Concepts/Black-Scholes+Model
  - Concepts/Option+Greeks
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:81533ec8a7ad83e5c2559e442ac7e62d941e27d2ff8c30c9eab373dcb15799f6
  sources:
    - "https://www.kellogg.northwestern.edu/faculty/mcdonald/htm/erratum395.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-332.md
---

A share that pays no dividends trades at \$80. Its volatility is 35% and its expected return is 9%, continuously compounded. The risk-free rate is 3%. A six-month European call with a strike of \$85 has $N(d_1) = 0.4758$ and costs \$6.33. The put with the same terms costs \$10.07.

## Part a (3 points)

Calculate the elasticity of the call and of the put.

### Answer
Call 6.01; put -4.16

### Explanation

- The call's delta is $N(d_1) = 0.4758$, so its elasticity is ${}80(0.4758)/6.33 = 6.01$.
- The put's delta is ${}0.4758 - 1 = -0.5242$, so its elasticity is ${}80(-0.5242)/10.07 = -4.16$.

## Part b (3 points)

Calculate the risk premium, volatility and Sharpe ratio of the call.

### Answer
Risk premium 36.1%; volatility 210%; Sharpe ratio 0.171

### Explanation

- The risk premium is ${}6.01(9\% - 3\%) = 36.1\%$ a year.
- The volatility is ${}6.01 \times 35\% = 210\%$.
- The Sharpe ratio is ${}0.361/2.10 = 0.171$, the same as the share's ${}0.06/0.35$.

## Part c (2 points)

The put has a risk premium of $-25.0\%$. Explain why an investor would hold an asset with an expected return so far below the risk-free rate.

### Explanation

- The put gains when the share, and usually the market, falls. It pays when the investor's other assets have lost value.
- Investors accept a low or negative expected return for that protection, just as they pay more for insurance than its expected claims.
- For someone who owns the share, the put lowers the risk of the whole portfolio, so its own return isn't the right thing to judge.

Source: McDonald, *Derivatives Markets*, erratum on the elasticity and risk premium of a portfolio (https://www.kellogg.northwestern.edu/faculty/mcdonald/htm/erratum395.pdf); Actuarial Notes, *Option Elasticity*.
