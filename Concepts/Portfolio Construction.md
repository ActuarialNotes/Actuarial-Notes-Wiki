---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:2a230b80f89b8cd10005a5b5474989d02db8cf3e5a4e3379555b614a87738381
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Portfolio Construction.md
---

**Portfolio Construction** is the process of combining assets into a [[Portfolio|portfolio]] that meets an investor's return objective within its risk limits and other constraints. It turns the [[Investment Policy Statement|investment policy statement]] into holdings, in this order:

1. Choose the asset classes the investor may hold.
2. Set the normal or policy weight of each, which is the strategic [[Asset Allocation|asset allocation]].
3. Decide whether to depart from those weights for a time when some asset classes look cheap.
4. Choose the securities, funds or managers within each asset class.
5. Set the rule for [[Portfolio Rebalancing|rebalancing]] back to the weights.

> [!example]- How would two insurers build portfolios from the same asset classes? {Example}
> One sells payout annuities with fixed payments for thirty years. The other sells one-year property policies.
>
> - The annuity writer needs long bonds whose cash flows match the payments. It can hold some illiquid assets, because the payments are predictable.
> - The property insurer needs short, liquid bonds, because a storm can require cash at once.
> - Both could buy the same bonds. The liabilities decide how much of each.

## Three approaches

| Approach | What it optimizes | Suits |
| --- | --- | --- |
| Asset-only | The return and risk of the assets alone | Investors with no fixed liabilities, such as many endowments |
| Liability-relative | The surplus of assets over liabilities | Insurers and [[Defined Benefit Plan\|defined benefit plans]] |
| Goals-based | The chance of reaching each of several goals, each with its own sub-portfolio | Individuals and families |

Before choosing weights, an investor can list its **economic balance sheet**. This adds assets and liabilities that the accounts leave out, such as the present value of future contributions or of planned spending. A sponsor whose own business falls with the stock market already carries equity risk, so its pension plan may hold less of it.

## Mean-variance optimization

Among portfolios with weights that meet the constraints, the investor picks the one with the greatest utility, which is

> $$U = E(R) - \tfrac{1}{2}\lambda\sigma^2$$

- $E(R)$ is the portfolio's expected return.
- $\sigma$ is its standard deviation.
- $\lambda$ is the investor's risk aversion. A higher value penalizes risk more.

> [!example]- Which mix suits an investor with $\lambda = 4$? {Example}
> | Mix | Expected return | Standard deviation |
> | --- | ---: | ---: |
> | A | 10% | 20% |
> | B | 7% | 12% |
> | C | 4% | 5% |
>
> > [!answer]-
> > - Mix A gives $0.10 - 2(0.20^2) = 0.0200$.
> > - Mix B gives $0.07 - 2(0.12^2) = 0.0412$.
> > - Mix C gives $0.04 - 2(0.05^2) = 0.0350$.
> > - Mix B has the greatest utility.

The method has known weaknesses.

- Small changes in the expected returns can change the weights a great deal.
- The answer often puts large weights in a few assets, many of them the ones whose returns were overestimated.
- Variance treats gains and losses alike and ignores skewness and fat tails.
- It covers one period, and ignores trading costs and taxes.
- It can spread the assets and still leave the sources of risk concentrated.

Limits on each weight help, but the answer then tends to sit at the limits. The Black-Litterman model starts from the expected returns that would make the market's own weights optimal, which gives less extreme results.

## Risk budgeting

A risk budget decides how much risk each asset may add, rather than how much money it receives. The marginal contribution to total risk (MCTR) of asset $i$ is

> $$\text{MCTR}_i = \frac{\operatorname{Cov}(R_i, R_P)}{\sigma_P}$$

- $R_i$ and $R_P$ are the returns of the asset and of the portfolio, and $\sigma_P$ is the portfolio's standard deviation.

The asset's absolute contribution to total risk (ACTR) is its weight multiplied by its MCTR. These contributions add to $\sigma_P$. The portfolio with the highest Sharpe ratio has the same ratio of expected excess return to MCTR for every asset. If the ratios differ, moving money to the asset with the higher ratio improves the portfolio.

> [!example]- Where does the risk of a 60/40 portfolio come from? {Example}
> Equities are $60\%$ with a standard deviation of $15\%$, and bonds $40\%$ with $5\%$. The correlation is $0.2$. The expected excess returns are $5\%$ and $1\%$.
>
> > [!answer]-
> > - The covariance of the two is $0.2(0.15)(0.05) = 0.0015$.
> > - The portfolio's variance is $0.0081 + 0.0004 + 2(0.6)(0.4)(0.0015) = 0.00922$, so $\sigma_P = 9.60\%$.
> > - For equities, MCTR is $[0.6(0.0225) + 0.4(0.0015)]/0.0960 = 14.68\%$ and ACTR is $8.81\%$.
> > - For bonds, MCTR is $[0.4(0.0025) + 0.6(0.0015)]/0.0960 = 1.98\%$ and ACTR is $0.79\%$.
> > - Equities are $60\%$ of the money and $92\%$ of the risk.
> > - The ratios of excess return to MCTR are $5/14.68 = 0.34$ and $1/1.98 = 0.51$, so more bonds would raise the Sharpe ratio.

**Risk parity** sets the weights so that every asset contributes the same risk. It uses no expected returns. It favours bonds, so its expected return is low unless the investor borrows to increase the whole portfolio.

> [!example]- What are the risk parity weights for those two assets? {Example}
> With two assets, equal contributions mean equal products of weight and standard deviation.
>
> - Equities receive $5/(15 + 5) = 25\%$ and bonds $75\%$.
> - Each product is $0.25(15\%) = 0.75(5\%) = 3.75\%$.

## Combining managers

Many investors hold a **core** of index funds with several active managers as **satellites**. The core is cheap and keeps the portfolio near its benchmark. The satellites are chosen for active returns that aren't correlated with each other. Then the active returns average, and the risks partly cancel. The active risk of the whole is

> $$\sigma_A = \sqrt{\sum_j h_j^2\sigma_j^2}$$

- $h_j$ is the share of the portfolio with manager $j$, and $\sigma_j$ is that manager's active risk.

> [!example]- How much active risk does a core-satellite portfolio have? {Example}
> An index fund holds $60\%$. Two managers with uncorrelated active returns hold $20\%$ each. Each has an active risk of $6\%$ and an expected active return of $2\%$.
>
> - The expected active return is $0.2(2\%) + 0.2(2\%) = 0.80\%$.
> - The active risk is $\sqrt{2(0.2^2)(6^2)} = 1.70\%$.
> - The information ratio is $0.80/1.70 = 0.47$. Each manager's alone is $2/6 = 0.33$.

## Constraints that shape the weights

- **Liquidity.** Cash needs limit private assets, which can't be sold quickly.
- **Capital and regulation.** An insurer pays for risky or long assets with more required capital.
- **Taxes and accounting.** The after-tax return, and how the income is reported, can change the ranking of assets.
- **Size.** A small fund can't meet the minimum investment of some private funds, and a very large one can't trade small stocks without moving their prices.
- **Behaviour.** Holding too much of the home market or of familiar shares is a common bias, which a written policy helps to correct.

> [!trap] Counting asset classes as diversification
> Three funds with different names can carry the same equity or credit risk. In a crisis many correlations rise together. Check what each holding does to the portfolio's risk.
