---
id: "pcpa-an-013"
exam: "Exam PCPA"
topic: "Residual Plot"
learning_objective: "Model Diagnostics and Selection"
difficulty: hard
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Residual+Plot
  - Concepts/Pearson+Residual
  - Concepts/Variance+Function
  - Concepts/Gamma
  - Concepts/Generalized+Linear+Model
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6e03ec86add899ad8a3d3dfcaba2085f7c8ab3530b89e6f93458ef7ba5fa0ff2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pcpa/pcpa-an-013.md
---

An actuary fits a GLM for claim severity with a log link and the variance function $V(\mu) = \mu$. The plot of Pearson residuals against fitted severity has too many points to read, so the actuary groups the 5,000 claims into five equal bands by fitted severity:

| Average fitted severity | Average Pearson residual | Standard deviation of Pearson residuals |
| ---: | ---: | ---: |
| 1,372 | 0.2 | 31.0 |
| 2,465 | 0.0 | 37.2 |
| 4,535 | 0.7 | 54.4 |
| 8,307 | -0.5 | 74.5 |
| 15,245 | -0.3 | 94.6 |

Which change to the model does this pattern call for?

- A) Add a squared term, since the residuals show a curve the model has missed
- B) Remove the largest claims, since outliers are widening the top band
- C) Use a constant variance function, since the spread should not depend on the mean
- D) Use $V(\mu) = \mu^2$, since the variance grows faster with the mean than assumed
- E) Make no change, since the residuals average close to zero in every band

## Explanation
The Pearson residual divides the raw residual by the square root of the variance function:

$$
r_i^P = \frac{y_i - \hat{\mu}_i}{\sqrt{V(\hat{\mu}_i)}}
$$

If $V(\mu) = \mu$ were right, the spread would be about the same in every band. It triples, from 31.0 to 94.6, while the fitted severity grows 11 times, and $\sqrt{11} \approx 3.3$. The Pearson residuals' variance is therefore growing roughly in proportion to $\mu$. Multiplying by $V(\mu) = \mu$ shows that the variance of severity itself grows roughly in proportion to $\mu^2$, which is the gamma's variance function. The answer is **D**.

Dividing each standard deviation by the square root of its band's fitted severity gives 0.84, 0.75, 0.81, 0.82 and 0.77. There is no trend left, which supports the change.

**Why not the others**

- **A** would show in the averages. A missed curve makes them positive in some bands and negative in others, and here they are tiny beside the spreads.
- **B** explains one wide band, not a spread that grows steadily through all five. Deleting real large claims would also understate severity.
- **C** goes the wrong way. A constant variance assumes even less growth than $V(\mu) = \mu$, so the fan would get wider.
- **E** checks only the mean. A residual plot is read for its centre and its spread, and the spread fails here.
