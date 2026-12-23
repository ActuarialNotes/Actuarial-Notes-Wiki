---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:aec10ca76f0f6bcc93fb63670df41eb817086d1307430d40e50c23759e7c80b7
  sources:
    - "Lesniewski, Interest Rate and Credit Models, Lecture 5 (Baruch, 2019), pp. 6-7, 20 and 26, equations (7) and (12), sha256:ed1cd78c926fef0e6d002d2fedfb47b3d4bbd9d984e35ed726d12cf772e7e99b — https://mfe.baruch.cuny.edu/wp-content/uploads/2019/12/IRC_Lecture5_2019.pdf"
    - "Mahler and Ruckdeschel, arXiv 2606.20420, equation (23) p. 12 and Appendix A.1.3 pp. 33-34, sha256:3ed1a9e247a5d4251ef3d936ae12586cca7446c089897ae17be6863310cb77d5 — https://arxiv.org/pdf/2606.20420"
    - "American Council of Life Insurers, letter to the CFTC and SEC, file S7-39-10 (2011), p. 3, uses of floors, sha256:11dd63cf48336897954cfc75104b9b01114824018510bb0552b63ed386e786fb — https://www.sec.gov/comments/s7-39-10/s73910-73.pdf"
    - "NAIC Capital Markets Bureau, Developments in the Derivatives Markets with Respect to Hedging Costs and Practices in the U.S. Insurance Industry, pp. 3-4, surrenders, caps, floors and swaptions, sha256:d7522f61115d387ae3f2543ff03c339e7d7a97c04350e5d7e4ffd42c0aa9ae48 — https://content.naic.org/sites/default/files/naic_archive/1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Interest Rate Floor.md
---

An **Interest Rate Floor** is a contract that pays its holder whenever a floating interest rate is below a fixed level, the **floor rate**. It is a series of options called **floorlets**, one for each period. The floorlet for a period pays, at the end of the period,

> $$L\,\tau\,\max(K - R,\ 0)$$

- $L$ is the notional amount.
- $\tau$ is the length of the period in years.
- $K$ is the floor rate.
- $R$ is the floating rate for the period, set at its start.

Each floorlet is a [[Put Option|put]] on an interest rate. It is also like a call on a bond, because bond prices rise when rates fall.

> [!example]- What does this insurer earn each year with the floor? {Example}
> An insurer holds $\$50$ million of floating-rate notes and guarantees its policyholders $3\%$. It buys a floor at $K = 3\%$, with annual payments. The floating rate is $3.6\%$, $2.4\%$ and $1.5\%$ in the three years.
>
> > [!answer]-
> > | Year | Note interest | Floor pays | Total | Rate earned |
> > | ---: | ---: | ---: | ---: | ---: |
> > | 1 | 1,800,000 | 0 | 1,800,000 | 3.6% |
> > | 2 | 1,200,000 | 300,000 | 1,500,000 | 3.0% |
> > | 3 | 750,000 | 750,000 | 1,500,000 | 3.0% |
> >
> > - The notes and the floor together always earn enough to cover the guarantee, before the cost of the floor.

## Pricing with Black's model

A floorlet is priced like a caplet, with the put form of Black's formula. The floorlet for the period from $t$ to $t + \tau$ is worth

> $$L\,\tau\,P(0, t + \tau)\left[K\,N(-d_2) - F\,N(-d_1)\right]$$

- $F$ is the [[Forward Rate|forward rate]] today for the period.
- $P(0, t + \tau)$ is the price today of a zero-coupon bond that pays $1$ at the end of the period.
- $N$ is the standard normal distribution function.
- $d_1$ and $d_2$ are the same as [[Interest Rate Cap#Pricing with Black's model|for a caplet]].

The floor is the sum of its floorlets. Its value rises when rates fall and when their volatility rises.

> [!example]- What is this floor worth, and does it agree with the cap? {Example}
> A floor on $\$10$ million has $K = 4.5\%$ and covers the second and third years. The forward rates are $4.461\%$ and $4.789\%$, the volatility is $20\%$, and zero-coupon bonds paying at the end of years 2 and 3 cost $0.919$ and $0.877$. A cap with the same terms is worth $\$90{,}637$.
>
> > [!answer]-
> > - Year 2 has $d_1 = 0.0569$ and $d_2 = -0.1431$. The floorlet is worth $10^7(0.919)(0.0037656) = \$34{,}606$.
> > - Year 3 has $d_1 = 0.3615$ and $d_2 = 0.0787$. The floorlet is worth $10^7(0.877)(0.0039032) = \$34{,}231$.
> > - The floor is worth $\$68{,}837$.
> > - The pay-fixed swap over the same two years is worth $10^7[(0.960 - 0.877) - 0.045(0.919 + 0.877)] = \$21{,}800$.
> > - The cap less the floor is $90{,}637 - 68{,}837 = \$21{,}800$, so the prices agree.

## Floor or swap

A receive-fixed [[Swap|swap]] also protects against a fall in rates, but on different terms:

| | Buy a floor | Receive fixed in a swap |
| --- | --- | --- |
| Cost at the start | A premium | None at the swap rate |
| Rates fall | Pays the shortfall below $K$ | Pays the shortfall below the swap rate |
| Rates rise | Pays nothing, and the higher income is kept | Loses the extra income |
| Suits | A guarantee that matters only when rates are low | A fixed liability at every level of rates |

## Floors inside insurance contracts

A minimum crediting rate on [[Universal Life Insurance|universal life]] or a fixed annuity is a floor that the insurer has sold to its policyholders. Buying a floor in the market offsets that [[Embedded Option|embedded option]]. The match isn't exact, because policyholders choose when to pay premiums and when to leave.

> [!trap] The buyer is protected from a low rate
> A floor pays when rates are low, so it suits a lender or an investor with floating income. A borrower at a floating rate wants a cap.
