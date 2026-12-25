---
id: "f1fie-an-203"
exam: "Exam F1FIE"
topic: "Par Yield Curve"
learning_objective: "Fixed-income securities"
difficulty: easy
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Par+Yield+Curve
answer: "3.10"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:c1d051b850110f5d05d3bd2c5fa91eaf2dbc73078c43258cf087e69acd45b0bb
  sources:
    - "Bolder and Stréliski, Yield Curve Modelling at the Bank of Canada (Technical Report No. 84), appendix A.4, sha256:29283e33b09704365847960518a01786944008795ba2a3a76956d664d35130fe — https://oar-rao.bank-banque-canada.ca/record/1138/files/tr84.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-203.md
---

The prices today of 1 paid by the Government of Canada in 6, 12, 18 and 24 months are 0.9900, 0.9765, 0.9600 and 0.9400.

Calculate the 2-year par yield for a bond with semi-annual coupons, as a yearly rate compounded semi-annually. Give the answer as a percentage, to 2 decimal places (for example, 1.23).

## Explanation

Let $c$ be the yearly coupon rate. The bond is worth its face value when

$$1 = \frac{c}{2}(0.9900 + 0.9765 + 0.9600 + 0.9400) + 0.9400$$

so

$$c = \frac{2(1 - 0.9400)}{3.8665} = 3.10\%$$

**Common wrong entries**

- **1.55** is the coupon for one half-year.
- **3.12** is the 2-year spot rate, ${}2(0.9400^{-1/4} - 1)$. It uses only the last price, and leaves out the coupons paid before it.

Source: Bolder and Stréliski, *Yield Curve Modelling at the Bank of Canada* ([Bank of Canada Technical Report No. 84](https://oar-rao.bank-banque-canada.ca/record/1138/files/tr84.pdf)), appendix, section A.4. The figures are illustrative.
