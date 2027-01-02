---
id: "cas5-an-014"
exam: "Exam 5"
topic: "Deviance"
learning_objective: "Ratemaking"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Deviance
  - Concepts/Generalized+Linear+Model
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:8f17011a34aa38bba85a961d5fb6ab52dce6829fc2b923f745e60551d04afcd5
  sources:
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.10, measures of deviance, p.180 (PDF p.192), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf"
    - "Rodríguez, Lecture Notes on Generalized Linear Models, Ch.4 'Poisson Models for Count Data', §4.2.2-4.2.3, PDF pp.7-8, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating (CAS Monograph 5, 2nd ed.), §6.2.1, pp.64-65 (PDF pp.74-75), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-5/cas5-an-014.md
---

An actuary adds vehicle age to a Poisson GLM of claim frequency. The two models are nested and fitted to the same data:

| Model | Scaled deviance | Residual degrees of freedom |
|---|---|---|
| Without vehicle age | 1,240.6 | 960 |
| With vehicle age | 1,233.2 | 956 |

The 5% critical values of the chi-square distribution are 9.488 with 4 degrees of freedom and 3.841 with 1 degree of freedom.

What does a chi-square test on the deviance show at the 5% level?

- A) Vehicle age is not significant, because 7.4 is less than 9.488
- B) Vehicle age is significant, because 7.4 is greater than 3.841
- C) Vehicle age is significant, because adding it lowered the deviance
- D) Vehicle age is significant, because 1,233.2 is greater than 9.488
- E) Nothing, because models with different numbers of parameters can't be compared

## Explanation

For nested models, the test statistic is the drop in scaled deviance, and its degrees of freedom are the number of parameters added:

$$
\begin{align*}
\text{Statistic} &= 1{,}240.6 - 1{,}233.2 \\
&= \mathbf{7.4} \\
\text{Degrees of freedom} &= 960 - 956 \\
&= 4
\end{align*}
$$

The statistic, 7.4, is less than the critical value with 4 degrees of freedom, 9.488. The improvement in fit is not large enough to justify four more parameters at the 5% level. The answer is **A**.

**Why not the others**

- **B** counts vehicle age as one parameter because it is one variable. It used four degrees of freedom.
- **C** overlooks that adding a parameter never raises the deviance, so a drop on its own proves nothing.
- **D** tests the larger model's own deviance instead of the change between the models.
- **E** is the wrong way round. The deviance test is meant for nested models, which differ in their number of parameters.
