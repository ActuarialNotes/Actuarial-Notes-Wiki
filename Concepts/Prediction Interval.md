---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:06dc5903fe96f95b5929be0fcec5f826762306a498da9d40d6ff2236ab64d63b
  sources:
    - "Penn State STAT 510, Lesson 3 (forecast error variance sigma_w^2 sum_{j=0}^{m-1} Psi_j^2; 95% limits +/- 1.96 times its root, with the assumption of normally distributed errors), read 2027-01-02 — https://online.stat.psu.edu/stat510/Lesson03.html"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Ch.9 §9.8 prediction intervals, read 2027-01-02, sha256:b47f4229b3706c5257a99aeb8c1b13f89bd6cdb4d977b804f37f384911b67c7b — https://otexts.com/fpp3/arima.html"
    - "R: Forecast from ARIMA fits, pred and se; parameter uncertainty excluded, sha256:f94ecee971d1e236d46f8b7916a81a6c5c4eb87979fec5bcf8bc776b8c49e2d5 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/predict.arima.html"
    - "Peng (HKBU), Math3805 Lecture Note 3, slides 12-14: interval for the mean response and for a new observation, sha256:6d75495260e012eee24745deee079225b94db1a33da339f762ebab27fc8eb803 — https://www.math.hkbu.edu.hk/~hpeng/Math3805/Lecture_Note3.pdf"
    - "Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §5.5 1.96 multiplier; σ√h for a random walk, read 2027-01-02, sha256:c8689247b16c40ad8c63fecc40649839a98528b7ef425ce87e3737d2ea8974fc — https://otexts.com/fpp3/toolbox.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Prediction Interval.md
---

A **Prediction Interval** is a range that will contain a future observation with a stated probability. It is centred on the point prediction. A [[Confidence Interval|confidence interval]] covers a fixed quantity such as a mean response. A prediction interval must also allow for the random error the new observation will carry, so it is always at least as wide.

For a [[Time Series Forecast|time series forecast]] $\hat{x}_{t+k \mid t}$ the 95% prediction interval is

> $$
> \begin{aligned}
> & \hat{x}_{t+k \mid t} \pm 1.96\,\text{SE} \\
> & \text{95\% interval for } x_{t+k} \text{, normal errors}
> \end{aligned}
> $$

- $\text{SE}$ is the forecast standard error, the square root of the forecast error variance $\sigma^2\sum_{j=0}^{k-1}\psi_j^2$.

The interval assumes the new observation follows the same model as the data it was fitted to, with normal errors. In R, `predict()` on a fitted `arima` model returns the forecasts as `pred` and their standard errors as `se`.

> [!example]- What are the 95% prediction intervals? {Example}
> Quarterly claim frequency is fitted as $x_t = 2.4 + 0.6x_{t-1} + w_t$, and the software reports `pred` $6.600$ and `se` $0.500$ one step ahead, and `pred` $6.216$ and `se` $0.610$ three steps ahead.
>
> > [!answer]-
> > - One step ahead, $6.600 \pm 1.96(0.500) = 6.600 \pm 0.980$, from $5.62$ to $7.58$.
> > - Three steps ahead, $6.216 \pm 1.96(0.610) = 6.216 \pm 1.196$, from $5.02$ to $7.41$.
> > - The standard error grows with each step because one more unknown shock enters. For this AR(1) it levels off at $\sigma/\sqrt{1 - 0.6^2} = 0.5/0.8 = 0.625$.

## How the width grows with the horizon

1. For an [[Moving Average Model|MA($q$)]] model, the width stops growing after $q$ steps, at $\sigma\sqrt{1 + \beta_1^2 + \cdots + \beta_q^2}$.
2. For a stationary [[Autoregressive Model|AR(1)]], the variance $\sigma^2(1 - \alpha_1^{2k})/(1 - \alpha_1^2)$ levels off at the series' own variance $\sigma^2/(1 - \alpha_1^2)$.
3. For a [[Random Walk|random walk]], the variance is $k\sigma^2$, and the interval widens without limit.

> [!example]- What is the 95% prediction interval for the severity? {Example}
> An ARIMA model fitted to the log of monthly average severity forecasts $8.70$ for next month, with standard error $0.08$.
>
> > [!answer]-
> > - On the log scale the interval is $8.70 \pm 1.96(0.08)$, from $8.543$ to $8.857$.
> > - Exponentiating the endpoints gives $e^{8.543} = \$5{,}132$ to $e^{8.857} = \$7{,}022$.
> > - The interval is not symmetric about the point forecast $e^{8.70} = \$6{,}003$.

## Prediction interval in regression

In [[Linear Regression|simple linear regression]] with $n$ observations, write $S_{xx} = \sum (x_i - \bar{x})^2$ and let $s$ be the residual standard error on $n - 2$ degrees of freedom. The confidence interval for the mean response $E[Y]$ at $x_0$ is

> $$
> \begin{aligned}
> & \hat{y}_0 \pm t_{0.025,\,n-2}\; s\sqrt{\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}} \\
> & \text{for the mean response at } x_0
> \end{aligned}
> $$

and the 95% prediction interval for a new observation $Y$ at $x_0$ is

> $$
> \begin{aligned}
> & \hat{y}_0 \pm t_{0.025,\,n-2}\; s\sqrt{1 + \frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}} \\
> & \text{for a new observation at } x_0
> \end{aligned}
> $$

- $\hat{y}_0$ is the fitted value at $x_0$.

The extra $1$ is the variance of the new observation's own error. The confidence interval reflects only the error in estimating the mean, which goes to zero as $n$ grows, so its width approaches zero. The prediction interval does not shrink to zero, because the new observation's error does not depend on $n$. Both are narrowest at $x_0 = \bar{x}$, and the prediction interval is always the wider of the two, enclosing about 95% of new observations. With $p$ predictors, the term under the root is $1 + \mathbf{x}_0^T(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{x}_0$.

> [!example]- What are the 95% confidence interval for the mean response and the 95% prediction interval at $x_0$? {Example}
> A regression on $n = 12$ points has $\bar{x} = 5$, $S_{xx} = 40$ and $s = 3$, and its fitted value at $x_0 = 7$ is $\hat{y}_0 = 20$.
>
> > [!answer]-
> > - The $t$ value with 10 degrees of freedom is $t_{0.025,\,10} = 2.228$.
> > - For the mean, $\sqrt{1/12 + 4/40} = 0.428$, so the interval is $20 \pm 2.228(3)(0.428) = 20 \pm 2.86$.
> > - For a new observation, $\sqrt{1 + 1/12 + 4/40} = 1.088$, so the interval is $20 \pm 2.228(3)(1.088) = 20 \pm 7.27$.

> [!trap] Model uncertainty is left out
> The usual intervals take the model and its parameters as known, so real outcomes fall outside them more often than the nominal 5%. Check the residuals with a [[Correlogram|correlogram]] and a [[QQ Plot|QQ plot]] before relying on them.
