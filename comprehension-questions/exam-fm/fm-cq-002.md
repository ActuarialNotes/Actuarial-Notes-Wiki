---
id: "fm-cq-002"
exam: "Financial Mathematics"
topic: "Discount Factor"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Discount+Factor
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:c1103929b58664a58b3e580bae5e3d578d74d7fb8cd947b8c506364e77f9ba53
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note), §2 eq. (2.1) and p.4, PDF pp.4-5, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-002.md
---

The effective rate of interest rises and nothing else changes. What happens to the present value of a payment due in 5 years?

- A) It rises, because the payment earns more interest
- B) It falls, because each year's discounting is heavier
- C) It is unchanged, because the payment itself is fixed
- D) It falls only if the rate was below the rate of discount

## Explanation

The present value of a payment $C$ due at time $t$ is $C\,v^t$ with $v = \frac{1}{1+i}$. A larger $i$ makes $v$ smaller, so the present value falls.

**Why not the others**

- **A** describes the accumulated value, which grows with the rate. A present value moves the other way.
- **C** treats the present value as the payment. The payment is fixed, but its value today depends on the rate.
- **D** adds a condition the relationship does not have. $v$ falls whenever $i$ rises.
