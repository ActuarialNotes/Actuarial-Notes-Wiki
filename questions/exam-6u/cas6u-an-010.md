---
id: "cas6u-an-010"
exam: "Exam 6U"
topic: "Emerging Regulatory Issues"
learning_objective: "United States Laws and Regulations"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Emerging+Regulatory+Issues
  - Concepts/Predictive+Analytics
  - Concepts/Rate+Regulation
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-an1
  content_hash: sha256:2c484827a0ad7067e50da530da0b4beee82ce7a039ce75a51da3213671d65eff
  sources:
    - "CAS Exam 6U Content Outline, Spring 2027, task A5, sha256:6995f76cfa66b096a1c183328f4411669ae2db43d2a8375a22ba28d46f8e00b0 — https://www.casact.org/sites/default/files/2026-03/Exam_6U_CO_2026_Fall.pdf"
    - "NAIC CASTF, Regulatory Review of Predictive Models (2020), Section VII, practices 1b, 1d and 4a, p.6, sha256:6ab0626a07f0adcdd9cb38d9ac31601bfeb3d2e289cb07e95695bafb481ca359 — https://content.naic.org/sites/default/files/inline-files/9-15%20CASTF%20-%20Predictive%20Model%20White%20Paper%209-09-2020_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6u/cas6u-an-010.md
---

An insurer files a homeowners rating plan built on a generalized linear model (GLM). One of its rating variables is the customer's occupation. The state's law prohibits rating on occupation. The filing shows that the variable is statistically significant and predicts expected losses well. Which response follows the NAIC's best practices for reviewing predictive models?

- A) Accept the variable, because it is related to expected losses
- B) Accept the variable if the insurer limits the premium change for each customer
- C) Object to the variable, because it doesn't comply with the state's law
- D) Object to the whole model, because a GLM is too complex for a rate filing

## Explanation

The answer is **C**. The review asks two separate questions about each variable: whether it is related to expected losses or expenses, and whether the state allows it. A variable needs to pass both.

**Why not the others**

- **A**: The relationship to losses answers only the first question.
- **B**: Limiting premium changes eases the disruption for customers. It doesn't make a prohibited variable legal.
- **D**: The best practices ask regulators to accept predictive models that comply with state law. The white paper was written mainly for GLMs in personal auto and home insurance.

Source: [Regulatory Review of Predictive Models](https://content.naic.org/sites/default/files/inline-files/9-15%20CASTF%20-%20Predictive%20Model%20White%20Paper%209-09-2020_1.pdf) (NAIC Casualty Actuarial and Statistical Task Force, 2020), Sections V and VII, best practices 1b, 1d and 4a.
