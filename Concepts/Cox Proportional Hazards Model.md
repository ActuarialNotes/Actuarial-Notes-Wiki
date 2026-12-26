---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:ef09bb4cef17a3ace4d5e5dd1eb2a8e63ce632a2c51d219da69bc51cfe8b2a04
  sources:
    - "Rodríguez, Non-Parametric Estimation in Survival Models, Cox's model and partial likelihood, sha256:17a232a02179f7ca5f6720d3c9f6163be0faa3cbf82840caf7ca014f5737aa85 — https://grodri.github.io/survival/NonParametricSurvival.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Cox Proportional Hazards Model.md
---

A **Cox Proportional Hazards Model** is a regression model for survival times in which each life's [[Hazard Rate|hazard rate]] is a common baseline hazard multiplied by a factor that depends on its characteristics. The hazard rate at time $t$ for a life with covariates $x_1, \dots, x_p$ is

> $$h(t \mid x) = h_0(t)\,e^{\beta_1 x_1 + \cdots + \beta_p x_p}$$

- $h_0(t)$ is the **baseline hazard**, the hazard rate when every covariate is zero. No form is assumed for it.
- $\beta_1, \dots, \beta_p$ are coefficients estimated from the data.

The model is **semiparametric**: the effect of the covariates has a set form and the baseline doesn't. A life with a covariate factor of $c = e^{\beta \cdot x}$ has survival function $S_0(t)^c$, where $S_0$ is the baseline survival function.

## Hazard ratio

The **hazard ratio** of two lives is the ratio of their hazard rates. The baseline cancels, so the ratio is the same at every time:

> $$\frac{h(t \mid x)}{h(t \mid x')} = e^{\beta \cdot (x - x')}$$

A positive coefficient raises the hazard rate and shortens life. One more unit of $x_k$ multiplies the hazard rate by $e^{\beta_k}$.

> [!example]- How does the hazard rate of a smoker aged 60 compare with that of a non-smoker aged 50? {Example}
> The covariates are age, with coefficient $0.05$, and a smoking indicator, with coefficient $0.70$.
>
> > [!answer]-
> > - The difference in $\beta \cdot x$ is $0.05(60 - 50) + 0.70(1 - 0) = 1.20$.
> > - The hazard ratio is $e^{1.20} = 3.32$, so the smoker's hazard rate is $3.32$ times as high at every time.
> > - Smoking alone multiplies it by $e^{0.70} = 2.01$.

## Partial likelihood

The coefficients are estimated without estimating $h_0(t)$. At each death time, the model gives the probability that the life who died is the one who did, given that one of those at risk died. The **partial likelihood** is the product of these probabilities:

> $$L(\beta) = \prod_{j}\frac{e^{\beta \cdot x_j}}{\sum_{i \in R_j} e^{\beta \cdot x_i}}$$

- $x_j$ holds the covariates of the life who died at the $j$th death time, with one death at each time.
- $R_j$ is the set of lives at risk just before that time.

A life that is [[Censoring|censored]] has no factor of its own, but it is in the bottom sum for every death that happens while it is at risk. Only the order of the times matters, not their size.

> [!example]- What is the estimate of $\beta$ from these four lives? {Example}
> There is one covariate, $x$, equal to 1 for smokers and 0 for others.
>
> | Life | $x$ | Time | Outcome |
> | --- | ---: | ---: | --- |
> | A | 1 | 3 | Died |
> | B | 0 | 5 | Died |
> | C | 1 | 8 | Censored |
> | D | 0 | 9 | Censored |
>
> > [!answer]-
> > - All four are at risk at time 3, so A's factor is $\frac{e^\beta}{2e^\beta + 2}$.
> > - B, C and D are at risk at time 5, so B's factor is $\frac{1}{e^\beta + 2}$.
> > - With $u = e^\beta$, the likelihood is proportional to $\frac{u}{(u+1)(u+2)}$.
> > - Setting the derivative of its log to zero gives $u^2 = 2$, so $\hat\beta = \ln\sqrt{2} = 0.347$.
> > - The estimated hazard ratio is $1.41$.

## Baseline hazard

Once $\hat\beta$ is known, **Breslow's estimator** gives the cumulative baseline hazard:

> $$\hat{H}_0(t) = \sum_{y_j \le t}\frac{d_j}{\sum_{i \in R_j} e^{\hat\beta \cdot x_i}}$$

- $y_j$ is the $j$th death time and $d_j$ is the number of deaths at that time.

With every coefficient zero, this is the [[Kaplan-Meier Estimator#Nelson-Aalen estimator|Nelson-Aalen estimator]].

> [!example]- What is the probability that a smoker survives past time 5? {Example}
> The data are those above, with $e^{\hat\beta} = \sqrt{2}$.
>
> > [!answer]-
> > - $\hat{H}_0(5) = \frac{1}{2\sqrt{2} + 2} + \frac{1}{\sqrt{2} + 2} = 0.2071 + 0.2929 = 0.5$.
> > - A smoker's cumulative hazard is $\sqrt{2} \times 0.5 = 0.7071$.
> > - The survival probability is $e^{-0.7071} = 0.493$. For a non-smoker it is $e^{-0.5} = 0.607$.

> [!trap] Reading $e^{\beta}$ as a ratio of probabilities
> A hazard ratio of 2 doubles the hazard rate at each time. It doesn't double the probability of death by a given time, and it doesn't halve expected lifetime.
