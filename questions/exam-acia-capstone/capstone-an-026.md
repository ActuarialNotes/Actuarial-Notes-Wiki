---
id: "capstone-an-026"
exam: "Exam ACIA-CAPSTONE"
topic: "Local Regression"
learning_objective: "A5. Predictive analytics"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Local+Regression
  - Concepts/Bias-Variance+Tradeoff
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c1b
  content_hash: sha256:6791b60acbc63cadfba8d9638faaf9044147d2633756928b20942a2c88fcc82c
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., Springer 2021), section 7.6 and algorithm 7.1, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-026.md
---

An analyst fits a local linear regression of claim frequency (%) on vehicle value (thousands of dollars), using 125 rating cells and a span of 0.04. For a target value of 20, the nearest cells and their weights are:

| Vehicle value | 17 | 21 | 22 | 23 | 25 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Claim frequency | 2.9 | 4.2 | 4.4 | 5.1 | 6.8 |
| Weight | 0.5 | 0.9 | 0.8 | 0.5 | 0 |

## Part a (1 point)

Calculate the number of cells in each neighbourhood. Give a whole number.

### Answer
5

### Explanation

The span is the fraction of the observations used in each local fit, so the neighbourhood holds ${}0.04 \times 125 = \mathbf{5}$ cells. The furthest of them has a weight of 0.

## Part b (3 points)

Calculate the fitted claim frequency at a vehicle value of 20. Give your answer to two decimal places.

### Answer
3.87

### Explanation

Fit a weighted least squares line. The weights add up to 2.7, so the weighted means are $\bar{x}_w = 56.5/2.7 = 20.9259$ and $\bar{y}_w = 11.3/2.7 = 4.1852$.

The weighted slope is

$$
\hat\beta_1 = \frac{\sum w_i(x_i - \bar{x}_w)(y_i - \bar{y}_w)}{\sum w_i(x_i - \bar{x}_w)^2} = \frac{3.6570}{10.7852} = 0.3391
$$

The fitted value is read off the line at 20:

$$
4.1852 + 0.3391(20 - 20.9259) = \mathbf{3.87}
$$

- An answer of 4.19 is the weighted average of the frequencies. It leaves out the slope of the line.
- An answer of 3.95 is the ordinary least squares line through the five cells, with no weights.

## Part c (1 point)

The analyst raises the span from 0.04 to 0.40. What happens to the fitted curve?

- A) It becomes less smooth, with more variance
- B) It becomes smoother, with less variance and possibly more bias
- C) It becomes a single straight line for all vehicle values
- D) It has fewer knots, with more bias

### Answer
B

### Explanation

Each fit now uses 50 cells instead of 5. Averaging over more cells makes the curve steadier, but it can miss a local change in the pattern. The answer is **B**.

- **A** describes a smaller span.
- **C** is wrong because every target value still has its own weights and its own line.
- **D** describes a regression spline. A local regression has no knots.
