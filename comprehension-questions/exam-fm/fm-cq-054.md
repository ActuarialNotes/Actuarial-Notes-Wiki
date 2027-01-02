---
id: "fm-cq-054"
exam: "Financial Mathematics"
topic: "Equation of Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Equation+of+Value
answer: "A"
points: 1
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:70745dfaa13c15c01dbd65fffc32b3ef5e7241acfc3c5d0320961b4248f8a7d2
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.2, Simple interest, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), Equations of Value, p.56, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.4, pp.10 and 13, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-054.md
---

Under compound interest at one rate, every comparison date gives the same answer. Which change can make the answer depend on the date chosen?

- A) Interest is simple rather than compound
- B) The unknown is a time rather than a payment
- C) The date chosen is after the last payment
- D) The date chosen is a date other than time 0

## Explanation

Under simple interest each payment earns interest from its own date, and the answer can depend on the comparison date. Under compound interest, moving the date multiplies both sides by the same power of $(1+i)$, so nothing changes.

**Why not the others**

- **B** changes how the equation is solved, by logarithms in place of division. The comparison date still does not matter.
- **C** is an accumulated value equation. It is the present value equation with both sides multiplied by the same factor.
- **D** assumes that only time 0 is safe. Under compound interest any date gives the same answer.
