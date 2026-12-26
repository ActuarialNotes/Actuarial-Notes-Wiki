---
id: "f2fie-an-252"
exam: "Exam F2FIE"
topic: "Feature Engineering"
learning_objective: "Machine learning, neural networks, application of blockchain on insurance"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Feature+Engineering
  - Concepts/Data+Preparation
answer: "39"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:c3de2eeacc6e964564c220e5c6a1f88c3547873b6d41f009a5769fa18ae026f3
  sources:
    - "scikit-learn, Preprocessing data, on encoding categories, sha256:0d90381c7e5cb0f62efbc50d4f49000064a2be17c83057636721da8259176b73 — https://scikit-learn.org/stable/modules/preprocessing.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-252.md
---

A linear model for claim cost has an intercept and two categorical predictors: region, with 8 levels, and roof type, with 5 levels. Each is turned into indicator variables with one level as the base. The analyst also adds every interaction between region and roof type.

How many coefficients does the model have, without counting the intercept?

## Explanation

- Region needs ${}8 - 1 = 7$ indicators.
- Roof type needs ${}5 - 1 = 4$ indicators.
- The interactions are the products of one from each set, ${}7 \times 4 = 28$.

The total is ${}7 + 4 + 28 = 39$. With the intercept there are 40, one for each of the ${}8 \times 5$ combinations.

An answer of 53 is wrong because it keeps all the levels, ${}8 + 5 + 40$. The indicators for a predictor would then add to 1 in every row, which repeats the intercept, and the coefficients couldn't be found uniquely.

Source: scikit-learn, [Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html), on encoding categorical features. The figures are the solution's own.
