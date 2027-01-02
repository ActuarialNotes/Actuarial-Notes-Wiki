---
id: "fm-cq-063"
exam: "Financial Mathematics"
topic: "Time Value of Money Equations"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Time+Value+of+Money+Equations
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:b61ae7fafa7289aacdb80deb269dfe12c97ec46b1c45b719664bde666b1866e0
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 1: Basic Interest Theory (King Saud University lecture slides), §1.1, equivalent values at different times, PDF p.21, sha256:c1ff75e7d6084925b8e82d79355521156f38159da0cae503e0af10c4a7381a99 — https://faculty.ksu.edu.sa/sites/default/files/ACTU371_CH1_MN2.pdf"
    - "SOA Exam FM Sample Solutions, Q 6, equation of value at a comparison date, PDF p.4, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-063.md
---

\$1,000 is due at time 2 and \$1,000 at time 5, and interest is positive. What must happen before the two are compared?

- A) Nothing, because the two amounts are equal
- B) Each is divided by the periods to its date
- C) Both are moved to one time at the rate
- D) Both are converted to simple interest

## Explanation

Values are compared or subtracted only once they are at the same time. One amount is moved to the other's date, or both to a third date, with $(1+i)^k$ or $v^k$.

**Why not the others**

- **A** reads equal amounts as equal values. At a positive rate, \$1,000 at time 2 is worth more than \$1,000 at time 5.
- **B** spreads each amount over its periods. Moving a value through time multiplies it by a power of $(1+i)$ or $v$.
- **D** changes how interest is earned and still leaves the two amounts at different times.
