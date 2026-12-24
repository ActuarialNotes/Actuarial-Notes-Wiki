---
id: "f1ret-an-146"
exam: "Exam F1RET"
topic: "Aggregate Cost Method"
learning_objective: "Retirement benefits and pension mathematics"
difficulty: hard
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Aggregate+Cost+Method
  - Concepts/Actuarial+Gain+and+Loss
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:2e720d5b60a029a00d329ed322b3ddfb3fd2c9a26fa8c4dc2c9a8cff2d6d5ee4
  sources:
    - "SOA, Exam RET 201 curated past exam solutions, RETFRC Spring 2023 Q5, pp. 39-40 (aggregate), sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-146.md
---

A plan uses the aggregate cost method, with a rate that is a percentage of pay. The plan is closed to new members. Over the next year every assumption is met exactly, no one leaves, and the sponsor pays the aggregate contribution on time.

What happens to the contribution rate at the next valuation?

- A) It rises, because fewer years of future pay are left to spread the cost over
- B) It falls, because the assets have grown by the contribution and interest
- C) It stays the same, because the contribution paid exactly the part of the cost that fell due
- D) It rises if the plan has a deficit and falls if it has a surplus

## Explanation

The answer is **C**. The rate $k$ solves: benefits = assets + $k$ × future pay, all as present values. If the year goes as assumed, each side grows with interest and the contribution moves from "future pay" to "assets". The same $k$ still balances the equation.

- **A** is half true. Future pay does shrink, and so does the unfunded cost, in the same proportion.
- **B** counts the growth in the assets and forgets that the value of the benefits also grows with interest.
- **D** treats a deficit as a separate item. The rate already includes it.

Closing the plan matters when experience is *not* as assumed. A loss is then spread over a shrinking amount of future pay, so the same loss moves the rate by more each year. Open plans also get relief from new members, whose own cost is often below the group's rate.

Source: Actuarial Notes, *Aggregate Cost Method*.
