---
id: "inv101-qfipm-2021f-q11"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Credit+Risk+Modeling
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d9dcfcf639c2f27085c64276133e2f8c229566dd02a70cdb65ab4d389312e1f6
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 6, pp. 172-174, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 6, pp. 305-307, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2021f-q11.md
---

You have been asked to build a credit risk model for a portfolio of n obligors. You decide to use the one-factor CreditRisk+ model as described in Bolder, with the parameterization introduced by Wilde where:

$$p_n(S) \equiv P(I_{Dn} = 1 \mid S) = p_n(\omega_0 + \omega_1 S)$$

You are given that S follows a gamma distribution $S \sim \Gamma(a,b)$, with shape parameter $a$ and rate parameter $b$.

## Part a (1 point)

(i) State the relationship between $\omega_0$ and $\omega_1$.

(ii) Explain $\omega_0$, $\omega_1$ and $S$ using the general ideas of the CAPM framework.

### Explanation

(i) $\omega_0 + \omega_1 = 1$

(ii) $\omega_0$ is the idiosyncratic risk factor loading, $\omega_1$ is the systematic risk factor loading, and we can think of S as common economic factor, a large outcome scales up the default probability for all obligors.

### Examiner Report

(i) The candidates performed brilliantly on this section. Candidates that identified the sum of $\omega_0$ and $\omega_1$ equals to 1 received full credit.

(ii) Candidates performed above average on this question. Candidates didn't mention all three factors received partial credit.

## Part b (1 point)

Describe how the CreditRisk+ model in part (a) addresses one major shortcoming of binomial- and Poisson-mixture models.

### Explanation

- One major shortcoming of all of binomial- and Poisson- mixture models is, all obligors are forced to share a common default probability and thus information on individual creditworthiness is lost.
- With the CreditRisk+ mentioned in (a), instead of a common, portfolio wide unconditional default probability of p, this approach allows each obligor to, in principle, have its own characterization of its creditworthiness.

### Examiner Report

The candidates performed as expected on this section. They either received close to full credit or none. Candidates who identified the shortcoming and explained how the CreditRisk+ model handles it received full credit. The candidates must mention the individual creditworthiness to get full marks.

## Part c

You notice that your portfolio can be logically classified into 3 main groups, each having a different probability of default: A, B, and C. You further assume that S follows a gamma distribution Γ (a=0.01, b=0.01). You are given the following additional information:

| Group | A | B | C |
|---|---|---|---|
| Expected Probability of Default | 5% | 10% | 15% |

The correlation of defaults between groups A and B is 50%

Calculate each of the following:

(i) The percentage of default probability that can be explained by this classification

(ii) The variance of conditional default probability for C

(iii) The variance of S

### Explanation

(i) The percentage of default probability that can be explained by this classification

$$\rho_{A,B} = \frac{\omega_1^2}{a} \times \frac{p_A p_B}{\sqrt{p_A(1-p_A)}\sqrt{p_B(1-p_B)}}$$

$$50\% = \frac{\omega_1^2}{0.01} \times \frac{0.05 \times 0.1}{\sqrt{0.05(1-0.05)}\sqrt{0.1(1-0.1)}}$$

$\omega_1 = 0.2557$, so $\omega_0 = 1 - 0.2557 = 0.7443$

(ii) The variance of conditional default probability for C

$$var(p_C(S)) = \frac{p_C^2\,\omega_1^2}{a} = \frac{0.15^2 \times 0.2557^2}{0.01} = 0.1471$$

(iii) The variance of S

$$var(S) = E(S^2 - E(S)^2) = 1 + 1/a - 1 = 1/0.01 = 10$$

> [!note] Editor's note
> In (iii), the variance is $1/a = 1/0.01 = 100$, not 10.

### Examiner Report

Overall, the candidates performed as expected on this section. Many candidates left the first part blank. Among the candidates that answered the part, some candidates applied the correct formulas but did the calculation wrong. A few candidates correctly calculated the ω1, but did not realize ω0 is the final answer. The candidates performed as expected on the second part. Many candidates answered third part correctly.

## Part d

After some analysis, you decide to use a multi-factor version of the CreditRisk+ model instead of the one-factor version.

Describe critical assumptions that are needed for the multi-factor version of the model.

### Explanation

- The first step is to add additional systematic factors $S = [S_1 \ldots S_k]$
- A critical assumption is that each $S_k$ is independent, and given S, each default event is also independent.

### Examiner Report

Candidates performed below average on this section. Most candidates were able to provide some assumptions that are needed but not all of the critical ones.
