---
id: "fm-cq-073"
exam: "Financial Mathematics"
topic: "Nominal Discount Rate Convertible m-thly"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Nominal+Discount+Rate+Convertible+m-thly
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:9bd52b6fa091994710cf802e4004bd906d7965a120a17994f134aca235350d08
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 1: Basic Interest Theory (King Saud University lecture slides), §1.5, discount rate per period is d(m)/m, PDF p.67, sha256:c1ff75e7d6084925b8e82d79355521156f38159da0cae503e0af10c4a7381a99 — https://faculty.ksu.edu.sa/sites/default/files/ACTU371_CH1_MN2.pdf"
    - "SOA, Notation and terminology used for Exam FM, nominal rate of discount d(m), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-073.md
---

A rate is quoted as 6% a year payable in advance, convertible semiannually. What applies in each half-year?

- A) An effective interest rate of 3%
- B) An effective discount rate of 3%
- C) An effective discount rate of 3.05%
- D) An effective discount rate of 6%

## Explanation

A nominal rate $d^{(m)}$ is paid at the effective discount rate $\frac{d^{(m)}}{m}$ for each $m$th of a year, at the start of each one. Here that is 6% divided by 2, or 3% a half-year.

**Why not the others**

- **A** has the right figure and the wrong kind of rate. A rate payable in advance is a rate of discount.
- **C** is $\left[1 - (0.94)^{1/2}\right]$, the half-yearly rate equivalent to an annual effective discount rate of 6%. The 6% quoted is a nominal rate.
- **D** applies the whole year's rate in each half-year.
