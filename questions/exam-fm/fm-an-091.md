---
id: "fm-an-091"
exam: "Financial Mathematics"
topic: "Real Rate of Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Real+Rate+of+Interest
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:2cb72c70e1f70190ced6a6804f1194f5291b11e42fe57c7e990cca2875acb0cd
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-091.md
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
