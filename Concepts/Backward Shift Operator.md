---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:409329188b1de54bef2bb85e956095850b081752665458757325804e78595ab1
  sources:
    - "White Noise and Random Walks - Part 1 – BYU-Idaho Time Series, backward shift operator, definition and properties (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:d869ecc6d09a6de21c160eca2715e54f1af5b3c23ae40aacf268cc06e857e7f0 — https://byuistats.github.io/timeseries/chapter_4_lesson_1.html"
    - "Autoregressive Moving Average (ARMA) Models – BYU-Idaho Time Series, ARMA in operator form; roots greater than 1 in absolute value (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:4bb7a86c62bb1bcb9a875270bd2c488b5c4384532c8c36f2ce5fc564b649cc1a — https://byuistats.github.io/timeseries/chapter_6_lesson_2.html"
    - "Introduction to Non-stationary Models and Differencing – BYU-Idaho Time Series, ARIMA in operator form (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:bfeab49cbef462eb4d183a1e77b3b0874dd7f735921661b7822809acc7fd7259 — https://byuistats.github.io/timeseries/chapter_7_lesson_1.html"
    - "Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, p.122 eq. 6.2: MA(q) in B, sha256:f4dcd2cfc8e8414d9ef6445c8a00d2454b7f86dbdc935858c896b2bb59d7dba8 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_6"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Backward Shift Operator.md
---

The **Backward Shift Operator** $\mathbf{B}$ is the operator that maps each value of a [[Time Series|time series]] to the value one period earlier, $\mathbf{B}x_t = x_{t-1}$. Applied $k$ times, it is

> $$\mathbf{B}^k x_t = x_{t-k}$$

$\mathbf{B}$ is linear, it leaves a constant unchanged, and its powers add, $\mathbf{B}^j\mathbf{B}^k = \mathbf{B}^{j+k}$. Polynomials in $\mathbf{B}$ therefore multiply like ordinary polynomials. The first [[Differencing|difference]] is $\nabla = 1 - \mathbf{B}$.

> [!example]- What is $(1 - 0.5\mathbf{B})(1 - \mathbf{B})x_t$ written out in terms of $x_t$? {Example}
> - The polynomials multiply to $1 - 1.5\mathbf{B} + 0.5\mathbf{B}^2$.
> - Applied to $x_t$, this is $x_t - 1.5x_{t-1} + 0.5x_{t-2}$.

## An ARMA model in operator form

An [[ARIMA|ARMA]]($p$, $q$) model is written in $\mathbf{B}$ by moving every autoregressive term to the left side:

> $$\alpha(\mathbf{B})\,x_t = \beta(\mathbf{B})\,w_t$$

- $\alpha(\mathbf{B}) = 1 - \alpha_1\mathbf{B} - \cdots - \alpha_p\mathbf{B}^p$ is the [[Autoregressive Model|autoregressive]] polynomial.
- $\beta(\mathbf{B}) = 1 + \beta_1\mathbf{B} + \cdots + \beta_q\mathbf{B}^q$ is the [[Moving Average Model|moving average]] polynomial.
- $\{w_t\}$ is [[White Noise|white noise]].

> [!example]- A model is $x_t = 1.5x_{t-1} - 0.5x_{t-2} + w_t - 0.3w_{t-1}$. What are its polynomials in $\mathbf{B}$? {Example}
> - Moving the autoregressive terms to the left gives $x_t - 1.5x_{t-1} + 0.5x_{t-2} = w_t - 0.3w_{t-1}$.
> - The autoregressive polynomial is $\alpha(\mathbf{B}) = 1 - 1.5\mathbf{B} + 0.5\mathbf{B}^2$.
> - The moving average polynomial is $\beta(\mathbf{B}) = 1 - 0.3\mathbf{B}$.

## Stationarity and invertibility

Treating $\mathbf{B}$ as a number, the model is [[Stationarity|stationary]] when every root of $\alpha(\mathbf{B}) = 0$ is greater than 1 in absolute value. The same test on $\beta(\mathbf{B}) = 0$ checks invertibility. A factor $1 - c\mathbf{B}$ has the root $1/c$, and a factor $1 - \mathbf{B}$, with the root 1, is a unit root that one difference removes.

> [!example]- Is $(1 - 1.5\mathbf{B} + 0.5\mathbf{B}^2)\,x_t = (1 - 0.3\mathbf{B})\,w_t$ stationary and invertible, and what model is it? {Example}
> - The autoregressive polynomial factors as $(1 - 0.5\mathbf{B})(1 - \mathbf{B})$, with roots $2$ and $1$.
> - The root at $1$ is a unit root, so the series is not stationary. Its first difference satisfies $(1 - 0.5\mathbf{B})\nabla x_t = (1 - 0.3\mathbf{B})w_t$.
> - The remaining root $2$ is greater than 1, so the differences are stationary.
> - The moving average root is $1/0.3 = 3.33$, greater than 1, so the model is invertible.
> - The model is ARIMA$(1, 1, 1)$.

## Forecasting from operator form

To forecast, the operator form is expanded back into an equation for $x_t$, shifted forward, and each future white noise term is set to zero.

> [!example]- A series follows $(1 - 0.6\mathbf{B})(1 - \mathbf{B})\,x_t = (1 + 0.3\mathbf{B})\,w_t$, with $x_t = 120$, $x_{t-1} = 115$ and the latest residual $2$. What is the forecast of $x_{t+1}$? {Example}
> - The left side expands to $1 - 1.6\mathbf{B} + 0.6\mathbf{B}^2$, so $x_t = 1.6x_{t-1} - 0.6x_{t-2} + w_t + 0.3w_{t-1}$.
> - Shifted forward one period, with $w_{t+1}$ set to zero, the forecast is $1.6(120) - 0.6(115) + 0.3(2)$.
> - That is $192 - 69 + 0.6 = 123.6$.
