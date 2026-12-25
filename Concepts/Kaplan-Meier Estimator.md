---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:0c1796bda861f0c13d3611fb651a1f4ee65bb007915529520cc4a5b4406b3111
  sources:
    - "Actuarial Community, Loss Data Analytics, section 4.3.2.2, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
    - "Rodríguez, Non-Parametric Estimation in Survival Models, Greenwood's formula and the Nelson-Aalen estimator, sha256:17a232a02179f7ca5f6720d3c9f6163be0faa3cbf82840caf7ca014f5737aa85 — https://grodri.github.io/survival/NonParametricSurvival.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Kaplan-Meier Estimator.md
---

A **Kaplan-Meier Estimator** is an estimate of a survival function from data in which some lives leave before their time of death is seen ([[Censoring|censoring]]) or join late ([[Truncation|truncation]]). It assumes no distribution. It is also called the **product-limit estimator**, because the estimate is a product with one factor for each time at which a death occurs:

> $$\hat{S}(t) = \prod_{y_j \le t}\left(1 - \frac{d_j}{n_j}\right)$$

- $y_1 < y_2 < \cdots$ are the distinct times of death.
- $d_j$ is the number of deaths at $y_j$.
- $n_j$ is the number at risk just before $y_j$: those who have joined and haven't died or been censored.

A life censored at the same time as a death is still counted as at risk for that death. The estimate falls only at death times and is level between them.

> [!example]- What is the estimated probability of surviving past time 7? {Example}
> Ten lives are observed from time 0. Deaths occur at times 2, 5, 5, 7 and 11. Lives are censored at times 3, 6, 9, 13 and 13.
>
> > [!answer]-
> > | $y_j$ | $n_j$ | $d_j$ | $1 - d_j/n_j$ | $\hat{S}(y_j)$ |
> > | ---: | ---: | ---: | ---: | ---: |
> > | 2 | 10 | 1 | 0.9000 | 0.9000 |
> > | 5 | 8 | 2 | 0.7500 | 0.6750 |
> > | 7 | 5 | 1 | 0.8000 | 0.5400 |
> > | 11 | 3 | 1 | 0.6667 | 0.3600 |
> >
> > - So $\hat{S}(7) = 0.54$.
> > - The life censored at time 3 isn't at risk at time 5, and the one censored at time 6 isn't at risk at time 7.

If the last life observed is censored, the estimate doesn't reach zero. Beyond that time it isn't determined, and a rule has to be chosen, such as holding it level.

## Variance and confidence interval

**Greenwood's formula** approximates the variance of the estimator:

> $$\widehat{\text{Var}}\big[\hat{S}(t)\big] = \hat{S}(t)^2 \sum_{y_j \le t}\frac{d_j}{n_j(n_j - d_j)}$$

The **linear** confidence interval is $\hat{S}(t) \pm z\sqrt{\widehat{\text{Var}}[\hat{S}(t)]}$. It can run below 0 or above 1. The **log-transformed** interval can't:

> $$\Big(\hat{S}(t)^{1/U},\ \hat{S}(t)^{U}\Big), \qquad U = \exp\left(\frac{z\sqrt{\widehat{\text{Var}}[\hat{S}(t)]}}{\hat{S}(t)\ln \hat{S}(t)}\right)$$

> [!example]- What are the two 95% confidence intervals for $S(7)$? {Example}
> The data are those above, with $\hat{S}(7) = 0.54$.
>
> > [!answer]-
> > - The sum is $\frac{1}{10 \cdot 9} + \frac{2}{8 \cdot 6} + \frac{1}{5 \cdot 4} = 0.10278$.
> > - The variance is $0.54^2 \times 0.10278 = 0.02997$, and the standard error is $0.1731$.
> > - The linear interval is $0.54 \pm 1.96(0.1731) = (0.201, 0.879)$.
> > - For the other, $U = \exp\left(\frac{1.96 \times 0.1731}{0.54 \ln 0.54}\right) = 0.3607$.
> > - The log-transformed interval is $(0.54^{1/0.3607}, 0.54^{0.3607}) = (0.181, 0.801)$.

## Nelson-Aalen estimator

The **Nelson-Aalen estimator** estimates the cumulative [[Hazard Rate|hazard]] $H(t)$ by adding the same ratios instead of multiplying:

> $$\hat{H}(t) = \sum_{y_j \le t}\frac{d_j}{n_j}$$

It gives a second estimate of the survival function, $\hat{S}(t) = e^{-\hat{H}(t)}$. This one is never smaller than the Kaplan-Meier estimate, because $e^{-x} \ge 1 - x$.

> [!example]- What does the Nelson-Aalen estimator give for $S(7)$? {Example}
> The data are those above.
>
> > [!answer]-
> > - $\hat{H}(7) = \frac{1}{10} + \frac{2}{8} + \frac{1}{5} = 0.55$.
> > - $\hat{S}(7) = e^{-0.55} = 0.577$, a little above the Kaplan-Meier value of $0.54$.

> [!trap] Dropping censored lives from the start
> A censored life counts in $n_j$ at every death time up to its own. Leaving it out of the data throws away the time it was seen to survive and makes survival look worse than it is.
