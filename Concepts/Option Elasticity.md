---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:0eb3abb8ccd18f60c53383327f08e6b87045d8f785da9f445eb49b55884e18b0
  sources:
    - "McDonald, erratum to page 395 of Derivatives Markets, https://www.kellogg.northwestern.edu/faculty/mcdonald/htm/erratum395.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Option Elasticity.md
---

An **Option Elasticity** is the percentage change in the price of an option when the price of the underlying asset changes by 1%. It is

> $$\Omega = \frac{S\,\Delta}{V}$$

- $S$ is the price of the underlying asset.
- $\Delta$ is the option's delta, the change in its price for a change of 1 in $S$ ([[Option Greeks]]).
- $V$ is the price of the option.

For a call, $\Omega \ge 1$. For a put, $\Omega \le 0$. An option far out of the money has the largest elasticity in size, because its price is small.

> [!example]- What are the elasticities of this call and this put? {Example}
> The share price is $\$60$. The call costs $\$5.63$ and has a delta of $0.579$. The put costs $\$4.45$ and has a delta of $-0.421$.
>
> - The call's elasticity is $60(0.579)/5.63 = 6.17$. If the share rises by $1\%$, the call gains about $6.2\%$.
> - The put's elasticity is $60(-0.421)/4.45 = -5.68$. It loses about $5.7\%$.

> [!idea] The idea
> Buying a call is like buying shares with borrowed money, so its percentage gains and losses are larger than the share's.

## Volatility of an option

Over a short period the option's return is about $\Omega$ times the return on the asset, so its volatility is

> $$\sigma_V = |\Omega|\,\sigma$$

- $\sigma$ is the volatility of the underlying asset.

> [!example]- How volatile are the call and the put above if the share's volatility is $30\%$? {Example}
> - The call's volatility is $6.17 \times 30\% = 185\%$.
> - The put's volatility is $5.68 \times 30\% = 170\%$.

## Risk premium and Sharpe ratio of an option

The option also earns $\Omega$ times the risk premium of the asset:

> $$\gamma - r = \Omega\,(\alpha - r)$$

- $\gamma$ is the expected return on the option.
- $\alpha$ is the expected return on the asset, with any dividends included.
- $r$ is the risk-free rate.

Dividing the premium by the volatility gives the option's **Sharpe ratio**. For a call it is

> $$\frac{\gamma - r}{\sigma_V} = \frac{\Omega(\alpha - r)}{\Omega\,\sigma} = \frac{\alpha - r}{\sigma}$$

A call therefore has the same Sharpe ratio as its asset. A put has the same number with the opposite sign, because $\Omega$ is negative and $|\Omega|$ isn't.

> [!example]- What are the expected returns and Sharpe ratios of the call and the put above? {Example}
> The share has an expected return of $10\%$ and pays no dividends. The risk-free rate is $4\%$.
>
> > [!answer]-
> > - The call's premium is $6.17(10\% - 4\%) = 37.0\%$, so its expected return is $41.0\%$ a year.
> > - The put's premium is $-5.68(6\%) = -34.1\%$, so its expected return is $-30.1\%$ a year.
> > - The Sharpe ratio is $0.06/0.30 = 0.2$ for the share and the call, and $-0.2$ for the put.
> > - A holder accepts a negative expected return on the put because it pays when the share falls, as insurance does.

The same scaling gives an option's beta, $\Omega$ times the beta of its asset.

## Elasticity of a portfolio

For a portfolio of positions on the same asset, the elasticity is the weighted average of their elasticities:

> $$\Omega_{\Pi} = \sum_i w_i\,\Omega_i = \frac{S\,\Delta_{\Pi}}{\Pi}$$

- $w_i$ is the fraction of the portfolio's value in position $i$.
- $\Pi$ is the value of the portfolio, and $\Delta_{\Pi}$ is its delta.

The asset itself has an elasticity of 1, and cash has an elasticity of 0.

> [!example]- What is the risk premium of 100 shares protected by 100 of the puts above? {Example}
> - The portfolio is worth $100(60) + 100(4.45) = \$6{,}445$.
> - Its delta is $100(1 - 0.421) = 57.9$.
> - Its elasticity is $60(57.9)/6{,}445 = 0.54$.
> - Its premium is $0.54(6\%) = 3.2\%$, compared with $6\%$ on the shares alone.

> [!trap] Using today's elasticity over a long period
> Elasticity changes whenever the price of the asset changes and as time passes. The formulas hold for a short period, so 41% is not the return to expect from holding the call to expiry.
