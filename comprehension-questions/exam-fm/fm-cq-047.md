---
id: "fm-cq-047"
exam: "Financial Mathematics"
topic: "Real Rate of Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Real+Rate+of+Interest
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:a3d25ae5ebfdc7e499955312bfd2e7ca843619f312fbab86aa0127ffbee42390
  sources:
    - "Federal Reserve Bank of St. Louis, FRED Blog, Constructing ex ante real interest rates (19 May 2022), example of 5% interest and 10% inflation, sha256:a63480608588e25d7723441c49449435ea071054165283094af9971cefe6c29b — https://fred.stlouisfed.org/blog/2022/05/constructing-ex-ante-real-interest-rates-on-fred/"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-047.md
---

Prices are rising faster than the rate of interest charged in the market. Where does the real rate of interest lie?

- A) Above the market rate
- B) Between zero and the market rate
- C) Below zero
- D) At exactly zero

## Explanation

The real rate is $i' = \frac{i - r}{1 + r}$. When inflation $r$ exceeds $i$ the numerator is negative, so the real rate is negative.

**Why not the others**

- **A** would need prices to be falling. Positive inflation puts the real rate below $i$.
- **B** holds when inflation is positive but lower than $i$.
- **D** holds only when inflation equals $i$.
