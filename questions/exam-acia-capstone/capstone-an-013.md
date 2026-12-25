---
id: "capstone-an-013"
exam: "Exam ACIA-CAPSTONE"
topic: "Partial Least Squares"
learning_objective: "A5. Predictive analytics"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Partial+Least+Squares
  - Concepts/Principal+Components+Regression
  - Concepts/Fitted+Values
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:d505bb586d736d6cad1e011b391f42c81008b323901c258614cd3628427d7d6b
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., Springer 2021), section 6.3, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-013.md
---

Four accounts have two standardized predictors, $x_1$ and $x_2$, and a loss cost $y$:

| Account | $x_1$ | $x_2$ | $y$ |
| :--- | ---: | ---: | ---: |
| 1 | -1 | -1 | 4 |
| 2 | -1 | 1 | 7 |
| 3 | 1 | -1 | 6 |
| 4 | 1 | 1 | 11 |

An analyst fits a partial least squares regression with one direction, $Z_1 = \phi_{11}x_1 + \phi_{21}x_2$. Each weight is the slope of the simple regression of $y$ on that predictor.

## Part a (1 point)

Calculate $\phi_{21}$. Give your answer to one decimal place.

### Answer
2.0

### Explanation

The mean of $y$ is 7, so the deviations are $-3$, ${}0$, $-1$ and ${}4$. The predictor $x_2$ has mean 0 and $\sum x_{i2}^2 = 4$:

$$
\begin{align*}
\phi_{21} &= \frac{(-1)(-3) + (1)(0) + (-1)(-1) + (1)(4)}{4} \\
&= \mathbf{2.0}
\end{align*}
$$

- An answer of 1.5 is $\phi_{11}$, the slope on the other predictor.

## Part b (2 points)

With $\phi_{11} = 1.5$ and $\phi_{21} = 2.0$, calculate the fitted loss cost of account 3. Give your answer to one decimal place.

### Answer
6.5

### Explanation

The values of $Z_1 = 1.5x_1 + 2.0x_2$ are $-3.5$, ${}0.5$, $-0.5$ and ${}3.5$. Regress $y$ on them:

$$
\begin{align*}
\hat\theta_1 &= \frac{(-3.5)(-3) + (0.5)(0) + (-0.5)(-1) + (3.5)(4)}{3.5^2 + 0.5^2 + 0.5^2 + 3.5^2} \\
&= \frac{25}{25} \\
&= 1.0 \\
\hat y_3 &= 7 + 1.0(-0.5) \\
&= \mathbf{6.5}
\end{align*}
$$

- An answer of $-0.5$ is the value of $Z_1$ for account 3, before the regression of $y$ on it.

## Part c (1 point)

A colleague suggests principal components regression with one component. What would change?

- A) The component would be chosen without using $y$, so it might be a direction that says little about loss cost.
- B) The component would use only one of the two predictors, so the other would drop out of the model.
- C) The component would be chosen to have the largest correlation with $y$, so the fit would improve.
- D) The regression on the component would no longer be fitted by least squares.

### Answer
A

### Explanation

The first principal component is the direction in which the predictors vary the most. The response plays no part in choosing it. The answer is **A**.

- **B** describes variable selection. A component is generally a combination of all the predictors.
- **C** uses the response to choose the direction, which principal components regression never does.
- **D** is wrong because both methods end with a least squares regression on the directions.
