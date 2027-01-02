---
id: "fm-cq-007"
exam: "Financial Mathematics"
topic: "Current Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Current+Value
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2ddb72cb9afeb85ab3257d0e0949f712ef847499af4c021fabee2e08132e3cbd
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, Current Value, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-007.md
---

Payments are made at times 0, 3 and 6, and their current value at time 4 is wanted. How is each payment moved to time 4?

- A) All three payments are discounted, as for a value at time 0
- B) All three payments are accumulated, as for a value at time 6
- C) Those at 0 and 3 are accumulated; that at 6 is discounted
- D) Those at 0 and 3 are discounted; that at 6 is accumulated

## Explanation

Cash flows before the valuation date are accumulated to it, and cash flows on or after it are discounted. Times 0 and 3 come before time 4, and time 6 comes after it.

**Why not the others**

- **A** gives the present value at time 0, a different date from the one asked for.
- **B** gives the future value at time 6, again a different date.
- **D** has the two directions reversed. A payment already made has earned interest by time 4, and a payment still to come is worth less than its amount.
