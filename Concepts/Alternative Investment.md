---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:c70ca153a28acf300bee21e9dd562230b38e30a3edd7be2dc7bc0a92b8c24bcd
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Alternative Investment.md
---

An **Alternative Investment** is an investment other than publicly traded shares, investment-grade bonds and cash. An asset is usually called alternative for one of three reasons: its cash flows come from an unusual source, its manager trades with leverage, short sales or derivatives, or its payoff is structured. Most alternatives are less liquid, less regulated and harder to value than traditional assets.

| Category | Examples | Main source of return |
| --- | --- | --- |
| [[Private Equity\|Private equity]] | Venture capital, leveraged buyouts, mezzanine and distressed debt | Growth or repair of companies that aren't listed |
| Real assets | [[Real Estate\|Real estate]], infrastructure, farmland, timber, commodities | Rent, tolls, crops or the price of a good |
| [[Hedge Fund\|Hedge funds]] | Equity hedge, event-driven, relative value, macro and managed futures | The manager's skill |
| Structured products | Collateralized debt obligations | Bearing a chosen slice of a pool's risk |

> [!example]- Which of these are alternative investments? {Example}
> An insurer's schedule of assets lists a government bond, a toll road, a real estate investment trust and a fund that buys listed shares and sells others short.
>
> - The government bond is traditional.
> - The toll road is an alternative, because its cash flows come from the road's use.
> - The long-short fund is an alternative, because of how it trades. Its shares are ordinary ones.
> - The trust owns real assets but trades like a share, so different investors classify it differently.

## Why investors hold them

- **Diversification.** Many alternatives have a low correlation with shares and bonds.
- **Higher return.** There may be a premium for illiquidity or complexity, or a return from skill.
- **Inflation protection.** Rents, tolls and commodity prices often rise with prices in general.
- **Income.** Property leases and infrastructure can pay steady amounts for decades.

The test of whether a new asset improves a portfolio uses its [[Correlation Coefficient|correlation]] as well as its own return. Adding a small amount raises the portfolio's Sharpe ratio if

> $$SR_{\text{new}} > SR_{P} \times \rho$$

- $SR_{\text{new}}$ and $SR_P$ are the Sharpe ratios of the new asset and of the current portfolio.
- $\rho$ is the correlation between their returns.

> [!example]- Should this portfolio add a hedge fund or private equity? {Example}
> The current Sharpe ratio is $0.40$. The hedge fund has a Sharpe ratio of $0.25$ and a correlation of $0.5$ with the portfolio. Private equity has $0.30$ and $0.8$.
>
> - The hedge fund must beat $0.40 \times 0.5 = 0.20$. It does, so adding it helps.
> - Private equity must beat $0.40 \times 0.8 = 0.32$. It doesn't.
> - The asset with the lower Sharpe ratio is the better addition, because it is less correlated.

## Main types compared

| | Liquidity | Typical access | Main risks |
| --- | --- | --- | --- |
| Venture capital | None until the exit, often 7 to 10 years | Limited partnership | Most ventures fail, and a few pay for the rest |
| Leveraged buyout | The same | Limited partnership | High debt on the company |
| Private real estate | Months to sell | Direct ownership or a private fund | Vacancy, leverage, local markets |
| Listed real estate trust | Daily | Stock exchange | Moves with the stock market |
| Infrastructure | Very low | Direct, or a private fund | Regulation, politics, operating cost |
| Hedge fund | Monthly or quarterly, with notice, after any lock-up | Limited partnership | Leverage, the manager, sudden losses |
| Commodities | Daily through futures | Futures or funds | Price swings with no income |

A limited partner can lose no more than the capital committed. In private equity the partner commits an amount and pays it when the manager calls for it. The calls can come when cash is scarce. Early returns are usually negative, because fees and failures come before the successes. This is the [[Private Equity#The J-curve|J-curve]].

## Fees

A manager usually charges a management fee on assets and an incentive fee on profits. The incentive fee works like a call option that the investor gives to the manager. The manager shares the gains and none of the losses, so there is a reason to take more risk. Three terms protect the investor.

- A **hurdle rate** pays no incentive fee until the return passes a set level.
- A **high-water mark** charges each gain only once, so losses must be recovered first.
- A **clawback** returns fees if later losses show that too much was paid.

> [!example]- What incentive fees does this fund charge over three years? {Example}
> The fee is $20\%$ with a high-water mark. The value per share starts at $\$100$. Before the incentive fee it rises to $\$115$ in the first year, falls by $10\%$ in the second and ends the third at $\$124$.
>
> > [!answer]-
> > - The first fee is $20\%$ of $\$15$, which is $\$3$. The value is then $\$112$, the new high-water mark.
> > - In the second year the value falls to $\$100.80$, and there is no fee.
> > - In the third year only the gain above $\$112$ is charged: $20\%$ of $\$12$ is $\$2.40$.
> > - The value ends at $\$121.60$.

A fund of funds spreads money over many hedge funds and does the research for a small investor. It adds a second layer of fees.

## Measuring risk and return

The reported figures often look better than the investment is.

1. **Appraised values are smooth.** Appraisers change their estimates slowly, so the reported volatility and correlation are too low. In the 2007–2009 crisis, listed U.S. property trusts fell $73\%$. The main index of appraised property fell $24\%$, and it started falling more than a year later. The trusts' borrowing explains part of the gap.
2. **Fund databases are biased.** Failed funds drop out, and funds join after good years.
3. **Returns aren't normal.** Losses can be rare and large, so the Sharpe ratio misses much of the risk.
4. **The timing of cash matters.** Private funds report an [[Internal Rate of Return|internal rate of return]], which can't be compared directly with a share index's return.

> [!example]- Why is this Sharpe ratio misleading? {Example}
> A private property fund reports a return of $8\%$ with a standard deviation of $6\%$. The risk-free rate is $3\%$, so its Sharpe ratio is $5/6 = 0.83$.
>
> - Listed property with similar buildings has a standard deviation of $18\%$.
> - If the fund's true standard deviation were $12\%$, its Sharpe ratio would be $5/12 = 0.42$.
> - An optimizer given the reported figures would put too much money in the fund.

## Alternatives in an insurer's portfolio

An insurer with long, stable liabilities, such as payout annuities, can earn the premium for illiquidity because it won't need to sell. The same assets are a danger behind products that customers can surrender. The limits are practical.

- Required capital is higher than for investment-grade bonds.
- Cash flows are uncertain in amount and timing, so they match liabilities poorly.
- Values must be estimated for the accounts.
- Finding, checking and monitoring the investments takes specialist staff.

> [!example]- Which of an insurer's portfolios should hold the infrastructure loan? {Example}
> The loan pays a fixed rate for $25$ years and can't be sold. The insurer has a payout annuity block and a block of deferred annuities that can be surrendered at book value.
>
> - It suits the payout annuities. Their payments are long, and policyholders can't withdraw.
> - Behind the deferred annuities, a rise in rates could bring surrenders when the loan can't be sold.

> [!trap] Reading low volatility as low risk
> An asset that is valued once a quarter by appraisal looks calm because nobody quotes its price. The risk shows when the investor has to sell.
