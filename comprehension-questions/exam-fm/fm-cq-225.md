---
id: "fm-cq-225"
exam: "Financial Mathematics"
topic: "Yield Curve"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Yield+Curve
answer: "D"
points: 1
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:17cef7692840f9c0d2bd171b09120c2b3576835fa50defbc17d5c57c6a868ea2
  sources:
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, valuing cash flows with spot rates, p.6 (the single rate that reproduces the price), sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
    - "Texas Tech University, interest theory slides, chapter 7, yield rate, PDF pp.1-2, sha256:e998700257ca809bc2887e098ae74b65c3c76bb4c104da52332c3056dcdfe3df — https://www.math.ttu.edu/hongwei/Slide-ch-7s.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-225.md
---

Each of three annual payments of 1,000 is discounted at the spot rate for its own time. A level yield rate of 4.06% gives the same total present value. What is the 4.06%?

- A) The spot rate for the longest of the three terms
- B) The plain average of the three spot rates
- C) One rate that gives any set of payments the curve's value
- D) One rate that gives these payments the curve's value

## Explanation

The level yield rate is the single rate that gives a set of cash flows the same present value as discounting each at its own spot rate. It stands in for the whole curve for that set of cash flows.

**Why not the others**

- **A** is a spot rate, which discounts only the payment at its own time.
- **B** averages the rates. The level rate is found from the present value.
- **C** carries the rate over to other payments. Another set of cash flows has its own level rate.
