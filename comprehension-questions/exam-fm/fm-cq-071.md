---
id: "fm-cq-071"
exam: "Financial Mathematics"
topic: "Effective Discount Rate"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Effective+Discount+Rate
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:97f501dda02c2a418c2f6820c7a41b413f2ac545b50593f8fc8ad8b387543d62
  sources:
    - "SOA, Notation and terminology used for Exam FM, d = i/(1+i), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 1: Basic Interest Theory (King Saud University lecture slides), §1.4, interest as a share of the starting balance and discount as a share of the ending balance, PDF p.43, sha256:c1ff75e7d6084925b8e82d79355521156f38159da0cae503e0af10c4a7381a99 — https://faculty.ksu.edu.sa/sites/default/files/ACTU371_CH1_MN2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-071.md
---

Interest is positive. How does the effective discount rate $d$ for a period compare with the equivalent effective rate of interest $i$?

- A) $d$ is larger, because it is paid a period sooner
- B) $d$ is equal, because both measure the same interest
- C) $d$ is smaller, because it is a share of the end amount
- D) $d$ is smaller, because it is a share of the start amount

## Explanation

Both rates measure the same interest for the period. The rate of interest is a share of the amount at the start, and the discount rate is a share of the larger amount at the end, so $d < i$ whenever $i > 0$.

**Why not the others**

- **A** reasons from the timing of the payment. The comparison follows from what each rate is a share of, and $d = \frac{i}{1+i}$ is below $i$.
- **B** is right that the interest is the same. The two rates divide it by different amounts.
- **D** has the right direction and the wrong reason. The rate that is a share of the start amount is $i$.
