---
id: "f1fie-an-202"
exam: "Exam F1FIE"
topic: "Par Yield Curve"
learning_objective: "Fixed-income securities"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Par+Yield+Curve
  - Concepts/Spot+Rate
answer: "B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:c4fb0a0599e07ced2cf763e47d6ead7b1d6e199d3faf89428cfab99e736f37d2
  sources:
    - "Bolder and Stréliski, Yield Curve Modelling at the Bank of Canada (Technical Report No. 84), appendix A.2, sha256:29283e33b09704365847960518a01786944008795ba2a3a76956d664d35130fe — https://oar-rao.bank-banque-canada.ca/record/1138/files/tr84.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-202.md
---

The Government of Canada spot curve slopes downwards. The spot rates for 1, 2 and 3 years are 5.0%, 4.5% and 4.0%. Two 3-year bonds with annual coupons are both priced correctly on this curve. Bond X has a 2% coupon and Bond Y has an 8% coupon.

Which statement about the yields to maturity is correct?

- A) X has the higher yield, because a low coupon always gives a higher yield at a given term.
- B) Y has the higher yield, because more of its value is discounted at the short rates.
- C) The yields are equal, because the two bonds have the same issuer and term.
- D) Y has the lower yield, because its price is above its face value.

## Explanation

The correct answer is **B**.

The prices of 1 paid in 1, 2 and 3 years are 0.952381, 0.915730 and 0.888996.

- Bond X is worth ${}2(2.757107) + 88.8996 = 94.41$, a yield of ${}4.01\%$.
- Bond Y is worth ${}8(2.757107) + 88.8996 = 110.96$, a yield of ${}4.05\%$.

A yield to maturity is a blend of the spot rates at which the payments are discounted. Bond Y pays more early, when this curve is at its highest, so its yield is higher. The par yield of ${}4.03\%$ lies between the two.

**Why not the others**

- **(A)** That is the pattern on a curve that slopes upwards. The order reverses when the curve does.
- **(C)** Issuer and term fix the spot rates, but the size of the coupon decides how they are weighted.
- **(D)** A price above face value shows only that the yield is below the 8% coupon rate.

Source: Bolder and Stréliski, *Yield Curve Modelling at the Bank of Canada* ([Bank of Canada Technical Report No. 84](https://oar-rao.bank-banque-canada.ca/record/1138/files/tr84.pdf)), appendix, section A.2 on the coupon effect. The figures are illustrative.
