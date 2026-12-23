---
id: "inv101-qfiirm-2023f-q3"
exam: "Exam INV-101"
originally_exam: "Exam QFIIRM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Credit+Risk+Modeling
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a19b18fff593e6a8822593b19462cfa831d0510ef1a78b5b0cdce18ae4d2e71d
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 16, pp. 187-189, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 16, pp. 331-333, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfiirm-2023f-q3.md
---

ABC company has a portfolio consisting of two bonds with exposures, $C_1 = 10$ and $C_2 = 20$.

Their default probabilities are estimated to be $P_1 = 0.2$ and $P_2 = 0.1$.

You are asked to develop a credit-risk model for modeling the default loss of the portfolio:

$$L = c_1 \mathbb{I}_{\mathcal{D}_1} + c_2 \mathbb{I}_{\mathcal{D}_2}$$

where $\mathbb{I}_{\mathcal{D}_i}$ is the default indicator which is equal to one if the ith bond defaults before time $T$, $i = 1,2$.

Assume that $\mathbb{I}_{\mathcal{D}_1}$ and $\mathbb{I}_{\mathcal{D}_2}$ are independent

## Part a (1 point)

Calculate the 97.5% VaR of L.

### Explanation

The loss distribution of the portfolio can be computed via

| Case | Default | Loss | PMF | CDF |
|---|---|---|---|---|
| 1 | $\mathbb{I}_{\mathcal{D}_1} = 0, \mathbb{I}_{\mathcal{D}_2} = 0$ | 0 | 0.8\*0.9=0.72 | 0.72 |
| 2 | $\mathbb{I}_{\mathcal{D}_1} = 1, \mathbb{I}_{\mathcal{D}_2} = 0$ | 10 | 0.2\*0.9=0.18 | 0.9 |
| 3 | $\mathbb{I}_{\mathcal{D}_1} = 0, \mathbb{I}_{\mathcal{D}_2} = 1$ | 20 | 0.8\*0.1=0.08 | 0.98 |
| 4 | $\mathbb{I}_{\mathcal{D}_1} = 1, \mathbb{I}_{\mathcal{D}_2} = 1$ | 30 | 0.2\*0.1=0.02 | 1 |

Thereby, $VaR_{97.5\%}$ = 20 because the third case is the first time the CDF exceeds 0.95.

### Examiner Report

This question tests candidates' understanding of computing the loss distribution for an independent credit portfolio and the resulting VaR. Overall, candidates performed well in this question. Some candidates applied the normal approximation to compute the VaR, and no credits were given to such an approach.

## Part b (2 points)

After your manager reviewed your model, a concern was raised over the independence assumed between the default events. She recommends you use the threshold approach to model the default dependence. Specifically, for $i = 1,2$, let $y_i$ be the state variable underlying the ith bond, which admits the following form:

$$y_i = \sqrt{\rho}\,G + \sqrt{1-\rho}\,\epsilon_i$$

where $G$ and $\epsilon_i$ are independently distributed standard normal. The state variables are connected to default events via

$$\begin{cases} \mathbb{I}_{\mathcal{D}_i} = 1, & \text{if } y_i \le \Phi^{-1}(p_i) \\ \mathbb{I}_{\mathcal{D}_i} = 0, & \text{if } y_i > \Phi^{-1}(p_i) \end{cases}$$

The following table outlines the bivariate standard normal CDF $\Phi_2(x, y; \rho = 0.5)$ evaluated at various points $(x, y)$.

| x | y | $\Phi_2(x, y; \rho = 0.5)$ |
|---|---|---|
| -0.84162 | -1.28155 | 0.05150 |
| 0.84162 | -1.28155 | 0.09737 |
| -0.84162 | 1.28155 | 0.19737 |
| 0.84162 | 1.28155 | 0.75150 |

Recalculate the 97.5% VaR of L, using the threshold model approach.

### Explanation

Note that $d_1 = \Phi^{-1}(p_1) = -0.84162$ and $d_2 = \Phi^{-1}(p_2) = -1.28155$ are the default thresholds for the two assets. We have the following default probabilities:

- $P(\mathbb{I}_{\mathcal{D}_1} = \mathbb{I}_{\mathcal{D}_2} = 0) = P(y_1 > d_1, y_2 > d_2) = P(y_1 \le -d_1, y_2 \le -d_2) = 0.7515$
- $P(\mathbb{I}_{\mathcal{D}_1} = 1, \mathbb{I}_{\mathcal{D}_2} = 0) = P(y_1 \le d_1, y_2 > d_2) = P(y_1 \le d_1) - \Phi_2(d_1, d_2; \rho)$
- $P(\mathbb{I}_{\mathcal{D}_1} = 0, \mathbb{I}_{\mathcal{D}_2} = 1) = P(y_1 > d_1, y_2 \le d_2) = P(y_2 \le d_2) - \Phi_2(d_1, d_2; \rho)$
- $P(\mathbb{I}_{\mathcal{D}_1} = 1, \mathbb{I}_{\mathcal{D}_2} = 1) = P(y_1 \le d_1, y_2 \le d_2) = \Phi_2(d_1, d_2; \rho)$

Hence, the loss distribution of the portfolio can be computed via

| Case | Default | Loss | PMF | CDF |
|---|---|---|---|---|
| 1 | $\mathbb{I}_{\mathcal{D}_1} = 0, \mathbb{I}_{\mathcal{D}_2} = 0$ | 0 | 0.7515 | 0.7515 |
| 2 | $\mathbb{I}_{\mathcal{D}_1} = 1, \mathbb{I}_{\mathcal{D}_2} = 0$ | 10 | 0.2-0.0515=0.1485 | 0.9 |
| 3 | $\mathbb{I}_{\mathcal{D}_1} = 0, \mathbb{I}_{\mathcal{D}_2} = 1$ | 20 | 0.1-0.0515=0.0485 | 0.9485 |
| 4 | $\mathbb{I}_{\mathcal{D}_1} = 1, \mathbb{I}_{\mathcal{D}_2} = 1$ | 30 | 0.0515 | 1 |

Finally, $VaR_{97.5\%}$ = 30 because the fourth case is the first time the CDF exceeds 0.95.

### Examiner Report

This question mainly tests candidates' understanding of computing the loss distribution for a dependent credit portfolio constructed based on the threshold approach. Overall, candidates did not perform well in this question. Many candidates did not know how to compute the joint default probability under the threshold model.

## Part c (1 point)

Describe the difference between the VaR values based on the independence model and the threshold model.

### Explanation

The VaR of the threshold model is greater than that of the independence model. This is because the threshold model assumes a positive dependence between the defaults of two bonds, thus the probability of both defaulting becomes higher in comparison with that of the independence model. This indicates that ignoring the positive dependence of default events may cause an under-estimation of the credit risk inherent in a portfolio.

### Examiner Report

This question mainly tests candidates' understanding of the difference between independent model and threshold model, as well as how the induced dependence impacts the joint default probability. Overall, candidates performed well in this question. Most candidates could identify that the VaR under the threshold model is larger than that under the independence model, although the some candidates provided inappropriate reasoning.
