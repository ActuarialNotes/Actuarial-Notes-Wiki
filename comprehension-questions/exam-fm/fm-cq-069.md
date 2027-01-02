---
id: "fm-cq-069"
exam: "Financial Mathematics"
topic: "Nominal Interest Rate Convertible m-thly"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Nominal+Interest+Rate+Convertible+m-thly
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2fcfbead9055e761b31a305280dfed6c7488cfe898edf12dbdda3d51c0b16a7b
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 1: Basic Interest Theory (King Saud University lecture slides), §1.5, 1 + i = (1 + i(m)/m)^m, PDF p.53, sha256:c1ff75e7d6084925b8e82d79355521156f38159da0cae503e0af10c4a7381a99 — https://faculty.ksu.edu.sa/sites/default/files/ACTU371_CH1_MN2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-069.md
---

A rate is 12% convertible monthly. How does the equivalent annual effective rate compare with 12%?

- A) Less than 12%, because each month earns under 1%
- B) Exactly 12%, because twelve months of 1% add to 12%
- C) More than 12%, because interest earns interest
- D) Exactly 1%, because the rate is convertible monthly

## Explanation

The rate per month is 1%, and the two rates are equivalent when they give the same accumulated value after a year. So $(1+i) = (1.01)^{12}$ and $i = 12.683\%$.

**Why not the others**

- **A** takes the 12% as an effective rate and looks for a smaller monthly rate. The monthly rate is exactly 1%.
- **B** adds the monthly rates. Each month's interest stays in the account and earns interest, so the months compound.
- **D** is the effective rate per month. The question asks for the rate over a year.
