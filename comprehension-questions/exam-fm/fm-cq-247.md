---
id: "fm-cq-247"
exam: "Financial Mathematics"
topic: "Portfolio"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Portfolio
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:40bb189e1e3907a72c5cfe1082f0b1fcb035d39c9b2050123530fa24d92395b2
  sources:
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 149, PDF p.40 (asset values added to give 60,000), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), value of a bond portfolio, PDF p.5, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-247.md
---

An investor holds several bonds together and values them all at one interest rate. What is the whole holding worth at that rate?

- A) The total of the bonds' present values
- B) The average of the bonds' present values
- C) The total of the bonds' face amounts
- D) The present value of the longest bond

## Explanation

At an interest rate $i$, the value of a collection of assets is the sum of their present values, $P(i) = P_1(i) + P_2(i) + \cdots + P_n(i)$.

**Why not the others**

- **B** averages where the values add. Averaging is how the durations of the assets are combined, with each asset's value as its weight.
- **C** adds amounts payable in the future without discounting them.
- **D** counts one asset and leaves out the rest.
