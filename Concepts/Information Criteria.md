---
aliases:
  - Information Criterion
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0f882d4d2b3e6767b1014dca0f3f882709c9a32ba56c75fbd9e57da131c7095d
  sources:
    - "R Core Team, stats::AIC documentation, sha256:49fd6ee491507d23fd514b1279e99b56f6ced9e75e240a6e85f7dcc2ea9b86d6 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/AIC.html"
    - "Hyndman and Athanasopoulos, Forecasting: Principles and Practice (3rd ed.), section 7.5, sha256:3c956f23116c2507936129390a4b0b6429e1cb683dd62bffa7eb97d38d55064c — https://otexts.com/fpp3/selecting-predictors.html"
    - "Loss Data Analytics, section 15.4.4, Information Criteria, sha256:0b4cd42bc767c79d0dc1d4fad0ba606cef20e154e39d521431c056aa53f6fb08 — https://openacttexts.github.io/Loss-Data-Analytics/CAppA.html"
    - "Loss Data Analytics, model selection chapter, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Information Criteria.md
---

**Information Criteria** are measures for choosing among models fitted to the same data that reward a good fit and penalize each estimated parameter. For a model with maximized log-likelihood $l$ and $k$ estimated parameters, the common information criteria have the form

> $$-2l + c\,k$$

- $c$ is the penalty per parameter, and its value names the criterion.

The model with the lowest value is preferred. Adding a parameter to a model never raises the first term, even when the parameter is useless, and the penalty offsets this tendency to [[Overfitting|overfit]]. The two common criteria differ only in $c$.

| Criterion | Penalty $c$ per parameter |
|---|---|
| [[AIC]] (Akaike) | $2$ |
| [[BIC]] (Bayesian, or Schwarz) | $\ln n$, for $n$ observations |

> [!example]- Which model does each criterion choose? {Example}
> Two claim severity models are fitted by maximum likelihood to the same 200 claims. Model A has 2 parameters and $l = -250$. Model B has 4 parameters and $l = -246$.
>
> > [!answer]-
> > - The AIC of A is $500 + 2(2) = 504$ and the AIC of B is $492 + 2(4) = 500$, so the AIC chooses B.
> > - The BIC penalty per parameter is $\ln 200 = 5.298$.
> > - The BIC of A is $500 + 2(5.298) = 510.6$ and the BIC of B is $492 + 4(5.298) = 513.2$, so the BIC chooses A.

## AIC compared with BIC

The BIC penalty is larger than the AIC penalty when $\ln n > 2$, which is $n \ge 8$. The BIC therefore chooses the same model as the AIC or one with fewer parameters. If one of the candidates is the true model, the BIC selects it given enough data. The AIC is aimed at prediction.

## Comparison with the likelihood ratio test

A [[Likelihood Ratio Test|likelihood ratio test]] compares two nested models, meaning that one is a special case of the other. Information criteria can rank any number of models, nested or not. They give no significance level.

## Conditions for a valid comparison

- Every model is fitted to the same observations of the same response. A model for $\ln X$ cannot be compared with a model for $X$ on the values the software reports.
- Every model is fitted by [[Maximum Likelihood Estimation|maximum likelihood]].
- The log-likelihoods all include the same constant terms, since some software drops them.

> [!trap] Reading the value on its own
> Only differences between models fitted to the same data have meaning. A model with the lowest AIC of a poor set can still fit badly.
