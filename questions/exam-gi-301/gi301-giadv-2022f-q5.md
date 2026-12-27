---
id: "gi301-giadv-2022f-q5"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Catastrophe Risk Load"
learning_objective: "Catastrophe Models and Risk Loads"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Catastrophe+Risk+Load
  - Concepts/Shapley+Value
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:03ab4a8ab392375d79365e6fc46877b0c34439b31d89767e9f1a7a7c394be683
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2022, Q5, p. 172, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2022, Q5, p. 229, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2022f-q5.md
---

In "An Application of Game Theory: Property Catastrophe Risk Load," Donald Mango (Mango) used Kreps' formula to produce a risk load multiplier for the Marginal Surplus method applied to a portfolio.

You are given the following information:

- Return on marginal surplus is 20%
- Standard normal multiplier is 2.0 (corresponding to a cumulative non-exceedance probability of 97.725%)

## Part a (1 point)

Calculate the risk load multiplier using Kreps' formula.

### Explanation

y = return on margin surplus, selected as 20%

z = standard normal multiplier, selected as 2.0

The risk load multiplier using Kreps' formula is yz / (1 + y) = 0.2 × 2 / 1.2 = 1/3.

## Part b (0.5 points)

Describe how Mango converted this multiplier for use in the Marginal Variance method to ensure that the two methods have the same total risk load for the portfolio.

### Explanation

This multiplier is divided by the standard deviation of the portfolio.

## Part c (1 point)

Mango refers to portfolio variance as a super-additive characteristic function.

Explain what is meant by this reference.

### Explanation

Because of the covariance component, the variance of a portfolio is greater than the sum of the individual account variances.

## Part d (1 point)

Compare the Shapley Value under a variance-based method to the Marginal Variance for calculating a risk load when adding a new account to an existing portfolio.

### Explanation

Shapley Value = Variance(n) + Covariance(L,n)

Marginal Variance = Variance(n) + 2×Covariance(L,n)

Difference is Covariance(L,n)

Marginal Variance > Shapley Value if the covariance of L and n is > 0

## Part e (0.5 points)

Explain why Mango did not pursue the use of a Shapley Value under a standard deviation-based method.

### Explanation

This is due to the complex nature of the mathematics involved. There is no simplifying reduction formula as there exists when using the variance.
