---
id: "capstone-an-333"
exam: "Exam ACIA-CAPSTONE"
topic: "Option Elasticity"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Option+Elasticity
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:d7da41cbfbabfcf7d9d07d02c37aa9223923d4aad9166a4a591cb3b17f4bb29e
  sources:
    - "https://www.kellogg.northwestern.edu/faculty/mcdonald/htm/erratum395.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-333.md
---

An investor owns 100 shares at \$50 each and has written 100 calls on them. Each call costs \$4 and has a delta of 0.60. The expected return on the share is 10% and the risk-free rate is 4%, and the share pays no dividends. What is the risk premium of the position?

- A) 0.0%
- B) 2.4%
- C) 2.6%
- D) 6.0%
- E) 45.0%

## Explanation

**C is correct.**

- The position is worth ${}100(50) - 100(4) = \$4{,}600$.
- Its delta is ${}100(1) - 100(0.60) = 40$ shares.
- Its elasticity is ${}50(40)/4{,}600 = 0.435$.
- Its risk premium is ${}0.435(10\% - 4\%) = 2.6\%$.

**Why not the others:**

- **A**: The position isn't free of risk. That would need ${}1/0.60 = 1.67$ calls written for each share.
- **B**: This multiplies the premium by the delta of 0.40 for each share, which leaves out that the calls lower the money invested to \$46 a share.
- **D**: This is the premium on the shares alone.
- **E**: This is the premium on one long call, whose elasticity is ${}50(0.60)/4 = 7.5$.

Source: McDonald, *Derivatives Markets*, erratum on the elasticity and risk premium of a portfolio (https://www.kellogg.northwestern.edu/faculty/mcdonald/htm/erratum395.pdf); Actuarial Notes, *Option Elasticity*.
