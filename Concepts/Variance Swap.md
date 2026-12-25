---
aliases:
  - Volatility Swap
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-b
  content_hash: sha256:177da8d7ea6893c1593d56b8d43092ae9e6cb8c24ac2e15b5128a4dfd3c280de
  sources:
    - "Demeterfi, Derman, Kamal and Zou, More Than You Ever Wanted to Know About Volatility Swaps (1999), definitions; section on the effect of jumps, equations 35 to 42; capped swaps, sha256:ad289770b42f89cd0046f1e20ae42e4ecc2f15c419e1cd2705576739f762223e — https://emanuelderman.com/wp-content/uploads/1999/02/gs-volatility_swaps.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Variance Swap.md
---
A **Variance Swap** is a [[Forward Contract|forward contract]] on the variance an asset's returns realize over a set period. One side pays the realized variance and the other a fixed amount agreed at the start, and nothing is paid until the end. The payoff to the buyer is

> $$N_{\text{var}}\left(\sigma_R^2 - K_{\text{var}}\right)$$

- $N_{\text{var}}$ is the notional, in dollars per unit of variance.
- $\sigma_R^2$ is the annualized realized variance.
- $K_{\text{var}}$ is the strike, set so that the contract has no value at the start.

The contract states how realized variance is measured. From $n$ daily log returns $R_i$, with the mean taken as zero, it is

> $$\sigma_R^2 = \frac{252}{n}\sum_{i=1}^{n} R_i^2$$

- $252$ is the number of trading days in a year.

An option's value depends on the asset price as well as on [[Volatility|volatility]], and a [[Delta Hedging|delta hedge]] removes the first only in part. A variance swap gives exposure to volatility alone.

> [!example]- What does the buyer of this variance swap receive if realized volatility is 26%, or 14%? {Example}
> The strike is $20^2$ and the notional is $\$2{,}500$ per volatility point squared.
>
> > [!answer]-
> > - At 26%, the payoff is $2{,}500(26^2 - 20^2) = 2{,}500(276) = \$690{,}000$.
> > - At 14%, it is $2{,}500(14^2 - 20^2) = 2{,}500(-204) = -\$510{,}000$, so the buyer pays.
> > - The same 6-point move gains more than it loses, because the payoff is convex in volatility.

## Volatility swap

A **volatility swap** pays on the realized volatility itself:

> $$N_{\text{vol}}\left(\sigma_R - K_{\text{vol}}\right)$$

- $N_{\text{vol}}$ is the notional in dollars per volatility point.

Near the strike, a variance swap with $N_{\text{var}} = N_{\text{vol}}/(2K_{\text{vol}})$ behaves like it. Away from the strike the variance swap always pays the buyer more, so the fair volatility strike is below the square root of the fair variance strike:

> $$K_{\text{vol}} < \sqrt{K_{\text{var}}}$$

The gap grows with the volatility of volatility. A variance swap can be copied with a fixed set of options. A volatility swap can't, and has to be hedged by trading as volatility changes, using a model of how volatility moves.

> [!example]- What would a volatility swap with a strike of 20% and a notional of $\$100{,}000$ a point have paid in the example above? {Example}
> - The notionals match, since $100{,}000/(2 \times 20) = 2{,}500$.
> - At 26%, it pays $100{,}000(6) = \$600{,}000$, against $\$690{,}000$ on the variance swap.
> - At 14%, it loses $\$600{,}000$, against $\$510{,}000$.
> - The variance swap is $\$90{,}000$ better in both cases, so its strike should be higher than $20^2$ if 20% is the fair volatility strike.

## The fair strike

If the asset price moves without jumps, holding a portfolio of out-of-the-money options and trading the asset against it pays the realized variance, whatever path volatility takes. With no dividends, the fair strike is the cost of that portfolio:

> $$K_{\text{var}} = \frac{2e^{rT}}{T}\left[\int_0^{F}\frac{P(K)}{K^2}\,dK + \int_F^{\infty}\frac{C(K)}{K^2}\,dK\right]$$

- $F$ is the forward price for time $T$, and $r$ is the risk-free rate.
- $P(K)$ and $C(K)$ are the prices of a put and a call with strike $K$.

Each option is weighted by $1/K^2$. Low-strike puts are expensive when there is a volatility skew, so $\sqrt{K_{\text{var}}}$ is then usually above the at-the-money implied volatility.

> [!example]- What fair strike do these three-month option prices give? {Example}
> The forward price is $100$ and $r = 4\%$. Strikes are $5$ apart, and the price at $100$ is that of the put or the call, which are equal.
>
> | Strike | 80 | 85 | 90 | 95 | 100 | 105 | 110 | 115 | 120 |
> | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
> | Price | 0.13 | 0.37 | 0.93 | 2.04 | 3.95 | 1.87 | 0.69 | 0.19 | 0.03 |
>
> > [!answer]-
> > - Each strike contributes $5 \times \text{price}/K^2$, for example $5(3.95)/100^2 = 0.001975$ at $100$.
> > - The nine contributions add to $0.005252$.
> > - $K_{\text{var}} = \frac{2e^{0.04(0.25)}}{0.25}(0.005252) = 0.04244$.
> > - The strike is quoted as $\sqrt{0.04244} = 20.6\%$. The options at $100$ have an implied volatility of 20%, and the puts below it have more.

## Uses

- An insurer that has sold guarantees on equity funds loses when realized volatility is high. Buying variance offsets part of that loss without a position in the index.
- A trader who forecasts volatility below the strike sells the swap, and earns the difference if the [[Volatility Forecasting|forecast]] is right.
- Equity funds are hurt by falling markets, when volatility tends to rise, so some buy variance as a hedge.

## Where the hedge fails

A price jump makes the options portfolio pay a little more or less than the realized variance. The leading term of the error grows with the cube of the jump. When realized variance is measured with log returns, a dealer who has sold the swap and holds the portfolio loses from a large fall and gains from a large rise. With simple returns the signs are reversed. Strikes far from the forward may not trade, so the portfolio misses variance realized out there. Some contracts cap the realized variance to limit the seller's loss.

> [!trap] Taking the square root of the payoff
> The payoff is on the difference of squares. At a strike of 20% and a realized volatility of 26%, it is $26^2 - 20^2 = 276$ points squared, not $6^2 = 36$.
