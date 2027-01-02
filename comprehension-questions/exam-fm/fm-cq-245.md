---
id: "fm-cq-245"
exam: "Financial Mathematics"
topic: "Modified Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Modified+Duration
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:a2d6ff77850bc3571c032f4ca68648250a52f6c642651ac20bb3a91bed4d0d3c
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 3, (3.2), PDF p.5, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, derivatives of the present value, p.14, sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-245.md
---

For positive cash flows, why does $D_{\text{mod}} = -\frac{P'(i)}{P(i)}$ carry a minus sign?

- A) Because $P(i)$ is negative, so the result is positive
- B) Because the rate is taken to fall rather than to rise
- C) Because $P'(i)$ is negative, so the result is positive
- D) Because a rise in the rate should give a negative result

## Explanation

With positive cash flows, $P'(i) = -\sum_t t\,R_t\,(1+i)^{-t-1}$ is negative. The minus sign makes the result positive.

**Why not the others**

- **A** puts the negative sign on the wrong quantity. The present value of positive cash flows is positive, and its derivative is negative.
- **B** reads the sign as a direction of movement. The measure describes the fall in present value as the rate rises.
- **D** has the purpose reversed. Without the sign the ratio would be negative.
