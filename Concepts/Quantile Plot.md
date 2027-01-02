---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:5a0683adeff6e7c74a554063d50de76c1b0922a1007efaa2c6d1e8471baf4e05
  sources:
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §6.1.1 p.62; §7.1-7.2.2 pp.75-79, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Quantile Plot.md
---

![[Media/Figures/Quantile_Plot.svg|340]]

A **Quantile Plot** is a plot of a model's average predicted value against the average actual value in each quantile of a holdout data set, sorted by the model's predictions. It is built in four steps:

1. Sort the holdout data by the model's predicted loss cost.
2. Group it into quantiles of equal exposure.
3. In each quantile, compute the average predicted and the average actual loss cost.
4. Plot the two in each quantile, often each divided by the overall average prediction.

It must be built on holdout data, since on training data it flatters the more flexible model.

> [!example]- What does the plot show? {Example}
> In five equal-exposure quintiles of a holdout set, actual loss costs relative to the average prediction are $0.68$, $0.84$, $0.97$, $1.11$ and $1.42$, against predictions of $0.71$, $0.86$, $0.98$, $1.12$ and $1.33$.
>
> > [!answer]-
> > - The actuals rise in every quintile, so the model is monotonic.
> > - The lift is $1.42/0.68 = 2.09$.
> > - Actual and predicted agree within 5% in the first four quintiles, but the model under-predicts the worst risks by $1.42/1.33 - 1 = 7\%$.

## Criteria for the winning model

Three criteria pick the winning model from simple quantile plots:

1. **Predictive accuracy**: how closely the actual value tracks the predicted value in each quantile.
2. **Monotonicity**: the actual values rise from one quantile to the next, small reversals being acceptable.
3. **[[Lift]]**: the vertical distance between the actual values of the first and last quantiles. A large difference means the model can maximally distinguish the best and worst risks.

A narrow range of predictions close to the average is no evidence of accuracy. Each quantile's prediction is judged against what actually emerged in it.

> [!example]- Which model wins? {Example}
> In five quintiles, Model A's actuals are $0.70$, $0.85$, $1.00$, $1.15$, $1.35$, and Model B's are $0.80$, $0.95$, $0.90$, $1.10$, $1.25$. Both track their predictions closely.
>
> > [!answer]-
> > - Model A is monotonic, and Model B has a reversal from $0.95$ to $0.90$.
> > - Model A's lift is $1.35/0.70 = 1.93$, and Model B's is $1.25/0.80 = 1.56$.
> > - Model A wins on monotonicity and lift.

## Between the null and saturated models

A model that ranks nothing, the null model, has a flat plot at the overall mean, even though it is well calibrated on average. The saturated model is the other extreme. It has as many predictors as records, so on the data it was fitted to it separates the actual values completely, but it is overfitted and of no use on new data. A practical model's plot lies between the two, with predictions rising across the quantiles. A model can also rank well and be badly calibrated, its actuals rising but sitting above its predictions throughout.

## Comparing two models

Records are sorted by each model's own predictions, so each model's quantiles hold different records and each model needs its own plot. Two models are compared on their two plots, on the same holdout data. A [[Double Lift Chart|double lift chart]] compares them directly.
