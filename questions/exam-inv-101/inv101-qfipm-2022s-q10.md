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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:98282140429db5abd4bc77d00fc1663f8b57feb22852207faa77f0af866932ad
  sources: []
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

(b) Calculate the following:

(i) Expected number of defaults for the portfolio

(ii) Covariance of the default indicators for any two issuers

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2022s-q10-1.png)

E[$D_{n}$] =Np=100\*0.15=15

Cov($I_{\mathrm{Dn}}$ $I_{\mathrm{Dm}}$ ) = Var(p(Z)) ] = (exp($\sigma ^{2}$)– 1) ×exp(2μ+$\sigma ^{2}$)=($e^{ln(9)}$-1)×$e^{2ln(1/20)}$$e^{ln(9)}$=(9-

1)×(1/400)×9 = 0.18

### Examiner Report

Overall, the candidates performed as expected for this question. Most candidates were able to get at least partial marks for parts (a) and (b).

The candidates performed above average in this section. Most of the candidates were able to mention the interaction of counterparties. Only a few candidates explained that assuming default independence across the portfolio may not be appropriate, and were able to obtain full marks.

The candidates performed above average in this section. Partial marks were given for providing the correct formula.

## Part b (1 point)

You first decide to model defaults using a binomial-mixture model where the default probability

p(Z) = exp (Z), where Z is normally distributed with mean μ = ln(1/20) and variance $\sigma ^{2}$

= ln(9), so that E[p(Z)] = exp(μ+$\sigma ^{2}$/2). Var(p(Z)) = (exp($\sigma ^{2}$)– 1) ×exp(2μ+$\sigma ^{2}$).

Calculate the following:

(i) Expected number of defaults for the portfolio

(ii) Covariance of the default indicators for any two issuers

### Explanation

The SOA's published set has no model solution for this part.

## Part c (1 point)

After further research, you decide to model defaults using the Poisson-Gamma approach. The key idea of the Poisson-mixture approach is to randomize the arrival intensity and, indirectly, the default probability. You assume that $\lambda _{n}$ ≡ λ(S), where S

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2022s-q10-2.png)

so that E(p(S)) = E(S).

Explain one advantage of mixing the Poisson model with another distribution, such as the Gamma distribution.

### Explanation

One of the beneficial consequences of mixing the Poisson model with another distribution is that it breaks one of the standard features of the Poisson distribution: equal variance and expected value.

The base Poisson methodology fails to capture default dependence.

The loss volatility and the expected loss are both equal to a single default in the independent-default Poisson setting.

(d)

(i) Calculate the probability that there are exactly 2 defaults for the portfolio.

(ii) Calculate the default correlation $\rho _{D}$ for any two issuers using the quick and dirty calibration method described in the Bolder reading (assuming p(S)=S$)_{.}$

$q_{1}$ = b/(b+1)=4/5 = 0.8

p($D_{n}$ =k) = (Γ (a+2)/( Γ (k+1)× Γ (a))×$q_{1}^{a}$ ×(1-$q_{1}$$)^{k}$=(Γ (2+2)/( Γ (2+1)× Γ (2))×$0.8^{2}$ ×(1-0.8$)^{2}$ = 0.0768

$\rho _{D}$ = var(S)/(E(S)(1-E(S)) = (a/$b^{2}$)/((a/b)\*(1-a/b))=1/(b-a)=1/(4-2)=0.5

### Examiner Report

The candidates performed below average in this section. Most of the candidates failed to mention how the mixing can improve the properties of the distribution, compare with the standard Poisson model.

The candidates performed as expected in this section. Some candidates interpreted the parameters as pertaining to the portfolio; therefore, they divided b by 100 for section i. In those cases, equivalent credit was still given. Partial marks were given for providing the correct formula.

## Part d (2 points)

### Explanation

The SOA's published set has no model solution for this part.

## Part e

Calculate the probability that there are exactly 2 defaults for the portfolio.

(ii) Calculate the default correlation $\rho _{D}$ for any two issuers using the quick and dirty calibration method described in the Bolder reading (assuming p(S)=S$)_{.}$

### Explanation

The SOA's published set has no model solution for this part.
