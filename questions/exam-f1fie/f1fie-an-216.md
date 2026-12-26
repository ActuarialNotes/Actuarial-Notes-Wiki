---
id: "f1fie-an-216"
exam: "Exam F1FIE"
topic: "Variance Swap"
learning_objective: "Derivatives and hedging"
difficulty: hard
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Variance+Swap
answer: "62720"
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:fa6e3606942a3395c22fd996fd5a6c08e6bf2315cc50511f4cf72f5bc4010246
  sources:
    - "Demeterfi, Derman, Kamal and Zou, More Than You Ever Wanted to Know About Volatility Swaps (1999), section on the additivity of variance, sha256:ad289770b42f89cd0046f1e20ae42e4ecc2f15c419e1cd2705576739f762223e — https://emanuelderman.com/wp-content/uploads/1999/02/gs-volatility_swaps.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-216.md
---

Three months ago an insurer bought a one-year variance swap with a strike of ${}25^2$ and a notional of $\$2{,}000$ per volatility point squared. The annualized realized volatility over those three months was 30%. The fair strike today for a new variance swap covering the remaining nine months is ${}24^2$. The price today of $\$1$ paid in nine months is $\$0.98$.

Calculate the value of the swap to the insurer today, in dollars. Enter a whole number with no commas or dollar sign (for example, 12345).

## Explanation

Variance adds over time, so the expected variance for the whole year is a time-weighted average of the part already realized and the part still to come:

$$0.25(30^2) + 0.75(24^2) = 657$$

The value is the present value of the expected payoff:

$$2{,}000(657 - 25^2)(0.98) = \$62{,}720$$

**Common wrong entries**

- **64000** leaves out the discounting.
- **49490** averages the volatilities to 25.5% before squaring. The average has to be taken over variances.
- **-96040** uses the new strike of ${}24^2$ for the whole year and ignores the variance already realized.

Source: Demeterfi, Derman, Kamal and Zou, [*More Than You Ever Wanted to Know About Volatility Swaps*](https://emanuelderman.com/wp-content/uploads/1999/02/gs-volatility_swaps.pdf) (1999), which uses the additivity of variance. The figures are illustrative.
