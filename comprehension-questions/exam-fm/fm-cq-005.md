---
id: "fm-cq-005"
exam: "Financial Mathematics"
topic: "Present Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Present+Value
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:955a1c3a575c4badb6dccb2c2f0a29290820d2c0c53925ddaa3ffa6c6d3b4048
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note), §2 eq. (2.1), PDF p.4, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §2, Example 6, p.61, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-005.md
---

Payments of \$1,000 are due at times 1, 2 and 4. With discount factor $v$, how is the present value of the set found?

- A) Total the payments and multiply by $v^4$, for the last of the times
- B) Total the payments and multiply by $v^7$, for the sum of the times
- C) Multiply every payment by the same $v$ and total the three results
- D) Multiply each payment by $v^t$ for its own time and total

## Explanation

The present value of a set of cash flows is the sum of the present values of its payments, $\text{PV} = \sum_t C_t\,v^t$. Each payment is multiplied by $v^t$ for its own time $t$.

**Why not the others**

- **A** discounts all three payments from time 4, so the two earlier payments are discounted for too long.
- **B** adds the times together. Each time belongs to one payment and sets the power of $v$ for that payment alone.
- **C** discounts every payment for one period, which is right only for the payment at time 1.
