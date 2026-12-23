---
id: "inv101-qfipm-2020f-q14"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Credit+Risk+Modeling
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:3489d226fdf731b4cc1f6f5985d01fe4b3410784d1d27645e796e2cd4fa4a80f
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 2, pp. 166-167, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 2, pp. 290-293, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2020f-q14.md
---

You are modelling defaults for a bond portfolio consisting of 100 obligors. You decide to use a Gaussian threshold model, where:

- $Y_i$ are latent variables defined by $Y_i = \sqrt{\rho}\,G + \sqrt{1-\rho}\,\epsilon_i$,
- $G$ and $\epsilon_i$ are independent, identically distributed standard normal random variables,
- $\epsilon_i$ are independent, for all $i$, and
- $0 \le \rho \le 1$.

## Part a

Derive the covariance matrix of $[Y_1, Y_2]$ by determining $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$, and identify their joint distribution.

### Explanation

$$E(Y_i) = E(\sqrt{\rho}\,G + \sqrt{1-\rho}\,\epsilon_i) = \sqrt{\rho}\,E(G) + \sqrt{1-\rho}\,E(\epsilon_i) = \sqrt{\rho}(0) + \sqrt{1-\rho}(0) = 0$$

$$Var(Y_i) = Var(\sqrt{\rho}\,G + \sqrt{1-\rho}\,\epsilon_i) = \rho Var(G) + (1-\rho)Var(\epsilon_i) = \rho(1) + (1-\rho)(1) = 1$$

$$Corr(Y_1,Y_2) = Cov(Y_1,Y_2) = E\big((Y_1-E(Y_1))(Y_2-E(Y_2))\big) = E(Y_1Y_2)$$

$$= E\big((\sqrt{\rho}\,G + \sqrt{1-\rho}\,\epsilon_1)(\sqrt{\rho}\,G + \sqrt{1-\rho}\,\epsilon_2)\big) = E(\rho G^2) = \rho Var(G) = \rho$$

Therefore, the covariance matrix of $[Y_1, Y_2]$ is

$$\begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} 1 & \rho \\ \rho & 1 \end{bmatrix}$$

and their joint distribution is multivariate standard normal distribution $\mathcal{N}(0, 1, \rho)$.

### Examiner Report

Candidates who answered this part of the question performed as expected. Candidates who performed poorly stated the answer for the covariance matrix without providing a derivation. Candidates who did well provided a derivation.

## Part b

You are given a default threshold $K_i$ for each latent variable $Y_i$, where default occurs when Y is below the threshold K. You define:

- $p_i$ as the unconditional probability of default for obligor $i$
- $p_i(G)$ as the probability of default for obligor $i$, conditional on $G$

Determine an expression for the values of G which will satisfy the condition $p_i < p_i(G)$, for a given value of ρ.

### Explanation

$$p_i = \Pr(Y_i < K_i) = \Phi(K_i)$$

$$p_i(G) = \Pr(Y_i < K_i \mid G) = \Pr(\sqrt{\rho}\,G + \sqrt{1-\rho}\,\epsilon_i < K_i \mid G)$$

$$= \Pr\left(\epsilon_i < \frac{K_i - \sqrt{\rho}\,G}{\sqrt{1-\rho}} \,\Big|\, G\right) = \Phi\left(\frac{K_i - \sqrt{\rho}\,G}{\sqrt{1-\rho}}\right)$$

If $p_i < p_i(G)$, then $K_i < \dfrac{K_i - \sqrt{\rho}\,G}{\sqrt{1-\rho}}$

Solving for $G$, when $G < \dfrac{K_i - K_i\sqrt{1-\rho}}{\sqrt{\rho}}$, then $p_i < p_i(G)$

### Examiner Report

Candidates who answered this part of the question performed as expected. Candidates who performed poorly started from the wrong equation. Candidates who did well recognized how to solve for G.

## Part c

Explain why the default correlation between obligors is different than the correlation between latent variables.

### Explanation

The correlation parameter $\rho$ is the correlation between the latent variables,

They are different because:

- The latent variables can be highly correlated, but depending on other parameters such as the thresholds $K_i$, the obligors could have very different probabilities of default and low default correlation.
- The default correlation depends on more than the latent variables, such as the joint probability of default.
- The correlation parameter is the correlation between two normal random variables, whereas the default correlation is the correlation between two Bernoulli random variables that are transformations of the normal (latent) variables.

### Examiner Report

Candidates who answered this part of the question performed below average. Candidates who performed poorly did not explain the difference between the two correlations. Candidates who did well explained how the correlations are different.

## Part d

You decide to change the latent variables to $X_i = \sqrt{\dfrac{v}{W}}\left(\sqrt{\rho}\,G + \sqrt{1-\rho}\,\epsilon_i\right)$, where $W$ is a $\chi^2(v)$ independent random variable and $v > 2$ represents the degrees of freedom.

Describe advantages that a threshold model using $X_{i}$ as latent variables has over the Gaussian threshold model using $Y_{i}$ .

### Explanation

The $Y_i$ latent variables are normally distributed do not exhibit tail dependence which means that $Y_i$ are asymptotically independent.

This is a problem because credit risk is primarily concerned with the tail of the distribution.

The $X_i$ latent variables are t-distributed random variables.

The tail-dependence coefficient is non-zero for the t-distribution for all values of $\rho \in (-1,1)$ and $v > 0$. This means that there is tail dependence for this distribution.

### Examiner Report

Candidates who answered this part of the question performed above average. Candidates who performed below average did not recognize the relationship between the t distribution and tail dependence. Candidates who did well fully explained the advantages of the X variable over the Y variable.

## Part e

You are given that the covariance between any two $X_{i}$ is 20% and the expectation of 1/W is 0.0556.

Calculate the correlation between any two $X_{i}$ .

### Explanation

$$cov(X_i, X_j) = \rho \cdot \left(\frac{v}{v-2}\right)$$

$$E[1/W] = \frac{1}{v-2}$$

$$corr(X_i, X_j) = \rho$$

Solve for $\rho$:

$$v = 2 + \frac{1}{.0556} = 20$$

$$\rho = \frac{20-2}{20} \cdot 20\% = 18\%$$

### Examiner Report

Candidates who answered this part of the question performed above average. Candidates who performed poorly did not choose the two correct equations to perform the calculation. Candidates who did well did.
