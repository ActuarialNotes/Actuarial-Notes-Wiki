---
id: "fm-an-082"
exam: "Financial Mathematics"
topic: "Nominal Interest Rate"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Nominal+Interest+Rate
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f6474484a99eb87e7603b1a363f39d24f97cbe8df348749eeccc9ea5c9324b97
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-082.md
---

The annual effective rate is $i$. What is the equivalent effective rate per month?

- A) $i / 12$
- B) $(1+i)^{12} - 1$
- C) $\left(1 + i/12\right)^{12} - 1$
- D) $(1+i)^{1/12} - 1$

## Explanation

The effective rate per $\frac{1}{m}$ of a year equivalent to an annual effective rate $i$ is $(1+i)^{1/m} - 1$. With $m = 12$ that is $(1+i)^{1/12} - 1$.

**Why not the others**

- **A** divides by 12, which turns a nominal rate convertible monthly into a monthly rate. $i$ is an effective rate.
- **B** compounds $i$ twelve times, which gives the rate for 12 years.
- **C** treats $i$ as a nominal rate and returns an annual effective rate.
