---
id: "masii-an-029"
exam: "Exam MAS-II"
topic: "Best Linear Unbiased Predictor"
learning_objective: "Linear Mixed Models"
difficulty: medium
type: multiple-select
bloom: analyze
wiki_link:
  - Concepts/Best+Linear+Unbiased+Predictor
  - Concepts/Random+Effects
  - Concepts/Bühlmann+Credibility
answer: "A, C, E"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f1c659f53f01bc3baf771dde97a94290e4ea2a66290ece30eb003c2b1c32fb91
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-ii/masii-an-029.md
---
In a random intercept model of pure premium by class, the BLUP of class $i$'s random intercept is

$$
\hat{u}_i = \frac{n_i\sigma_u^2}{n_i\sigma_u^2 + \sigma^2}\left(\bar{Y}_i - \hat{\beta}_0\right)
$$

with $n_i$ the number of observations of class $i$. Each change below is made on its own. Which of them move class $i$'s fitted value **closer to its own mean** $\bar{Y}_i$?

Select every option that applies.

- A) More observations of class $i$
- B) A larger residual variance $\sigma^2$
- C) A larger random-intercept variance $\sigma_u^2$
- D) Fewer observations of class $i$
- E) A smaller residual variance $\sigma^2$

## Explanation

The fitted value is $\hat{\beta}_0 + \hat{u}_i$, which is $\bar{Y}_i$ shrunk toward $\hat{\beta}_0$ by the weight $\dfrac{n_i}{n_i + \sigma^2/\sigma_u^2}$, Bühlmann's credibility factor. Anything that raises the weight leaves the class nearer its own mean. The answer is **A, C and E**.

- **A** applies: more data on the class raises $n_i$ and the weight.
- **B** does not: noisier observations lower the weight, so the class is shrunk harder toward the overall mean.
- **C** applies: when classes truly differ more, $\sigma^2/\sigma_u^2$ falls and the weight rises.
- **D** does not: fewer observations lower the weight.
- **E** applies: steadier observations lower $\sigma^2/\sigma_u^2$.
