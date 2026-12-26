---
id: "capstone-an-334"
exam: "Exam ACIA-CAPSTONE"
topic: "Option Elasticity"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/Option+Elasticity
answer: "AD"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:613ec11d324aba3fa467115c1014bdfc48e98103ea465968ed5a40b470c458dc
  sources:
    - "https://www.kellogg.northwestern.edu/faculty/mcdonald/htm/erratum395.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-334.md
---

Which statements about the elasticity of European options on a share that pays no dividends are correct?

Select every option that applies.

- A) The elasticity of a call is never less than 1
- B) The elasticity of a put is between -1 and 0
- C) A call and its underlying share have the same volatility
- D) A call and its underlying share have the same Sharpe ratio
- E) The elasticity of a call falls as the option moves further out of the money

## Explanation

**A and D are correct.**

- **A**: A call is worth less than the $S\Delta$ of shares it contains, because the rest is borrowed. So $S\Delta/C \ge 1$.
- **D**: Both the risk premium and the volatility of a call are $\Omega$ times the share's, so the ratio is the same.

**Why not the others:**

- **B**: The delta of a put is between -1 and 0. Its elasticity has no lower limit, because the price in the denominator can be very small.
- **C**: The call's volatility is $\Omega$ times the share's.
- **E**: The elasticity rises. The call's price falls faster than its delta.

Source: McDonald, *Derivatives Markets*, erratum on the elasticity and risk premium of a portfolio (https://www.kellogg.northwestern.edu/faculty/mcdonald/htm/erratum395.pdf); Actuarial Notes, *Option Elasticity*.
