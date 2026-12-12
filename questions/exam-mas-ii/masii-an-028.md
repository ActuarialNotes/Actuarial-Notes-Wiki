---
id: "masii-an-028"
exam: "Exam MAS-II"
topic: "Intraclass Correlation"
learning_objective: "Linear Mixed Models"
difficulty: easy
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/Intraclass+Correlation
  - Concepts/Random+Effects
  - Concepts/Variance+Components
answer: "A, D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:57bf7223f147dcec98394bed6b9e424828221807f5a7dcafa1d3a9a9f5e05320
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-ii/masii-an-028.md
---
Claim severities are modelled by a random intercept model with one random effect per claims office, with random-intercept variance $\sigma_u^2$ and residual variance $\sigma^2$. Which of the following statements about the intraclass correlation (ICC) are true?

Select every option that applies.

- A) It is the correlation between two claims from the same office
- B) Two claims from different offices have correlation equal to the ICC
- C) It can be negative when offices differ little
- D) It is 0 when $\sigma_u^2 = 0$
- E) Raising $\sigma^2$ with $\sigma_u^2$ unchanged raises the ICC

## Explanation

Two claims of one office share its random intercept, so their covariance is $\sigma_u^2$ and

$$
\text{ICC} = \frac{\sigma_u^2}{\sigma_u^2 + \sigma^2}
$$

The answer is **A and D**.

- **A** holds: this is the definition, and it equals the share of the total variance that lies between offices.
- **B** does not: claims from different offices share no random effect, so in this model they are uncorrelated.
- **C** does not: both variance components are non-negative, so the ICC lies between 0 and 1.
- **D** holds: with no variance between offices, claims of one office are no more alike than any two claims.
- **E** does not: a larger residual variance enlarges the denominator only, so the ICC falls.
