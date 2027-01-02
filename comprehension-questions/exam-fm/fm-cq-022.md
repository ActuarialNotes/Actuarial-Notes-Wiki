---
id: "fm-cq-022"
exam: "Financial Mathematics"
topic: "Accumulation Function"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Accumulation+Function
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:882a198b727c6353a6836cea94fcfa0295c1e6fb4877d801144e0278804bf485
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.2, p.4, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-022.md
---

An account has $a(5) = 1.25$. What does that say about the account?

- A) 1 invested at time 0 is worth 1.25 at time 5
- B) 1 invested at time 5 is worth 1.25 a year later
- C) The account earns 1.25% a year for 5 years
- D) 1.25 invested at time 0 is worth 1 at time 5

## Explanation

$a(t)$ gives the accumulated value at time $t$ of 1 invested at time 0. So $a(5) = 1.25$ means that 1 invested at time 0 has grown to 1.25 by time 5.

**Why not the others**

- **B** starts the investment at time 5. $a(t)$ starts at time 0.
- **C** reads the value as a rate. 1.25 is an amount per unit invested.
- **D** turns it round. The investment starts at 1, and 1.25 is where it ends.
