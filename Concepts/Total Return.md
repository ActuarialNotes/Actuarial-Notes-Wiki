---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:67ffaeaea14ecc70173e5c556bcf1d544f98d7b3b6f72e0d190c8356017e537b
  sources:
    - "Damodaran, Historical Returns on Stocks, Bonds and Bills 1928-2025, https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html"
    - "OpenStax, Introductory Statistics 2e, 4.2 Mean or Expected Value and Standard Deviation, https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Total Return.md
---

A **Total Return** is the gain on an investment over a period, from both income and the change in price, as a fraction of the starting price. For one period it is

> $$R = \frac{I + P_1 - P_0}{P_0}$$

- $P_0$ and $P_1$ are the prices at the start and the end.
- $I$ is the income received, such as dividends, coupons or rent.

The part $I/P_0$ is the **income return** and $(P_1 - P_0)/P_0$ is the **capital return**.

> [!example]- What are the income, capital and total returns on a share bought at $\$98$, sold a year later at $\$103$, that paid a $\$2.40$ dividend? {Example}
> - The income return is $2.40/98 = 2.45\%$.
> - The capital return is $(103 - 98)/98 = 5.10\%$.
> - The total return is $7.55\%$.

## Expected return and risk

When the possible returns have known probabilities, the expected return of the asset is

> $$E(R) = \sum_i p_i R_i$$

- $R_i$ is the return in scenario $i$, and $p_i$ is its probability.

The usual measure of risk is the standard deviation of the return, also called its [[Volatility|volatility]]:

> $$\sigma = \sqrt{\sum_i p_i\,\bigl(R_i - E(R)\bigr)^2}$$

> [!example]- What are the expected return and the risk of an asset that returns $-10\%$, $8\%$ or $24\%$ with probabilities $0.25$, $0.50$ and $0.25$? {Example}
> - The expected return is $0.25(-10\%) + 0.50(8\%) + 0.25(24\%) = 7.5\%$.
> - The variance is $0.25(-0.175)^2 + 0.50(0.005)^2 + 0.25(0.165)^2 = 0.014475$.
> - The standard deviation is $\sqrt{0.014475} = 12.0\%$.

With $n$ past returns in place of probabilities, both are estimated from the sample. The estimates are

> $$\bar{R} = \frac{1}{n}\sum_{t=1}^{n} R_t \qquad s = \sqrt{\frac{1}{n-1}\sum_{t=1}^{n}(R_t - \bar{R})^2}$$

- $R_t$ is the return in year $t$.

> [!example]- What mean and standard deviation do past returns of $12\%$, $-5\%$, $9\%$ and $16\%$ give? {Example}
> - The mean is $(12 - 5 + 9 + 16)/4 = 8.0\%$.
> - The squared deviations add up to $0.0250$.
> - The standard deviation is $\sqrt{0.0250/3} = 9.1\%$.

## Real return

A return after inflation is the **real return**, which is

> $$r_{\text{real}} = \frac{1 + R}{1 + i} - 1$$

- $i$ is the rate of [[Inflation|inflation]].

> [!example]- What is the real return when an investment earns $6\%$ and prices rise by $2.5\%$? {Example}
> - The ratio is $1.06/1.025 = 1.0341$.
> - The real return is $3.4\%$, a little less than the difference of $3.5\%$.

## Returns on the main asset classes

An expected return can be built up from the risk-free rate and a premium for each risk that the investor takes:

| [[Asset Class]] | Income | Premiums over short-term government bills |
| :--- | :--- | :--- |
| Government bills | Interest | None. The yield covers a short real rate and expected inflation |
| Government bonds | Coupons | Term premium |
| Corporate bonds | Coupons | Term, credit and liquidity premiums |
| Shares | Dividends | Equity risk premium |
| Property | Rent | Premiums for illiquidity and for the risk of the rents |

History broadly follows this order. These figures are worked out from Damodaran's yearly United States returns for 1928 to 2025:

| Asset | Arithmetic mean | Compound mean | Standard deviation |
| :--- | ---: | ---: | ---: |
| Shares (S&P 500) | 11.9% | 10.0% | 19.4% |
| Baa corporate bonds | 6.9% | 6.6% | 7.7% |
| 10-year Treasury bonds | 4.8% | 4.5% | 7.9% |
| 3-month Treasury bills | 3.4% | 3.4% | 3.0% |

Higher average returns came with higher risk, and a premium can be negative for years at a time. In 2022 shares lost 18.0% and Treasury bonds lost 17.8%. The compound mean is lower than the arithmetic mean whenever the return varies.

## Economic influences on returns

| Change | Bonds | Shares and property |
| :--- | :--- | :--- |
| Interest rates rise | Prices fall, by more for a longer [[Duration\|duration]]. New money then earns the higher yield | Discount rates rise, which lowers prices unless expected income rises too |
| Inflation is higher than expected | The real value of fixed coupons falls. Index-linked bonds are protected | Income can rise with prices, though often with a delay |
| Growth is stronger | Yields tend to rise and credit spreads to narrow | Profits and rents tend to rise |
| Investors become more averse to risk | Government bonds gain and corporate bonds lose | Prices fall and expected future returns rise |

> [!example]- What is the one-year return on a government bond fund if yields rise by one point? {Example}
> The fund yields $4.5\%$ and has a duration of $7$. The rise comes just after purchase.
>
> - The price falls by about $7 \times 1\% = 7\%$.
> - The income is $4.5\%$.
> - The total return is about $4.5\% - 7\% = -2.5\%$.
> - After the rise the fund yields $5.5\%$, so its later returns are likely to be higher.

> [!trap] Comparing yields in place of total returns
> A bond's yield or a share's dividend yield leaves out the change in price. A high-yield bond that defaults can have a negative total return.
