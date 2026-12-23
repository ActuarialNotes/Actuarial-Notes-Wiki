---
id: "inv101-qfipm-2021s-q8"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Credit+Risk+Modeling
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a70b8a90f124912505f3f9d19f9f6385a097674ad9a51d1299a088701ce5f9bc
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 4, pp. 168-170, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 4, pp. 298-300, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2021s-q8.md
---

You are asked to model losses due to defaults on a bond portfolio consisting of 1000 obligors with a total par value of 2 billion. You decide to model the losses using a one-factor Gaussian threshold model with the following latent variable for each obligor $n$:

$$y_n = \sqrt{10\%}\,G + \sqrt{90\%}\,\epsilon_n$$

where $G$ and $\epsilon_n$ are independent and identically distributed standard normal variates for all $n \in \{1, \ldots, 1000\}$.

Your manager asks you to use the homogenous portfolio approximation for your model, as described in "Credit Risk Modelling" by Bolder.

## Part a

Describe any simplifying assumptions or insights required in order for this approximation to be valid.

### Explanation

- The probability of default is the same for each obligor or the portfolio is homogenous.
- Each obligor in the portfolio has the same exposure, recovery, and loss given default. The portfolio is infinitely grained.
- p(G) is strictly a decreasing function of G, decreases in G will lead to increased probability of default.
- The target variable, number of defaults in the portfolio, is redefined from Dn to Dn\*=Dn/N , which is the proportion of defaults in the portfolio.

### Examiner Report

Candidates performed below average on this part. Candidates that identified and briefly described each of the points mentioned below received full credit. Most candidates received some credit for describing only the first and second bullets.

## Part b

You decide to use your analytic approximation with an assumption that the probability of default for any obligor in the portfolio is 1%.

Calculate the probability that the number of defaults for the portfolio is less than or equal to 15, using your analytic approximation.

### Explanation

$$P(D_n^* \le x) = \Phi\left(\frac{\sqrt{1-\rho} \cdot \Phi^{-1}(x) - \Phi^{-1}(p)}{\sqrt{\rho}}\right)$$

x = 15/1000 = 1.5%

$\rho$ = 10% based on the latent variable

p = 1%

$P(D_n^* \le x) = 80\%$

### Examiner Report

Candidates performed poorly on this part. Most candidates did not receive credit for using an incorrect formula, Many candidates that used the correct formula received full credit.

## Part c

You decide to revise your model and modify the latent variable for each obligor in the Gaussian threshold model to the following:

$$y_n = \sqrt{V}\left(\sqrt{10\%}\,G + \sqrt{90\%}\,\epsilon_n\right)$$

where $G$ and $\epsilon_n$ are independent and identically distributed standard normal variates for all $n \in \{1, \ldots, 1000\}$ and $V$ is a gamma distributed random variable.

Describe drawbacks of this revised model.

### Explanation

- The gamma distribution lacks a power tail
- The model lacks positive tail dependence.
- The models are not analytically tractable.
- Require specialized functions and large number of computations, slowing determination of risk measures
- The models are not popular and do not appear often in the academic literature

### Examiner Report

Candidates performed below average on this part. Most candidates received partial credit for identifying one or two drawbacks. Those candidates that identified at least four of the points mentioned below received full credit.

## Part d

You are given the following facts:

I. the kurtosis of $y_n$ is

$$K(y_n) = \mathbb{E}\left(\left(\frac{y_n - \mathbb{E}(y_n)}{\sqrt{\text{var}(y_n)}}\right)^4\right) = 3\,\frac{\mathbb{E}(V^2)}{\mathbb{E}(V)^2} = 4, \text{ and}$$

II. the covariance between $y_n$ and any $y_m$ is 8%

Calculate $E[V^2]$.

### Explanation

$$cov(y_n, y_m) = \rho \cdot E[V]$$

$$E[V^2] / E[V]^2 = 4/3$$

$$E[V^2] = E[V]^2 \times 4/3 = (cov(y_n, y_m)/\rho)^2 \times 4/3 = (8\%/\rho)^2 \times 4/3 = 0.8^2 \times 4/3 = .8533$$

### Examiner Report

Candidates performed poorly on this part. Some candidates did not utilize the information provided on the kurtosis and received no credit. Those Candidates that recognized the correct formula and were successfully able to solve for the answer received full credits.
