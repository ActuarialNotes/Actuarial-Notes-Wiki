---
id: "f1pc-an-005"
exam: "Exam F1PC"
topic: "Data Mining"
learning_objective: "Pricing – segmentation"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Data+Mining
  - Concepts/Generalized+Linear+Model
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1cd01ef6db2ede6e711ef61a699463f1022297ff4a32ccb599af7131cb2fa180
  sources:
    - "James, Witten, Hastie and Tibshirani, An Introduction to Statistical Learning, 2nd ed. (2021), section 2.1.2, https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f"
    - "Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 183-185, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-005.md
---

An insurer has 2,500 farm policies with 140 claims over five years. A consultant proposes replacing the insurer's generalized linear model (GLM), which has four rating variables, with a non-parametric method that uses 60 variables.

## Part a (2 points)

Compare a parametric with a non-parametric approach. Include one advantage of each.

### Explanation

A parametric approach assumes the form of the relationship between the predictors and the response, and then estimates a small number of parameters. A GLM with a log link is an example. It needs fewer observations, and its coefficients convert directly to rating differentials.

A non-parametric approach makes no explicit assumption about the form of the relationship. Decision trees and nearest-neighbour averages are examples. It can fit a much wider range of shapes, so it avoids the error of assuming the wrong form. It needs far more observations to estimate the relationship accurately.

Source: James, Witten, Hastie and Tibshirani, *An Introduction to Statistical Learning*, section 2.1.2.

## Part b (2 points)

Recommend whether the insurer should accept the proposal, and suggest a use for data mining that suits this portfolio.

### Explanation

The insurer should not accept it. With 140 claims, a flexible method searching 60 variables has too little data for an accurate estimate and would be likely to fit random variation. The results would also be hard to explain in a rate filing or to underwriters.

Data mining can still support the GLM. Acceptable uses include:

- shortening the list of 60 candidates to a few to test in the GLM
- clustering small territories or farm types into larger groups
- looking for an interaction between two of the present variables

Any candidate found this way is tested on data not used in the search before it enters the rating plan.

Source: Werner and Modlin, *Basic Ratemaking*, Chapter 10, pp. 183–185.
