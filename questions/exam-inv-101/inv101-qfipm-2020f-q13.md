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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:08f5a66a2394664a001f841766500cd1a3b07467771dca820e90ed4ce80973a5
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2020f-q13.md
---

You have been asked to build a credit risk model for a portfolio of 1000 residential mortgages. You make the following working assumptions:

- Each mortgage has an exposure of \$100,000
- Mortgages are not independent of each other
- All mortgages have similar risk of default
- The probability of default is expressed as p = p(Z), where Z is a random variable

You first decide to model defaults using a binomial-mixture model, where the default probability p(Z) = exp (Z) where Z is normally distributed with mean μ =

ln(1/40) and variance $\sigma ^{2}$ = ln(4), so that E[p(Z)] = exp(μ+$\sigma ^{2}$/2).

## Part a

Identify desired characteristics of the credit risk model that make the choice of p(Z) important.

### Explanation

Fat-tailed and strongly dependent are desired characteristic of the credit risk model.

### Examiner Report

This question tested modeling approaches for correlated mortgage defaults, including characteristics of the credit risk model and how the models are applied.

In order to receive full points, candidates must identify both fat-tailed and strongly dependent. Partial points were given if candidates identified other reasonable characteristics, for example, p(Z)∈[0,1].

## Part b

Calculate the following:

(i) Expected probability of default for a mortgage

(ii) Variance of the probability of default

(iii) Covariance between the number of defaults for any two mortgages

(iv) Variance of the number of defaults for the portfolio

You then decide to explore beta-binomial mixture models for modeling the defaults in that portfolio. You have independently estimated that the probability of default for a mortgage is 10% and the default correlation between any two mortgages is 10%, and you want to calibrate your model based on these values. You also assume that the recovery rate is 0% upon default of a mortgage.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2020f-q13-1.png)

### Examiner Report

The candidates performed poorly on this section. Most candidates calculated part (i) correctly; however, most candidates failed to calculate part (iv). Some candidates wrongly used Var($I_{\mathrm{Dn}}$) instead of Var(p(Z)) in the formula.

## Part c

Calculate the amount of capital required to cover expected losses plus two 2 standard deviations above the expected losses due to default for the portfolio.

### Explanation

p = E[p(z)] = E[Beta(α,β)] = α/( α +β) = 0.1

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2020f-q13-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2020f-q13-3.png)

### Examiner Report

The candidates performed poorly on this section. Many candidates solved for αand βcorrectly. Some candidates calculated Var(Z) correctly. However, some candidates wrongly used Var(Z) instead of Var(Dn) in the final calculation.

## Part d

Describe two limitations of binomial-mixture models.

You decide to use the CreditRisk+ model described in Bolder. After some further analysis, you realize that your portfolio is not homogeneous, but can be logically divided into 3 main groups each having a different risk of defaults: Urban, Suburban and Rural. You assume that this classification explains 70% of the default probability, the rest being related to the general economic condition, and therefore set $w_{1}$ = 30%. You are given the following additional information:

| Group | Urban | Suburban | Rural |
|---|---|---|---|
| Expected Probability of Default | 10% | 12% | 8% |

The correlation factor between Suburban and Urban mortgages is 40%.

### Explanation

Binomial-mixture models force common default probability for all debtors/obligors, and information on individual creditworthiness is lost. Also, it is not obvious how additional systematic factors might be introduced in this framework.

### Examiner Report

The candidates performed poorly on this section. Most candidates successfully identified the first limitation (common default probability) but not the second limitation (systematic factor). Also, many candidates answered general limitations which are not related to binomial-mixture models. No points were given to those answers.

## Part e

Calculate the correlation factor between Urban and Rural mortgages.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2020f-q13-4.png)

### Examiner Report

The candidates performed poorly on this section. Some candidates calculated a properly but did not calculate the final answer correctly. Partial points were given if candidates successfully identified the formula and $w_{1}$, $p_{u}$, $p_{s}$, and $p_{r}$.
