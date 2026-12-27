---
id: "inv101-qfiirm-2024s-q4"
exam: "Exam INV-101"
originally_exam: "Exam QFIIRM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Credit+Risk+Modeling
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a1e8b7a54a528d2d9b83ba7c245874a3f6ef3e4064a66a2e20f30c91d2d2a10e
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 17, pp. 189-192, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 17, pp. 333-335, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfiirm-2024s-q4.md
---

To assess credit risk associated with a portfolio consisting of bonds issued by two companies, A and B, you have been tasked with investigating the probability distribution for the number of defaults:

$$N = \mathbb{I}_A + \mathbb{I}_B$$

where $\mathbb{I}_A$ and $\mathbb{I}_B$ represent the default indicators, taking the value of one if the corresponding company defaults before a specific time $T$.

Initially, you assumed that the defaults of the companies are independent. After your manager reviewed your model, a concern was raised over the independence assumed among the default events.

## Part a

Describe two reasons why default events are not expected to be independent.

### Explanation

There may exist important industry interlinkages between specific credit obligors. Consider, for example, supply-chain relationships or competition. Poor performance could, therefore, lead to a deterioration or an improvement of other possible credit counterparts.

We should also expect shared regional or country risk exposures and, in the most general sense, common exposure to global economic conditions. If a particular region, country, or the entire planet faces difficult macroeconomic conditions, we should expect to observe correlation in degradation of creditworthiness and, ultimately default.

### Examiner Report

Candidates performed well on identifying systematic risk as a reason but did not identify a second reason.

## Part b

Your manager recommends using a binomial-mixture model to address the lack of independence. Specifically, she suggests making the default probability dependent on a common latent random variable Z distributed uniformly over the interval (0, 1).

Moreover, defaults are assumed to be conditionally independent given Z. The conditional default probability for each company is given:

$$P(\mathbb{I}_i = 1 | Z) = 1 - Z, \quad i = A, B$$

Calculate the probability of experiencing one or more defaults within the portfolio under the binomial-mixture model.

### Explanation

First, the unconditional zero default probability can be calculated via

$$P(N = 0) = E[P(N = 0 | Z)] = E[Z^2] = \int_0^1 z^2\,dz = 1/3$$

Then the unconditional non-zero default probability is

$$P(N > 0) = 1 - P(N = 0) = 2/3 = 0.6667$$

### Examiner Report

Candidates did not do well for this question. Most were not able to correctly identify the need for taking the expected value of Z^2. Candidates received partial credits for identifying probability of one or more defaults as 1 – probability of zero defaults.

## Part c

Calculate the covariance $Cov(\mathbb{I}_A, \mathbb{I}_B)$.

### Explanation

The unconditional covariance of default indicators under the binomial-mixtures model is computed via

$$Cov(\mathbb{I}_A, \mathbb{I}_B) = Var(P(\mathbb{I}_A = 1 | Z)) = Var(Z) = 1/12$$

### Examiner Report

Candidates had mixed performance on this question. Candidates received partial credits for identifying that the covariance equal to the variance of Z.

## Part d

Next, your manager asks you to use the covariance obtained in part (c) to explain the impact of dependence on the calculation of non-zero default probability.

Describe the difference between the probability of non-zero default obtained from the independence and binomial-mixture models.

### Explanation

The independence model yields a higher probability of non-zero defaults. This order is attributed to the positive dependencies observed among default events in the binomial-mixture model, as computed in question (b). Positive dependence implies that counterparties' default statuses are more likely to align. Consequently, the probability of non-zero defaults is higher under the independence model (1-1/4=3/4) , in comparison with that under the binomial-mixture model (1-1/3=2/3) .

### Examiner Report

Candidates did poorly on this question. Most candidates believed that the probabilities of non-zero defaults for binomial-mixture models were higher than independence because the probability of both companies defaulting is higher, but the probability of both companies not defaulting together is higher as well so the probability of overall non-zero defaults is lower.
