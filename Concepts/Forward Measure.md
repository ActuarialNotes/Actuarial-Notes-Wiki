---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e475c27488d30a52b9ff0b1e80ca8437adba3ac0eda14ffa8e2dc79d383476e5
  sources:
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 16, Definition 16.1, Propositions 16.4, 16.5 and 16.7, sha256:71475a521fdd89bc4e00b909e3dc192ec927326b4e80966fdffa1cc2b021618c — https://personal.ntu.edu.sg/nprivault/MA5182/change-of-numeraire-forward-measures.pdf"
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 19, Propositions 19.1 and 19.2, equations (19.1)-(19.10), pp.696-698, sha256:5aa21c9327bc877bc35b42c7b9984cbccde867dd79ccfdd0088377917be6491d — https://personal.ntu.edu.sg/nprivault/MA5182/pricing-interest-rate-derivatives.pdf"
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 17, equations (17.1)-(17.3) and (17.30), sha256:3ff44894bcc442a707b359681391a7bccbec41a3a56236e49d1f248bae550cf4 — https://personal.ntu.edu.sg/nprivault/MA5182/short-rates-bond-pricing.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Forward Measure.md
---

The **Forward Measure** for maturity $T$, written $\mathbb{Q}^T$, is the probability measure under which the price of every traded asset with no income, divided by the price of the zero-coupon bond maturing at $T$, is a [[Martingale|martingale]]. It takes the discounting outside the expectation when interest rates are random. For a payoff $V_T$ at time $T$, with no payments before then,

> $$V_t = P(t, T)\,E_t^{\mathbb{Q}^T}\left[V_T\right]$$

- $P(t, T)$ is the price at time $t$ of a zero-coupon bond paying $\$1$ at $T$.
- $E_t^{\mathbb{Q}^T}$ is the expectation under the forward measure, given what is known at $t$.

Under the usual [[Risk-Neutral Valuation|risk-neutral measure]] $\mathbb{Q}$, the same price is $E_t^{\mathbb{Q}}\left[e^{-\int_t^T r_s\,ds}V_T\right]$. That needs the joint distribution of the payoff and the discount factor. The forward measure needs only the distribution of the payoff. It is the case of a [[Numeraire|numeraire]] equal to the bond $P(t, T)$, and the Numeraire page applies it to options on bonds.

> [!idea] The idea
> The forward price of an asset for delivery at $T$ is its expected price under $\mathbb{Q}^T$.

## The change of measure

The density that turns $\mathbb{Q}$ into $\mathbb{Q}^T$ is

> $$\frac{d\mathbb{Q}^T}{d\mathbb{Q}} = \frac{e^{-\int_0^T r_s\,ds}}{P(0, T)}$$

- $r_s$ is the short rate at time $s$.

It gives more weight to paths on which interest rates are low. If interest rates are not random, the density equals $1$ and the two measures are the same.

Suppose the bond price follows $dP/P = r_t\,dt + \sigma_P\,dW_t$ under $\mathbb{Q}$. Then a standard Brownian motion under $\mathbb{Q}^T$ is given by

> $$dW_t^T = dW_t - \sigma_P\,dt$$

- $\sigma_P$ is the volatility of the $T$-maturity bond, with its sign.

[[Girsanov's Theorem|Girsanov's theorem]] justifies this step, provided the density above is a true martingale. It is when $\sigma_P$ is a bounded function of time, as in the Vasicek model.

## The Vasicek model

Suppose the short rate follows $dr_t = a(b - r_t)\,dt + \sigma\,dW_t$ under $\mathbb{Q}$. The bond's volatility is then $-\sigma B(t, T)$, where

> $$B(t, T) = \frac{1 - e^{-a(T - t)}}{a}$$

- $a$ is the speed of mean reversion, $b$ the long-run mean and $\sigma$ the volatility of the rate.

Under $\mathbb{Q}^T$ the short rate has the same volatility and a lower drift:

> $$dr_t = \left[a(b - r_t) - \sigma^2B(t, T)\right]dt + \sigma\,dW_t^T$$

> [!example]- What is a claim that pays \$1 million times the short rate in five years worth? {Example}
> Under $\mathbb{Q}$ the short rate is Vasicek with $a = 0.3$, $b = 5\%$, $\sigma = 2\%$ and $r_0 = 3\%$. The five-year zero-coupon bond price is $P(0, 5) = 0.8228$.
>
> > [!answer]-
> > - Under $\mathbb{Q}$ the mean of $r_5$ is $0.05 + (0.03 - 0.05)e^{-1.5} = 4.5537\%$.
> > - Under $\mathbb{Q}^5$ the lower drift reduces that mean by $\tfrac12\sigma^2B(0, 5)^2$.
> > - $B(0, 5) = (1 - e^{-1.5})/0.3 = 2.5896$, so the reduction is $0.5(0.0004)(2.5896^2) = 0.1341\%$.
> > - The mean under $\mathbb{Q}^5$ is $4.4196\%$.
> > - The claim is worth $1{,}000{,}000 \times 0.8228 \times 0.044196 = \$36{,}360$, to the nearest ten dollars.
> > - Multiplying the bond price by the mean under $\mathbb{Q}$ gives $\$37{,}470$, which is too high.

The claim is worth less than that second figure because the rate is high on the paths where discounting is heaviest.

> [!trap] Using one forward measure for every payment
> Each maturity has its own forward measure. A payment at $T_1$ and a payment at $T_2$ need $\mathbb{Q}^{T_1}$ and $\mathbb{Q}^{T_2}$.
