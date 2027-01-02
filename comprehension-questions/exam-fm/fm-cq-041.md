---
id: "fm-cq-041"
exam: "Financial Mathematics"
topic: "Effective Rate"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Effective+Rate
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:38fce8f19125214eba1acc7c0442f830d7b338c6188f73fa5923adc455270d0c
  sources:
    - "SOA Exam FM Sample Solutions, Q77, PDF p.22, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-041.md
---

The effective rate per month is $j$. What is the equivalent effective rate per quarter?

- A) $j / 3$
- B) $j \times 3$
- C) $(1+j)^{1/3} - 1$
- D) $(1+j)^3 - 1$

## Explanation

An effective rate for a longer period is found by compounding. A quarter is 3 months, so the quarterly rate is $(1+j)^3 - 1$.

**Why not the others**

- **A** divides, which makes the rate for the longer period smaller than the monthly rate.
- **B** multiplies without compounding, which gives a nominal rate and leaves out interest on interest.
- **C** takes a root, which converts a rate to a shorter period.
