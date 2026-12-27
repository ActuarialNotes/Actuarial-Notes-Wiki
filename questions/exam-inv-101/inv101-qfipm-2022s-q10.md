---
id: "inv101-qfipm-2022s-q10"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Credit+Risk+Modeling
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a5ee50106bbe1f382ab8736c51406510db4c0fa7e45bc430c6f2334f71b5b978
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 7, pp. 174-176, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 7, pp. 307-310, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022s-q10.md
---

You have been asked to build a credit risk model for a portfolio of 100 mortgages.

You are given the following assumptions:

- The mortgages are not independent of each other
- The mortgages all have a similar risk of default

## Part a (1 point)

Describe a key shortcoming of the binomial and Poisson independent-default setting models, and how the mixture models address this shortcoming.

### Explanation

The assumption of default independence is not, from a risk perspective, particularly conservative. Assuming default independence is actually a strong assumption on the potential for diversification in one's credit portfolio.

For sufficiently large portfolios, all idiosyncratic risk can be diversified away. In the limit, therefore, the risk of independent-default models can be made arbitrarily small by spreading out the specific risk of each obligor among many other equally small positions.

The most important advantage for the mixture model is they capture the inherent interaction between the default outcomes of multiple counterparties.

### Examiner Report

Overall, the candidates performed as expected for this question. Most candidates were able to get at least partial marks for parts (a) and (b).

The candidates performed above average in this section. Most of the candidates were able to mention the interaction of counterparties. Only a few candidates explained that assuming default independence across the portfolio may not be appropriate, and were able to obtain full marks.

## Part b (1 point)

You first decide to model defaults using a binomial-mixture model where the default probability

$p(Z) = \exp(Z)$, where Z is normally distributed with mean $\mu = \ln(1/20)$ and variance $\sigma^2 = \ln(9)$, so that $E[p(Z)] = \exp(\mu+\sigma^2/2)$. $Var(p(Z)) = (\exp(\sigma^2) - 1) \times \exp(2\mu+\sigma^2)$.

Calculate the following:

(i) Expected number of defaults for the portfolio

(ii) Covariance of the default indicators for any two issuers

### Explanation

(i)

$E[I_{Dn}] = p = \exp(\mu+\sigma^2/2) = e^{\ln(1/20)}\, e^{\ln(9)/2} = (1/20) \times \sqrt{9} = 0.15$

$E[D_n] = Np = 100 * 0.15 = 15$

(ii)

$Cov(I_{Dn}\ I_{Dm}) = Var(p(Z)) = (\exp(\sigma^2) - 1) \times \exp(2\mu+\sigma^2) = (e^{\ln(9)} - 1) \times e^{2\ln(1/20)}\, e^{\ln(9)} = (9-1) \times (1/400) \times 9 = 0.18$

### Examiner Report

The candidates performed above average in this section. Partial marks were given for providing the correct formula.

## Part c (1 point)

After further research, you decide to model defaults using the Poisson-Gamma approach. The key idea of the Poisson-mixture approach is to randomize the arrival intensity and, indirectly, the default probability. You assume that $\lambda_n \equiv \lambda(S)$, where S follows a gamma distribution $S \sim \Gamma(2,4)$, with mean $\mu = 0.5$ and variance $\sigma^2 = 0.125$, so that E(p(S)) = E(S).

Explain one advantage of mixing the Poisson model with another distribution, such as the Gamma distribution.

### Explanation

One of the beneficial consequences of mixing the Poisson model with another distribution is that it breaks one of the standard features of the Poisson distribution: equal variance and expected value.

The base Poisson methodology fails to capture default dependence.

The loss volatility and the expected loss are both equal to a single default in the independent-default Poisson setting.

### Examiner Report

The candidates performed below average in this section. Most of the candidates failed to mention how the mixing can improve the properties of the distribution, compare with the standard Poisson model.

## Part d (2 points)

(i) Calculate the probability that there are exactly 2 defaults for the portfolio.

(ii) Calculate the default correlation $\rho_D$ for any two issuers using the quick and dirty calibration method described in the Bolder reading (assuming p(S)=S).

### Explanation

(i)

$q_1 = b/(b+1) = 4/5 = 0.8$

$p(D_n = k) = (\Gamma(a+2)/(\Gamma(k+1) \times \Gamma(a)) \times q_1^a \times (1-q_1)^k = (\Gamma(2+2)/(\Gamma(2+1) \times \Gamma(2)) \times 0.8^2 \times (1-0.8)^2 = 0.0768$

(ii)

$\rho_D = var(S)/(E(S)(1-E(S)) = (a/b^2)/((a/b)*(1-a/b)) = 1/(b-a) = 1/(4-2) = 0.5$

### Examiner Report

The candidates performed as expected in this section. Some candidates interpreted the parameters as pertaining to the portfolio; therefore, they divided b by 100 for section i. In those cases, equivalent credit was still given. Partial marks were given for providing the correct formula.
