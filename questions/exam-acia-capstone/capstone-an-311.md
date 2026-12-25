---
id: "capstone-an-311"
exam: "Exam ACIA-CAPSTONE"
topic: "Factor Model"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Factor+Model
  - Concepts/Portfolio
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:262c0c42deebaade299efc4eae8a3fe6725a5396cd628de17e6c55200bb5121e
  sources:
    - "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/f-f_factors.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-311.md
---

A portfolio has 60% in share X and 40% in share Y. Their factor betas are:

| Factor | Premium | X | Y |
| :--- | ---: | ---: | ---: |
| Market | 5.0% | 1.20 | 0.70 |
| Value | 2.0% | 0.50 | -0.25 |

The risk-free rate is 3.0%. What return does this two-factor model require on the portfolio?

- A) 5.4%
- B) 8.0%
- C) 8.4%
- D) 8.8%
- E) 10.0%

## Explanation

**C is correct.** Weight the betas first:

- Market: ${}0.6(1.20) + 0.4(0.70) = 1.00$.
- Value: ${}0.6(0.50) + 0.4(-0.25) = 0.20$.

The required return is ${}3.0\% + 1.00(5.0\%) + 0.20(2.0\%) = 8.4\%$.

**Why not the others:**

- **A**: This leaves out the risk-free rate.
- **B**: This uses the market factor alone, as a single-factor model would.
- **D**: This treats Y's value beta as $+0.25$, which gives a portfolio beta of 0.40 to value.
- **E**: This is the required return on share X alone: ${}3.0\% + 1.2(5.0\%) + 0.5(2.0\%)$. The portfolio also holds Y, which has less of both risks.

Source: French, *Fama/French factors* (https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/f-f_factors.html); Actuarial Notes, *Factor Model*.
