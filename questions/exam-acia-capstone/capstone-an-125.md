---
id: "capstone-an-125"
exam: "Exam ACIA-CAPSTONE"
topic: "Cox Proportional Hazards Model"
learning_objective: "A4. Actuarial mathematics"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Cox+Proportional+Hazards+Model
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:5e40b370cc10af49f25b2de9158d9572c812b947287055027a0cf75eedf980cc
  sources:
    - "Rodríguez, Non-Parametric Estimation in Survival Models, Cox's partial likelihood, sha256:17a232a02179f7ca5f6720d3c9f6163be0faa3cbf82840caf7ca014f5737aa85 — https://grodri.github.io/survival/NonParametricSurvival.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-125.md
---

A study follows four insured lives. The covariate $x$ is 1 for smokers and 0 for non-smokers.

| Life | $x$ | Time in years | Outcome |
| --- | ---: | ---: | --- |
| P | 0 | 2 | Died |
| Q | 1 | 4 | Died |
| R | 0 | 5 | Censored |
| S | 1 | 7 | Censored |

A Cox proportional hazards model with hazard rate ${}h_0(t)e^{\beta x}$ is fitted.

## Part a (4 points)

Write the partial likelihood as a function of $\beta$, and state which lives are in each risk set.

### Explanation

**Sample answer**

- At time 2, all four lives are at risk and P dies. The factor is ${}\frac{1}{2 + 2e^{\beta}}$.
- At time 4, Q, R and S are at risk and Q dies. The factor is ${}\frac{e^{\beta}}{1 + 2e^{\beta}}$.
- R and S have no factor of their own, but they are in the risk sets.

$$
L(\beta) = \frac{1}{2 + 2e^{\beta}} \times \frac{e^{\beta}}{1 + 2e^{\beta}}
$$

## Part b (3 points)

Calculate the value of $\beta$ that maximizes the partial likelihood, to three decimal places. Use a minus sign for a negative value.

### Answer

-0.347

### Explanation

With ${}u = e^{\beta}$, the likelihood is proportional to ${}\frac{u}{(1+u)(1+2u)}$. The derivative of its log is

$$
\frac{1}{u} - \frac{1}{1+u} - \frac{2}{1+2u} = 0
$$

which simplifies to ${}2u^2 = 1$. So ${}u = 0.7071$ and ${}\hat\beta = \ln 0.7071 = -0.347$.

## Part c (3 points)

The estimate says that smokers have a lower hazard rate than non-smokers. Explain what an actuary should conclude, and why the model doesn't need a mortality table or an assumed distribution.

### Explanation

**Sample answer**

- Nothing useful about smoking can be concluded from two deaths. The standard error of the estimate would be much larger than the estimate itself.
- The actuary should collect more data or give the study almost no weight against the large published studies that show higher smoker mortality.
- The model needs no distribution because the baseline hazard cancels from each factor of the partial likelihood. Only the order of the deaths and who was at risk matter.
- A probability of survival does need the baseline hazard, which is estimated in a second step.

Source: Rodríguez, [*Non-Parametric Estimation in Survival Models*](https://grodri.github.io/survival/NonParametricSurvival.pdf), section on Cox's partial likelihood. The data are the solution's own.
