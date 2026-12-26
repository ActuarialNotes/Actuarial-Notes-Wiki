---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:512cc2a0b60a2857167084a0a3d4726465833e20255a06bddfd883abc4d5bcd4
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Source of Error.md
---

A **Source of Error** is a reason that actual results differ from what a model or solution predicted. Finding the source is part of the feedback step when [[Monitoring Results|results are monitored]], because each source calls for a different response.

| Source | What went wrong | Response |
| :--- | :--- | :--- |
| Random variation | Nothing. Results vary around the expected value | Leave the assumption, and keep watching |
| Data | Records were missing, late or wrong | Correct the data and repeat the analysis |
| Assumption | A parameter was set too high or too low, or conditions changed | Revise the assumption |
| Model | The structure leaves out something that matters | Change the model |
| Implementation | The solution wasn't carried out as designed, or a calculation was wrong | Correct the process |

The first corresponds to [[Process Risk|process risk]], the third to [[Parameter Risk|parameter risk]] and the fourth to [[Model Risk|model risk]].

> [!example]- Claims are 20% above expected. What is the source in each case? {Example}
> (1) The claims file counted one month twice. (2) The approved rates were never loaded for one province. (3) Medical inflation was 9% against an assumed 4%.
>
> > [!answer]-
> > - (1) Data. Correcting the file may remove most of the deviation.
> > - (2) Implementation, if expected claims were based on the premiums that should have been charged.
> > - (3) Assumption. The trend needs revising.

## Order of investigation

The cheapest explanations to test come first. Check the data and the calculation, then ask whether random variation could explain the difference, and only then revise an assumption or the model.

> [!example]- An insurer expected 100 deaths and had 112. Could this be random variation? {Example}
> - If deaths follow a [[Poisson Distribution|Poisson distribution]] with mean 100, the standard deviation is $\sqrt{100} = 10$.
> - The result is $12/10 = 1.2$ standard deviations above the mean.
> - A difference of that size is common, so it isn't evidence that the mortality assumption is wrong.

## Errors that cancel

Two errors can hide each other. If claims are 5% lower than expected and expenses are higher by the same dollar amount, profit is on target while two assumptions are wrong. Each assumption is therefore compared with its own experience, as in an [[Analysis of Surplus|analysis of surplus]].
