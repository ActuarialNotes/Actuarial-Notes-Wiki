---
id: "f2fie-an-253"
exam: "Exam F2FIE"
topic: "Feature Scaling"
learning_objective: "Machine learning, neural networks, application of blockchain on insurance"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Feature+Scaling
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:b6725e637556055b3db50a65f405913151c3d0c5fd212c8a673dbc98de7bcfda
  sources:
    - "scikit-learn, Preprocessing data, on standardization, sha256:0d90381c7e5cb0f62efbc50d4f49000064a2be17c83057636721da8259176b73 — https://scikit-learn.org/stable/modules/preprocessing.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-253.md
---

An insurer groups policyholders by finding the most similar past customer. The training data gives a mean age of 40 with a standard deviation of 12, and a mean income of \$55,000 with a standard deviation of \$26,000.

| | Age | Income |
| :--- | ---: | ---: |
| New customer | 52 | \$68,000 |
| Past customer P | 25 | \$67,000 |
| Past customer Q | 50 | \$74,500 |

## Part a (2 points)

Calculate the new customer's standardized age and income.

### Answer

1.0 and 0.5

### Explanation

- Age: $(52 - 40)/12 = 1.0$
- Income: $(68{,}000 - 55{,}000)/26{,}000 = 0.5$

## Part b (3 points)

Find which past customer is closer to the new one, by straight-line distance, with and without standardization.

### Answer

Q with standardization, P without it

### Explanation

| | P | Q |
| :--- | ---: | ---: |
| Raw distance | ${}\sqrt{27^2 + 1{,}000^2} = 1{,}000$ | ${}\sqrt{2^2 + 6{,}500^2} = 6{,}500$ |
| Standardized age gap | ${}27/12 = 2.25$ | ${}2/12 = 0.17$ |
| Standardized income gap | ${}1{,}000/26{,}000 = 0.04$ | ${}6{,}500/26{,}000 = 0.25$ |
| Standardized distance | 2.25 | 0.30 |

Without scaling the distance is almost all income, because dollars are large numbers. The 27-year gap in age hardly counts.

## Part c (2 points)

The insurer is also fitting a decision tree and a lasso regression to the same data. State whether each needs standardized predictors, and why.

### Explanation

**Sample answer**

The tree doesn't. It splits one predictor at a time at a cut point, and changing the units moves the cut point without changing who falls on each side.

The lasso does. Its penalty adds up the sizes of the coefficients, and a coefficient's size depends on the units. Income in dollars has a tiny coefficient that is hardly penalized, and age has a larger one that is.

**What earns credit:** the correct answer for each, with its reason.

Source: scikit-learn, [Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html), on standardization. The figures are the solution's own.
