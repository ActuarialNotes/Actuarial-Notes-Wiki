---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:778cbe3dae31ccc5a6aa6a54bb5330fa6731365b69a8351ce95e9eef56d116e5
  sources:
    - "Madan, Carr and Chang, The Variance Gamma Process and Option Pricing (1998), sha256:6bc56ca586e9367325ae8cbefe4404a9ce1829bd67e4b1511083e9cb9e570e40 — https://engineering.nyu.edu/sites/default/files/2018-09/CarrEuropeanFinReview1998.pdf"
    - "Haugh, The Black-Scholes Model, sha256:a84225df571d081f2eb2079d8e1160d51af50c72e4fd2c52f5073ac39d6884bb — http://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Variance Gamma Model.md
---

The **Variance Gamma Model** is an option pricing model in which the log price follows a Brownian motion run on a random clock. The clock speeds up when a lot of trading and news arrives and slows down when little does. Over $t$ years the log price moves by

> $$X_t = \theta\,G_t + \sigma\,W(G_t)$$

- $G_t$ is the time shown by the random clock, which has a gamma distribution with mean $t$ and variance $\nu t$.
- $W$ is a standard Brownian motion.
- $\sigma$ is the volatility for each unit of clock time.
- $\theta$ is the drift for each unit of clock time.
- $\nu$ is the variance of the clock over one year.

The stock price under the risk-neutral measure is then

> $$S_t = S_0\,e^{(r + \omega)t + X_t}, \qquad \omega = \frac{1}{\nu}\ln\left(1 - \theta\nu - \tfrac12\sigma^2\nu\right)$$

- $\omega$ is the correction that makes the stock's expected return equal the risk-free rate $r$.

> [!example]- What correction does the model need, and how volatile is the stock? {Example}
> Take $\sigma = 0.12$, $\theta = -0.14$ and $\nu = 0.17$.
>
> > [!answer]-
> > - $1 - \theta\nu - \tfrac12\sigma^2\nu = 1 + 0.0238 - 0.001224 = 1.022576$.
> > - $\omega = \ln(1.022576)/0.17 = 0.1313$.
> > - The variance of the log return over a year is $\sigma^2 + \nu\theta^2 = 0.0144 + 0.003332 = 0.017732$.
> > - The volatility is 13.3% a year, a little more than $\sigma$, because the clock is random too.

## Skewness and kurtosis

The [[Black-Scholes Model|Black-Scholes model]] has one parameter for risk. The two extra parameters here control the shape of the returns:

| Parameter | What it controls | Effect on the [[Volatility Smile\|smile]] |
| :--- | :--- | :--- |
| $\sigma$ | Overall volatility | Raises or lowers the whole curve |
| $\theta$ | Skewness, with the same sign as $\theta$ | A negative $\theta$ slopes the curve down |
| $\nu$ | Kurtosis, so how fat the tails are | A larger $\nu$ raises both ends |

As $\nu$ goes to zero the clock becomes steady and the model becomes Black-Scholes. When $\theta = 0$ the kurtosis of the return over $t$ years is

> $$\text{Kurtosis} = 3\left(1 + \frac{\nu}{t}\right)$$

> [!example]- How fast do the fat tails fade as the horizon grows? {Example}
> - With $\nu = 0.17$ and $\theta = 0$, the kurtosis over a month is $3(1 + 0.17 \times 12) = 9.12$.
> - Over a year it is $3(1.17) = 3.51$.
> - A normal distribution has 3, so the model gives a strong smile at short expiries and a weak one at long expiries.

Madan, Carr and Chang fitted the model to options on S&P 500 futures. The returns implied by option prices were negatively skewed with fat tails, while the index's past returns showed fat tails but no clear skew.

## Pricing options

Given the clock's reading, the log price is normal, so an option's price is a Black-Scholes price. The model's price is the average of those prices over the gamma distribution. There is a closed form in special functions, and in practice prices are found by numerical integration or a Fourier transform.

## Compared with other models of the smile

The price moves only by jumps, and there are infinitely many small ones in any period. This differs from [[Jump Diffusion|jump diffusion]], where a few large jumps are added to a continuous path.

- It fits steep short-term smiles with three parameters.
- The moves on separate days are independent, so it has no [[Stochastic Volatility|stochastic volatility]]. Its smile flattens too fast as the expiry lengthens.
- Jumps can't be hedged with the stock alone, so a hedge leaves some risk.

> [!trap] Leaving out ω
> $\theta$ is the drift of the log price on the random clock, not the stock's expected return. Without $\omega$ the model misprices the stock itself.
