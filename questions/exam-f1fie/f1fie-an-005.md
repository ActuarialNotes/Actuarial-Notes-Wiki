---
id: "f1fie-an-005"
exam: "Exam F1FIE"
topic: "Feynman-Kac Theorem"
learning_objective: "Mathematics, statistics and stochastic calculus"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Feynman-Kac+Theorem
  - Concepts/Interest+Rate+Model
answer: "D"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:b071a025422c18ffa67cc3043729de0cb8ca4daa89b974292fc98caab619e505
  sources:
    - "Short Rates and Bond Pricing (Chapter 17) - Introduction to Stochastic Finance with Market Examples, sections 17.1 and 17.4, Proposition 17.2, sha256:3ff44894bcc442a707b359681391a7bccbec41a3a56236e49d1f248bae550cf4 — https://personal.ntu.edu.sg/nprivault/MA5182/short-rates-bond-pricing.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-005.md
---

A function $P(t,r)$ satisfies

$$\frac{\partial P}{\partial t} + 0.3\,(0.05 - r)\,\frac{\partial P}{\partial r} + 0.0002\,\frac{\partial^2 P}{\partial r^2} - r\,P = 0, \qquad P(T,r) = 1$$

Which description of $P(t,r)$ follows from the Feynman-Kac theorem?

- A) The expected value of $r_T$, where $dr = 0.3(0.05 - r)\,dt + 0.02\,dW$
- B) The price of a zero-coupon bond, where $dr = 0.3(0.05 - r)\,dt + 0.0002\,dW$
- C) The price of a zero-coupon bond, where $dr = 0.3(0.05 - r)\,dt + 0.0141\,dW$
- D) The price of a zero-coupon bond, where $dr = 0.3(0.05 - r)\,dt + 0.02\,dW$
- E) The probability that $r$ stays below 5% until $T$, where $dr = 0.3(0.05 - r)\,dt + 0.02\,dW$

## Explanation

Read the pieces of the equation in turn.

- The factor on $\partial P/\partial r$ is the drift, ${}0.3(0.05 - r)$.
- The factor on the second derivative is $\tfrac12\sigma^2$, so $\sigma^2 = 0.0004$ and $\sigma = 0.02$.
- The factor on $P$ is the discount rate, which here is $r$ itself.
- The final condition is the payoff, 1.

So

$$P(t,r) = E\!\left[e^{-\int_t^T r_s\,ds}\,\middle|\,r_t = r\right]$$

which is the price of a zero-coupon bond in the Vasicek model. The answer is **D**.

**Why not the others**

- **A** would need the final condition $P(T,r) = r$ and no term in $-rP$.
- **B** takes the factor on the second derivative as the volatility.
- **C** takes its square root without doubling it first, $\sqrt{0.0002} = 0.0141$.
- **E** would need no discounting, and a boundary condition at $r = 5\%$.

Source: Privault, *Short Rates and Bond Pricing* ([lecture notes](https://personal.ntu.edu.sg/nprivault/MA5182/short-rates-bond-pricing.pdf)), for the bond pricing equation of the Vasicek model. The figures are illustrative.
