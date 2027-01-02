---
id: "fm-cq-078"
exam: "Financial Mathematics"
topic: "Cash Flow"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Cash+Flow
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:c1552b71288b1f1358a40ff83647116b949d63eabddb79a3d25151791347e33c
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 1: Basic Interest Theory (King Saud University lecture slides), §1.1, present and future value of a cash flow, PDF p.25, sha256:c1ff75e7d6084925b8e82d79355521156f38159da0cae503e0af10c4a7381a99 — https://faculty.ksu.edu.sa/sites/default/files/ACTU371_CH1_MN2.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17), §2, formula (2.1), PDF p.4, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-078.md
---

A project has cash flows at times 1, 2 and 3. How is the set valued at a rate of interest?

- A) The amounts are added as they stand, with no discounting
- B) The amounts are added, and the total is discounted one period
- C) The inflows are discounted, and the outflows are left out
- D) Each amount is moved to one date, and the results are added

## Explanation

A set of cash flows is valued by moving each cash flow to one date and adding. At time 0 this is $\text{PV} = \sum_t C_t\,v^t$, with each cash flow discounted for its own time.

**Why not the others**

- **A** gives the total of the amounts. Amounts at different times have different values at a rate of interest.
- **B** discounts every amount by the same factor, although the three fall at different times.
- **C** drops the outflows. They are counted as negative cash flows and discounted like the others.
