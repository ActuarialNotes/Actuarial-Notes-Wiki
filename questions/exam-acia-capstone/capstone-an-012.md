---
id: "capstone-an-012"
exam: "Exam ACIA-CAPSTONE"
topic: "Generalized Additive Model"
learning_objective: "A5. Predictive analytics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Generalized+Additive+Model
  - Concepts/Predictor+Variable
  - Concepts/Interaction
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:cde52109803d7ec5275019b6ea8f575fb1df91d609d6cb400023c589e4787a6d
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., Springer 2021), section 7.7, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-012.md
---

A severity GAM for the logarithm of claim cost has intercept 6.80 and three fitted functions. Their values for some levels are:

| Driver age | $\hat f_1$ | | Vehicle value (\$000s) | $\hat f_2$ | | Territory | $\hat f_3$ |
| :--- | ---: | --- | :--- | ---: | --- | :--- | ---: |
| 20 | 0.45 | | 15 | -0.20 | | Rural | 0.00 |
| 50 | -0.15 | | 40 | 0.35 | | Urban | 0.30 |

## Part a (1 point)

Calculate the fitted logarithm of claim cost for a driver aged 20 with a \$15,000 vehicle in the Urban territory. Give your answer to two decimal places.

### Answer
7.35

### Explanation

Add the intercept and the value of each function:

$$
6.80 + 0.45 - 0.20 + 0.30 = \mathbf{7.35}
$$

- An answer of 6.80 leaves out the three functions, and 0.55 leaves out the intercept.

## Part b (1 point)

How does the fitted difference between a driver aged 20 and a driver aged 50, on the log scale, change when both move from a rural territory with a \$15,000 vehicle to an urban territory with a \$40,000 vehicle?

- A) It rises by 0.30
- B) It rises by 0.55
- C) It rises by 0.85
- D) It doesn't change

### Answer
D

### Explanation

The difference is ${}0.45 - (-0.15) = 0.60$ for every vehicle value and territory. The other terms are the same for both drivers and cancel. The answer is **D**.

- **A** adds the urban effect, **B** adds the vehicle value effect (${}0.35 - (-0.20)$) and **C** adds both. Those effects raise the prediction for each driver by the same amount.

## Part c (1 point)

Which finding would the analyst need to add an interaction term to describe?

- A) Severity rises with vehicle value up to \$30,000 and then levels off
- B) Drivers aged 20 cost far more than drivers aged 50 in urban territories, and about the same in rural ones
- C) Severity is higher at both ends of the driver age range than in the middle
- D) Urban claims cost more than rural claims at every driver age, by about the same percentage

### Answer
B

### Explanation

A GAM adds the effect of each predictor, so the age effect is the same in every territory unless an interaction is included. A gap between ages that depends on territory needs one. The answer is **B**.

- **A** and **C** are non-linear effects of a single predictor, which $f_1$ and $f_2$ can follow.
- **D** is an additive effect on the log scale, which $f_3$ already describes.
