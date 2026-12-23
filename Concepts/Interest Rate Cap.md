---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0cc393b3313797a891d485ec88d527027a9a63ab7f8e6656b6aeb0a8963217a3
  sources:
    - "Haugh, Market Models lecture notes (Columbia, 2010), equation (3), p. 2, sha256:659cf486dc8fcd226c99d8f660388362cee0baa0e7f89728ebfe08a55d856a54 — https://www.columbia.edu/~mh2078/market_models.pdf"
    - "Lesniewski, Interest Rate and Credit Models, Lecture 5 (Baruch, 2019), pp. 6-7, 25-26 and 73, equations (10) and (11), sha256:ed1cd78c926fef0e6d002d2fedfb47b3d4bbd9d984e35ed726d12cf772e7e99b — https://mfe.baruch.cuny.edu/wp-content/uploads/2019/12/IRC_Lecture5_2019.pdf"
    - "Mahler and Ruckdeschel, arXiv 2606.20420, equation (23) p. 12 and Appendix A.1.3 pp. 33-34, sha256:3ed1a9e247a5d4251ef3d936ae12586cca7446c089897ae17be6863310cb77d5 — https://arxiv.org/pdf/2606.20420"
    - "NAIC Capital Markets Bureau, Developments in the Derivatives Markets with Respect to Hedging Costs and Practices in the U.S. Insurance Industry, pp. 3-4, surrenders, caps, floors and swaptions, sha256:d7522f61115d387ae3f2543ff03c339e7d7a97c04350e5d7e4ffd42c0aa9ae48 — https://content.naic.org/sites/default/files/naic_archive/1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Interest Rate Cap.md
---

An **Interest Rate Cap** is a contract that pays its holder whenever a floating interest rate is above a fixed level, the **cap rate**. It is a series of options called **caplets**, one for each period. The caplet for a period pays, at the end of the period,

> $$L\,\tau\,\max(R - K,\ 0)$$

- $L$ is the notional amount.
- $\tau$ is the length of the period in years.
- $R$ is the floating rate for the period, set at its start.
- $K$ is the cap rate.

Each caplet is a [[Call Option|call]] on an interest rate. Each is exercised or not on its own, whatever happens in the other periods.

> [!example]- What does this borrower pay each year with the cap? {Example}
> A firm has a $\$10$ million loan at the floating rate, with annual payments, and buys a cap at $K = 4.5\%$. The floating rate is $3.8\%$, $5.0\%$ and $6.1\%$ in the three years.
>
> > [!answer]-
> > | Year | Loan interest | Cap pays | Net interest | Net rate |
> > | ---: | ---: | ---: | ---: | ---: |
> > | 1 | 380,000 | 0 | 380,000 | 3.8% |
> > | 2 | 500,000 | 50,000 | 450,000 | 4.5% |
> > | 3 | 610,000 | 160,000 | 450,000 | 4.5% |
> >
> > - The rate never goes above $4.5\%$, and the firm still gains when rates fall. The premium for the cap comes on top.

## Pricing with Black's model

The market prices each caplet with Black's model, which treats the [[Forward Rate|forward rate]] for its period as lognormal. The caplet for the period from $t$ to $t + \tau$ is worth

> $$L\,\tau\,P(0, t + \tau)\left[F\,N(d_1) - K\,N(d_2)\right]$$

where

> $$d_1 = \frac{\ln(F/K) + \sigma^2t/2}{\sigma\sqrt{t}}, \qquad d_2 = d_1 - \sigma\sqrt{t}$$

- $F$ is the forward rate today for the period.
- $P(0, t + \tau)$ is the price today of a zero-coupon bond that pays $1$ at the end of the period.
- $\sigma$ is the volatility of the forward rate.
- $N$ is the standard normal distribution function.

The rate is known at $t$ but paid for at $t + \tau$, so the option runs for $t$ years while the payment is discounted for $t + \tau$. The value of the cap is the sum of its caplets. A cap is usually quoted by the one volatility that, used for every caplet, gives its price.

> [!example]- What is this cap worth? {Example}
> A cap on $\$10$ million has $K = 4.5\%$ and covers the second and third years, with annual payments. The volatility is $20\%$. Zero-coupon bonds paying $1$ in one, two and three years cost $0.960$, $0.919$ and $0.877$.
>
> > [!answer]-
> > - The forward rates are $0.960/0.919 - 1 = 4.461\%$ and $0.919/0.877 - 1 = 4.789\%$.
> > - Year 2 is set at $t = 1$, with $d_1 = 0.0569$ and $d_2 = -0.1431$. The caplet is worth $10^7(0.919)(0.0033793) = \$31{,}056$.
> > - Year 3 is set at $t = 2$, with $d_1 = 0.3615$ and $d_2 = 0.0787$. The caplet is worth $10^7(0.877)(0.0067938) = \$59{,}581$.
> > - The cap is worth $\$90{,}637$, about $0.91\%$ of the notional.

## Cap, floor and swap

A cap less an [[Interest Rate Floor|interest rate floor]] with the same strike and dates pays $L\,\tau\,(R - K)$ in every period. That is the payment on a [[Swap|swap]] that pays fixed at $K$, so

> $$\text{Cap} - \text{Floor} = \text{Pay-fixed swap}$$

If $K$ is the swap rate, the swap is worth zero, and the cap and the floor cost the same.

Buying a cap and selling a floor at a lower strike is an **interest rate collar**. The borrower's rate stays between the two strikes, and the floor's premium pays for some or all of the cap.

## Who uses caps

- A borrower at a floating rate limits its cost, as above. A pay-fixed swap also removes the risk of a rise, but gives up the gain when rates fall.
- An insurer whose policyholders [[Lapse|lapse]] when rates rise can buy a cap. It pays out when the insurer has to sell bonds at a loss or credit more.

> [!trap] A cap isn't a payer swaption
> A cap is many options on single periods, and a payer [[Swaption|swaption]] is one option on the whole swap. With the same strike, dates and notional, the cap is worth at least as much.
