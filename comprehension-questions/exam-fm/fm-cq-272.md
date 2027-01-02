---
id: "fm-cq-272"
exam: "Financial Mathematics"
topic: "Asset-Liability Portfolio"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Asset-Liability+Portfolio
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:36fda44455093fe86dab049c8938c8d8a6a3ad63d5c28ace78a5680b80656826
  sources:
    - "University of Texas at Austin, interest theory lecture 9.4, Immunization, surplus as a function of the rate with fixed cash flows, PDF p.2, sha256:305cc75e2334cc4eaebf707514ba0cfc08ef3aae50677dedb141725d1ee0952f — https://web.ma.utexas.edu/users/mcudina/Lecture9_4.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), timings and amounts unaffected by the change in rate, PDF p.3, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-272.md
---

The interest rate changes immediately. How is the surplus after the change found?

- A) Revalue the assets at the new rate and keep the liabilities
- B) Revalue the liabilities at the new rate and keep the assets
- C) Revalue both sides at the new rate, cash flows unchanged
- D) Revalue both sides at the new rate, cash flows scaled to it

## Explanation

The effect of an immediate change in the rate is found by holding the cash flows fixed and revaluing both sides at the new rate.

**Why not the others**

- **A** moves one side only. The liabilities are discounted at the same rate as the assets.
- **B** makes the same mistake with the other side.
- **D** changes the cash flows. They are held fixed, and only the rate that values them moves.
