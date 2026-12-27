---
id: "inv101-qfipm-2020f-q13"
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
  content_hash: sha256:f5c24efd4402f98849b196826b777c028be1cd07afc09499870522895123134b
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 1, pp. 164-166, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 1, pp. 286-290, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2020f-q13.md
---

You have been asked to build a credit risk model for a portfolio of 1000 residential mortgages. You make the following working assumptions:

- Each mortgage has an exposure of \$100,000
- Mortgages are not independent of each other
- All mortgages have similar risk of default
- The probability of default is expressed as p = p(Z), where Z is a random variable

You first decide to model defaults using a binomial-mixture model, where the default probability p(Z) = exp (Z) where Z is normally distributed with mean μ = ln(1/40) and variance $\sigma ^{2}$ = ln(4), so that E[p(Z)] = exp(μ+$\sigma ^{2}$/2).

## Part a

Identify desired characteristics of the credit risk model that make the choice of p(Z) important.

### Explanation

Fat-tailed and strongly dependent are desired characteristic of the credit risk model.

### Examiner Report

In order to receive full points, candidates must identify both fat-tailed and strongly dependent. Partial points were given if candidates identified other reasonable characteristics, for example, p(Z)∈[0,1].

## Part b

Calculate the following:

(i) Expected probability of default for a mortgage

(ii) Variance of the probability of default

(iii) Covariance between the number of defaults for any two mortgages

(iv) Variance of the number of defaults for the portfolio

### Explanation

(i) $E[I_{Dn}] = p = \exp(\mu+\sigma^2/2) = e^{\ln(1/10)}e^{\ln(4)/2} = (1/40) \times \sqrt{4} = 0.05$

(ii) $\text{Var}(I_{Dn}) = p(1-p) = 0.05 \times (1-0.05) = 0.0475$

(iii) $\text{Cov}(I_{Dn}, I_{Dm}) = \text{Var}(p(Z))$, thus

$$= (\exp(\sigma^2) - 1) \times \exp(2\mu+\sigma^2) = (e^{\ln(4)} - 1) \times e^{2\ln(1/40)}e^{\ln(4)}$$

$$= (4-1) \times (1/1600) \times 4 = 12/1600 = 0.0075$$

(iv) Variance of the number of defaults for the portfolio

$$= Np(1-p) + N(N-1)\text{Var}(p(Z)) = 1000 \times .05 \times (1-.05) + 1000 \times 999 \times .0075 = 7540$$

> [!note] Editor's note
> In (i), $\ln(1/10)$ should be $\ln(1/40)$. The answer of 0.05 is right. In (ii), 0.0475 is the variance of the default indicator for one mortgage. The variance of the default probability itself, $\text{Var}(p(Z))$, is the 0.0075 worked in (iii).

### Examiner Report

The candidates performed poorly on this section. Most candidates calculated part (i) correctly; however, most candidates failed to calculate part (iv). Some candidates wrongly used Var($I_{\mathrm{Dn}}$) instead of Var(p(Z)) in the formula.

## Part c

You then decide to explore beta-binomial mixture models for modeling the defaults in that portfolio. You have independently estimated that the probability of default for a mortgage is 10% and the default correlation between any two mortgages is 10%, and you want to calibrate your model based on these values. You also assume that the recovery rate is 0% upon default of a mortgage.

Calculate the amount of capital required to cover expected losses plus two 2 standard deviations above the expected losses due to default for the portfolio.

### Explanation

p = E[p(z)] = E[Beta(α,β)] = α/( α +β) = 0.1

and $\rho_{n,m} = 1/(\alpha+\beta+1) = .1$

Solve for α and β: α = .9 and β = 8.1

$$\rho_{n,m} = \text{Cov}(I_{Dn},I_{Dm}) / \left(\sqrt{\text{Var}(I_{Dn})} \times \sqrt{\text{Var}(I_{Dm})}\right)$$

where $\text{Var}(I_{Dn}) = \text{Var}(I_{Dm}) = p(1-p)$

and $\text{Cov}(I_{Dn},I_{Dm}) = \text{Var}(Z) = \alpha\beta / [(\alpha+\beta)^2(\alpha+\beta+1)] = 0.009$

$$E[D_n] = N \times E[p(Z)] = 1000 \times 0.1 = 100$$

$$\text{Var}(D_n) = Np(1-p) + N(N-1)\text{Var}(Z) = 1000 \times [0.1 \times 0.9 + 999 \times 0.009] = 9081$$

$$\sigma_{D_n} = 95.29$$

Answer = $E[D_n] + 2\sigma_{D_n}$ = \$100,000 × (100 + 2 × 95.29) = \$29,058,856

### Examiner Report

The candidates performed poorly on this section. Many candidates solved for αand βcorrectly. Some candidates calculated Var(Z) correctly. However, some candidates wrongly used Var(Z) instead of Var(Dn) in the final calculation.

## Part d

Describe two limitations of binomial-mixture models.

### Explanation

Binomial-mixture models force common default probability for all debtors/obligors, and information on individual creditworthiness is lost. Also, it is not obvious how additional systematic factors might be introduced in this framework.

### Examiner Report

The candidates performed poorly on this section. Most candidates successfully identified the first limitation (common default probability) but not the second limitation (systematic factor). Also, many candidates answered general limitations which are not related to binomial-mixture models. No points were given to those answers.

## Part e

You decide to use the CreditRisk+ model described in Bolder. After some further analysis, you realize that your portfolio is not homogeneous, but can be logically divided into 3 main groups each having a different risk of defaults: Urban, Suburban and Rural. You assume that this classification explains 70% of the default probability, the rest being related to the general economic condition, and therefore set $w_{1}$ = 30%. You are given the following additional information:

| Group | Urban | Suburban | Rural |
|---|---|---|---|
| Expected Probability of Default | 10% | 12% | 8% |

The correlation factor between Suburban and Urban mortgages is 40%.

Calculate the correlation factor between Urban and Rural mortgages.

### Explanation

$$\rho_{u,s} = \frac{w_1^2}{a} \times \frac{p_u p_s}{\sqrt{p_u(1-p_u)}\sqrt{p_s(1-p_s)}}$$

$$40\% = \frac{.3^2}{a} \times \frac{10\% \times 12\%}{\sqrt{10\% \times (1-10\%)} \times \sqrt{12\% \times (1-12\%)}}$$

a = .0277

$$X = \frac{w_1^2}{a} \times \frac{p_u p_r}{\sqrt{p_u(1-p_u)}\sqrt{p_r(1-p_r)}}$$

$$X = \frac{.3^2}{.0277} \times \frac{10\% \times 8\%}{\sqrt{10\% \times (1-10\%)} \times \sqrt{8\% \times (1-8\%)}} = 31.94\%$$

### Examiner Report

The candidates performed poorly on this section. Some candidates calculated a properly but did not calculate the final answer correctly. Partial points were given if candidates successfully identified the formula and $w_{1}$, $p_{u}$, $p_{s}$, and $p_{r}$.
