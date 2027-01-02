---
id: "fm-cq-006"
exam: "Financial Mathematics"
topic: "Present Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Present+Value
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:dbcf70067a6cb83fb3793c4700cf08508d58a2eba96e9a8197ee09b58fe178dd
  sources:
    - "SOA Exam FM Sample Solutions, Q75, PDF p.22, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.7, p.26, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-006.md
---

The interest rate is quoted as a nominal 6% a year convertible monthly. How is a payment due in 18 months discounted?

- A) At 0.5% a month for 18 months
- B) At 6% a month for 18 months
- C) At 6% a year for 1.5 years
- D) At 0.5% a year for 1.5 years

## Explanation

A nominal rate $i^{(m)}$ is $m$ times the rate per $\frac{1}{m}$ of a year, so 6% convertible monthly is 0.5% a month. The payment is 18 months away and is discounted at 0.5% for each of them.

**Why not the others**

- **B** uses the quoted annual figure as the rate for each month.
- **C** uses the nominal rate as though it were an annual effective rate, which gives a different and wrong value.
- **D** divides the rate by 12 but leaves the time in years.
