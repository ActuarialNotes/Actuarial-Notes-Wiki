---
id: "fm-cq-232"
exam: "Financial Mathematics"
topic: "Convexity"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Convexity
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:96920a9e8b62372a4f935134ef33b20bf2a42e44882000bb1904aebb489123e8
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 5, (5.1), PDF p.7, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, Taylor expansion of the present value, p.14, sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-232.md
---

The present value of a set of cash flows is drawn as a function of the interest rate. Which feature of the graph does convexity measure?

- A) How steeply it slopes downward at the current rate
- B) How high it stands at the current rate
- C) Where it crosses the horizontal axis
- D) How much it bends away from a straight line

## Explanation

Convexity measures the curvature of the present value as a function of the interest rate. Modified convexity is $\frac{P''(i)}{P(i)}$, built on the second derivative.

**Why not the others**

- **A** is the slope, which modified duration measures with the first derivative, $-P'(i)/P(i)$.
- **B** is the present value itself, $P(i)$.
- **C** is a point on the graph. Convexity describes the shape of the curve.
