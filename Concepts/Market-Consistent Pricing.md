---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:7a34e7a4140c480176f59b4246f28262b420aab3a5b75aa22c2e976113094550
  sources:
    - "SOA, Report on Pricing Using Market Consistent Embedded Value (June 2012), pp. 5-9, sha256:2158d0f77bac13dd5ec95ce5f3227a5762d0d9689fe77ecc22a94e25cfe5b90a — https://www.soa.org/globalassets/assets/files/research/projects/research-report-pricing-report.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Market-Consistent Pricing.md
---

**Market-Consistent Pricing** is [[Pricing|pricing]] in which a product's cash flows are valued as the capital markets would value them, so that the insurer takes no credit for investment returns above the risk-free rate before it has earned them. It is used most for products with investment guarantees, such as segregated funds and [[Universal Life Insurance|universal life]] with a minimum credited rate.

The usual measure is the market-consistent value of new business (MCVNB), the new business counterpart of market-consistent [[Embedded Value|embedded value]]. It is

> $$\text{MCVNB} = \text{PVFP} - \text{TVOG} - \text{FC} - \text{CNHR}$$

- PVFP is the present value of future after-tax profits on one scenario in which assets earn, and cash flows are discounted at, the risk-free reference rate.
- TVOG is the time value of options and guarantees, the extra cost of guarantees when markets vary, found by averaging over [[Risk-Neutral Valuation|risk-neutral]] scenarios.
- FC is the frictional cost of holding required capital, which is tax and investment expense on the assets behind it.
- CNHR is the cost of risks that can't be hedged in the market, such as mortality, lapse and expense risk.

It is often stated as a percentage of the present value of premiums. A company may require every product to have a positive MCVNB, or allow a negative one for a product that diversifies its business.

> [!example]- Does this new product add value on a market-consistent basis? {Example}
> The present values, in millions, are PVFP $\$9.0$, TVOG $\$4.6$, frictional cost $\$1.1$ and cost of non-hedgeable risks $\$1.5$. Premiums have a present value of $\$120$ million.
>
> > [!answer]-
> > - MCVNB is $9.0 - 4.6 - 1.1 - 1.5 = \$1.8$ million.
> > - The new business margin is $1.8/120 = 1.5\%$, so the product adds value.
> > - Guarantees use up half of the profit, so a small rise in market volatility could make the value negative.

## Compared with real-world pricing

| | Real-world pricing | Market-consistent pricing |
|---|---|---|
| Asset returns | Best estimate, with credit for risk premiums | Risk-free rate |
| Discount rate | A hurdle rate chosen by the insurer | The risk-free rate, sometimes with a liquidity premium |
| Allowance for risk | Inside the hurdle rate | Separate items for guarantees, capital and other risks |
| Cost of guarantees | The average cost, often small | The price of a hedge |
| Result | A rate of return | A dollar value |
| Changes with markets | Slowly | At once |

Mortality, lapse and expense assumptions are best estimates under both. Real-world results are usually higher, and more so for products with rich guarantees or risky assets.

> [!example]- How different are the two costs of this maturity guarantee? {Example}
> A segregated fund contract guarantees that a deposit of $\$100$ is worth at least $\$100$ after 10 years. The fund pays fees of 2.5% a year and has a volatility of 18%. The risk-free rate is 3%, and the expected fund return is 7%, before fees, all continuously compounded. Of the contracts, 70% are expected to be in force at maturity.
>
> > [!answer]-
> > - After fees the starting fund is worth $100e^{-0.025(10)} = \$77.88$ in the option formula.
> > - Valued with the fund growing at 3%, the guarantee is a put option worth $\$15.19$.
> > - With 70% of contracts reaching maturity, the market-consistent cost is $0.70(15.19) = \$10.63$.
> > - With the fund growing at 7%, and payments still discounted at 3%, the expected cost is $0.70(6.30) = \$4.41$.
> > - The market-consistent cost is more than twice as large. It is what the insurer would pay to hedge the guarantee.

## Limits

The method needs market prices, and guarantees often last longer than any traded option, so long-dated volatility and interest rates are estimated. The results move with markets from month to month, which is awkward for a product whose price is fixed for a year. Many insurers use both approaches: market-consistent values to price guarantees and hedges, and real-world projections to plan earnings and capital.

> [!trap] Discounting risk-neutral cash flows at a hurdle rate
> Risk has already been allowed for by letting assets earn the risk-free rate. A hurdle rate on top counts it twice.
