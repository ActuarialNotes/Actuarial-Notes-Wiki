---
id: "fm-cq-066"
exam: "Financial Mathematics"
topic: "Variable Force of Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Variable+Force+of+Interest
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2be5b56a0a1925d413b18767db8d89a5633c0b247c34fe6911943f01b542af6e
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 1: Basic Interest Theory (King Saud University lecture slides), §1.6, a(t) as the exponential of the integrated force, PDF p.77, sha256:c1ff75e7d6084925b8e82d79355521156f38159da0cae503e0af10c4a7381a99 — https://faculty.ksu.edu.sa/sites/default/files/ACTU371_CH1_MN2.pdf"
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 1: Basic Interest Theory (King Saud University lecture slides), §1.1, growth from s to t is a(t)/a(s), PDF p.21, sha256:c1ff75e7d6084925b8e82d79355521156f38159da0cae503e0af10c4a7381a99 — https://faculty.ksu.edu.sa/sites/default/files/ACTU371_CH1_MN2.pdf"
    - "SOA Exam FM Sample Solutions, Q 10, interest from time 3 to time 6 uses a(6)/a(3), PDF p.5, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-066.md
---

The force of interest is $\delta_t$, and a deposit made at time 2 is valued at time 5. Over which interval is $\delta_t$ integrated?

- A) From time 0 to time 2
- B) From time 0 to time 3
- C) From time 0 to time 5
- D) From time 2 to time 5

## Explanation

An amount invested at time $t_1$ grows by time $t_2$ by the factor $\exp\left(\int_{t_1}^{t_2} \delta_r\,dr\right)$. The deposit is in the fund from time 2 to time 5, so the integral runs over that interval.

**Why not the others**

- **A** covers the years before the deposit was made, when it earned nothing.
- **B** has the right length of 3 years and the wrong years. The force of interest differs from one time to another, so the interval must be the one the deposit is invested for.
- **C** gives $a(5)$, the growth of a deposit made at time 0. It includes two years in which this deposit was not yet invested.
