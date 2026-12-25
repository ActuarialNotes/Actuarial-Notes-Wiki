---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:cab39fc8b056062224da5874268c3dabbe10581c37f37f119c8af71c0e69c105
  sources:
    - "Gatheral and Jacquier, Arbitrage-free SVI volatility surfaces, sha256:d4f938b8b988dbd594160a791df5ef5dd9a1740287f26f6f8034258e3c21c7cc — https://arxiv.org/pdf/1204.0646"
    - "Haugh, The Black-Scholes Model, sha256:a84225df571d081f2eb2079d8e1160d51af50c72e4fd2c52f5073ac39d6884bb — http://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf"
    - "Malz, Federal Reserve Bank of New York Staff Report 677, sha256:a25e1c0d5f0840bb30f4bb960577851cf483c431179865d5612f83a292d3d35a — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr677.pdf"
    - "Brigo, The general mixture-diffusion SDE and its relationship with an uncertain-volatility option model, section 3, sha256:dc078f769dfd71d6040f81e51457998e84f6d084dc5deb04ab6bfb2cdfcf4b2b — https://arxiv.org/pdf/0812.4052"
    - "Brigo, Pisani and Rapisarda, The Multivariate Mixture Dynamics Model: Shifted dynamics and correlation skew, section 2, sha256:9bea7132f25100a3ba501db187806039cf98649ba6f16e65a5be75b33f096d3d — https://arxiv.org/pdf/1512.04741"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Volatility Surface.md
---

A **Volatility Surface** is the implied volatility of an asset's options shown as a function of both strike and expiry. Each point is the $\sigma$ that makes the [[Black-Scholes Model|Black-Scholes]] price equal the market price of the option at that strike and expiry. A slice at one expiry is a [[Volatility Smile|volatility smile]].

The market quotes only some strikes and expiries. The surface fills in the rest, so that other options can be priced and hedged consistently. It is usually drawn in terms of **total variance**:

> $$w(k,T) = \sigma_{\text{imp}}(k,T)^2\,T, \qquad k = \ln\frac{K}{F_T}$$

- $T$ is the time to expiry.
- $K$ is the strike and $F_T$ the forward price for that expiry, so $k = 0$ is at the money.

## Conditions for no arbitrage

A fitted surface must not offer free money. There are two conditions:

- **Between expiries.** At a fixed $k$, total variance can't fall as $T$ increases. Otherwise the option with more time would be worth too little, which is a calendar spread arbitrage.
- **Between strikes.** The risk-neutral density at each expiry can't be negative. For call prices this means that a [[Butterfly Spread|butterfly spread]] never costs less than zero:

> $$C(K-h) - 2C(K) + C(K+h) \ge 0$$

- $C(K)$ is the price of a call with strike $K$ and $h$ is the gap between strikes.

> [!example]- Can these two at-the-money quotes both be right? {Example}
> - The six-month implied volatility is 25% and the one-year volatility is 17%.
> - Total variance is $0.25^2 \times 0.5 = 0.0313$ at six months and $0.17^2 \times 1 = 0.0289$ at one year.
> - It falls, so a trader could sell the six-month option, buy the one-year one and lock in a profit.
> - The one-year volatility has to be at least $\sqrt{0.03125} = 17.7\%$.

> [!example]- Is there an arbitrage in these three call prices? {Example}
> - Calls with strikes 95, 100 and 105 cost 9.0, 6.3 and 3.5.
> - The butterfly costs $9.0 - 2(6.3) + 3.5 = -0.1$.
> - A trader is paid 0.1 to hold a position that can never lose, so the prices can't stand together.

## Ways to fit a surface

| Approach | How it works | Main difficulty |
| :--- | :--- | :--- |
| Interpolation | Joins the quotes with straight lines or splines, in volatility or total variance | Can break the no-arbitrage conditions between quotes, and says little beyond them |
| A formula for each smile | Fits a curve such as SVI to one expiry at a time | The slices may cross between expiries |
| A pricing model | Fits [[Local Volatility\|local volatility]], [[Stochastic Volatility\|stochastic volatility]] or [[Jump Diffusion\|jump diffusion]] to all the quotes | Free of arbitrage by design, but a model with few parameters misses some prices |

The stochastic volatility inspired (SVI) formula for one expiry is

> $$w(k) = a + b\left[\rho(k - m) + \sqrt{(k - m)^2 + s^2}\,\right]$$

- $a$ sets the general level and $b$ the steepness of the two sides.
- $\rho$, between −1 and 1, tilts the curve.
- $m$ moves it left or right, and $s$ rounds the bottom.

> [!example]- What smile does this SVI curve give at one year? {Example}
> The parameters are $a = 0.02$, $b = 0.10$, $\rho = -0.6$, $m = 0$ and $s = 0.2$.
>
> > [!answer]-
> > - At $k = 0$, $w = 0.02 + 0.10(0.2) = 0.04$, a volatility of 20.0%.
> > - At $k = -0.2$, $w = 0.02 + 0.10(0.12 + 0.28284) = 0.0603$, a volatility of 24.6%.
> > - At $k = 0.2$, $w = 0.02 + 0.10(-0.12 + 0.28284) = 0.0363$, a volatility of 19.0%.
> > - The negative $\rho$ gives the downward slope seen in equity index options.

## Mixtures of lognormals

A [[Mixture Distribution|mixture]] model gives a smile with very little work. The stock price at expiry is lognormal with volatility $\sigma_i$ with probability $\lambda_i$, and every component has the same forward price. An option's price is then a weighted average of Black-Scholes prices:

> $$C = \sum_i \lambda_i\,C_{BS}(\sigma_i)$$

- The weights $\lambda_i$ are positive and add to 1.

> [!example]- What smile does a mixture of a calm and a stormy year give? {Example}
> The stock and its forward price are 100 for one year. The volatility is 15% with probability 0.75 and 35% with probability 0.25.
>
> > [!answer]-
> > - At a strike of 80 the call is worth $0.75(20.40) + 0.25(24.92) = 21.53$, an implied volatility of 21.7%.
> > - At 100 it is worth $0.75(5.98) + 0.25(13.89) = 7.96$, or 20.0%.
> > - At 120 it is worth $0.75(0.89) + 0.25(7.28) = 2.49$, or 21.2%.
> > - The smile is lowest near the forward price and rises on both sides. Components with different forward prices are needed for a slope.

Such a mixture can't allow arbitrage at one expiry, because its density is never negative. It says nothing by itself about how the price moves on the way to expiry.

## Practical issues

- **Data.** Quotes far from the money are stale or have wide spreads. Out-of-the-money puts and calls are normally used, because they trade most.
- **Weights.** A fit has to give more weight to the liquid quotes, for example in proportion to vega.
- **Forward and dividends.** The forward price for each expiry has to be found first, usually from put-call parity. An error in it shows up as a false difference between puts and calls.
- **Extrapolation.** Beyond the last strike and the last expiry the surface is a judgment. Long guarantees of an insurer often lie there.
- **Stability.** Parameters that jump from day to day make hedges trade for no reason.

## Hedge ratio under a smile

The Black-Scholes delta assumes that an option's implied volatility stays the same when the stock moves. If the volatility moves with the stock price $S$, the hedge ratio of a call is

> $$\Delta = \Delta_{BS} + \text{Vega} \times \frac{\partial \sigma_{\text{imp}}}{\partial S}$$

- $\Delta_{BS} = N(d_1)$ and Vega are taken at the option's own implied volatility.
- $\partial \sigma_{\text{imp}}/\partial S$ is how the volatility of this option changes when the stock moves by 1.

> [!example]- What is the hedge ratio if implied volatility falls 0.2 points for each dollar the stock rises? {Example}
> A six-month call has $S = K = 100$, $r = 3\%$ and an implied volatility of 20%.
>
> > [!answer]-
> > - $d_1 = 0.1768$, so $\Delta_{BS} = 0.570$. Vega is $100\,n(0.1768)\sqrt{0.5} = 27.77$.
> > - $\Delta = 0.570 + 27.77(-0.002) = 0.515$.
> > - The hedge holds fewer shares, because a rise in the stock also lowers the volatility and takes back part of the call's gain.

The answer depends on how the smile moves with the stock:

| Rule | What stays fixed | With a smile that slopes down |
| :--- | :--- | :--- |
| Sticky strike | The volatility at each strike | $\Delta = \Delta_{BS}$ |
| Sticky delta, or floating smile | The volatility at each moneyness $K/S$ | The smile moves with the stock, so $\Delta > \Delta_{BS}$ |
| [[Local Volatility#How the smile moves\|Local volatility]] | The local volatility at each price and date | Volatility falls as the stock rises, so $\Delta < \Delta_{BS}$ |

> [!trap] Trusting a perfect fit
> Two models can match every quote today and still give different hedge ratios and different prices for exotic options, because they imply different futures for the smile.
