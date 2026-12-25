---
id: "capstone-an-324"
exam: "Exam ACIA-CAPSTONE"
topic: "Modigliani-Miller Theorem"
learning_objective: "A3. Business, economics, and finance"
difficulty: hard
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Modigliani-Miller+Theorem
  - Concepts/Capital+Asset+Pricing+Model
  - Concepts/Cost+of+Capital
answer: "1.00|1.60|11.0"
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:e0fc251a15e702771d5312c552dbcfab4efb34ff24cfa879715bbf51da600597
  sources:
    - "https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-324.md
---

An analyst wants a cost of equity for a private pharmacy chain, which has a debt-to-equity ratio of 0.80. A listed chain in the same business has an equity beta of 1.30 and a debt-to-equity ratio of 0.40. Both pay corporate tax at 25%. Assume that the debt is permanent and has a beta of zero, and use the Modigliani-Miller results with tax. The risk-free rate is 3.0% and the market risk premium is 5.0%.

The beta of the business with no debt is {{1}} (two decimal places). The equity beta of the private chain is {{2}} (two decimal places), and its cost of equity is {{3}}% (one decimal place).

## Explanation

**Blank 1: 1.00.** Remove the effect of the listed chain's debt:

$$\beta_U = \frac{1.30}{1 + (1 - 0.25)(0.40)} = \frac{1.30}{1.30} = 1.00$$

**Blank 2: 1.60.** Put in the private chain's debt:

$$\beta_E = 1.00\,\bigl(1 + (1 - 0.25)(0.80)\bigr) = 1.60$$

**Blank 3: 11.0.** The capital asset pricing model gives ${}3.0\% + 1.60(5.0\%) = 11.0\%$.

Using the listed chain's beta of 1.30 directly gives 9.5%. That is too low, because the private chain has twice the debt for each dollar of equity.

Source: The Nobel Prize, *Press release, Economic Sciences 1990* (https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/); Actuarial Notes, *Modigliani-Miller Theorem*.
