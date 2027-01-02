---
id: "fm-cq-048"
exam: "Financial Mathematics"
topic: "Real Rate of Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Real+Rate+of+Interest
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:01b7e14816ec8182ed7472492f2e21cf4f228d0a67a354a7e7118a4c5775dd01
  sources:
    - "Federal Reserve Bank of St. Louis, FRED Blog, Constructing ex ante real interest rates (19 May 2022), exact formula and approximation, sha256:a63480608588e25d7723441c49449435ea071054165283094af9971cefe6c29b — https://fred.stlouisfed.org/blog/2022/05/constructing-ex-ante-real-interest-rates-on-fred/"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-048.md
---

The rate of interest is 8% and inflation is 3%, so subtracting gives 5%. How does the exact real rate compare with 5%?

- A) A little below 5%, as $(i - r)$ is divided by $(1+r)$
- B) Exactly 5%, as the rate of inflation is simply taken off
- C) A little above 5%, as the product $i'r$ is added on
- D) About 11%, as inflation adds to the growth in dollars

## Explanation

The exact real rate is $i' = \frac{i - r}{1 + r}$, which here is 5% divided by 1.03, about 4.854%. Subtracting the rates is an approximation for small rates.

**Why not the others**

- **B** takes the approximation for the exact result.
- **C** puts the product on the wrong side. $i = i' + r + i'r$, so $i'$ is less than $i - r$.
- **D** adds the two rates. Inflation is removed from the rate of interest.
