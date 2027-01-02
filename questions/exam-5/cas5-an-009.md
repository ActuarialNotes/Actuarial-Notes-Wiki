---
id: "cas5-an-009"
exam: "Exam 5"
topic: "Loss Ratio Method"
learning_objective: "Ratemaking"
difficulty: medium
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Loss+Ratio+Method
  - Concepts/Permissible+Loss+Ratio
  - Concepts/Fixed+Expenses
  - Concepts/Variable+Expenses
answer: "75|-2.7"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:adfcdea49cacb6f1056cd846e09c53c11b1bec6e2b1037887ba7c0a4e0683e02
  sources:
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.7, variable permissible loss ratio, p.139 (PDF p.151), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.8, loss ratio method, p.143 (PDF p.155), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-5/cas5-an-009.md
---
A ratemaking analysis projects a loss and LAE ratio of 68% at current rates. The fixed expense ratio is 5%, variable expenses are 20% of premium and the target profit provision is 5%.

The variable permissible loss ratio is {{1}}%, and the loss ratio method indicates an overall rate change of {{2}}%, to one decimal place.

## Explanation

Fixed expenses go in the numerator with the losses; variable expenses and profit reduce the denominator.

$$
\begin{align*}
1 - V - Q_T &= 1 - 0.20 - 0.05 = 0.75 = \mathbf{75\%} \\
\text{Indicated change} &= \frac{0.68 + 0.05}{0.75} - 1 = -0.0267 = \mathbf{-2.7\%}
\end{align*}
$$

The current rates are slightly too high.

**Common wrong entries**

- **70** for the permissible loss ratio also subtracts the fixed expense ratio. Used in the denominator with the fixed expenses still in the numerator, it counts them twice and gives $+4.3\%$.
- **-9.3** leaves the fixed expenses out of the numerator: $\tfrac{0.68}{0.75} - 1$.
