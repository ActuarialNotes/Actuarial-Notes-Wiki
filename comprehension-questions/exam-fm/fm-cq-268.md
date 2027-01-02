---
id: "fm-cq-268"
exam: "Financial Mathematics"
topic: "1st-Order Macaulay Approximation"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/1st-Order+Macaulay+Approximation
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e41998383f2909ceed63694a7547bbe59e517766aa4ff9eb0dc7fd8748b93c39
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 4, (4.2), PDF p.6, and the single cash flow remark, PDF p.7, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 3, (3.5), PDF p.6, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-268.md
---

The estimate $P(i) \approx P(i_0)\left(\frac{1+i_0}{1+i}\right)^{D_{\text{mac}}(i_0)}$ moves a present value to a new rate by treating the cash flows as what?

- A) A single payment due at their plain average time
- B) A single payment due at the time of the last cash flow
- C) A single payment due at their modified duration
- D) A single payment due at their Macaulay duration

## Explanation

The estimate moves the present value to the new rate as if all the cash flows were one payment due at time $D_{\text{mac}}$. The factor $\left(\frac{1+i_0}{1+i}\right)^{t}$ is what revalues a single payment due at time $t$.

**Why not the others**

- **A** leaves out the weights. The exponent is the Macaulay duration, in which each time is weighted by present value.
- **B** uses the time of the last payment and ignores when the earlier ones fall.
- **C** uses the duration that belongs to the linear estimate, $P(i_0)\,[1 - (i - i_0)\,D_{\text{mod}}(i_0)]$.
