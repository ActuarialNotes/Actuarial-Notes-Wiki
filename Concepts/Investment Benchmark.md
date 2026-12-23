---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:49235f8c30e7488ad1d80e9f2258d99378b79617e40b28d8a36d20e6bef5c24b
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Investment Benchmark.md
---

An **Investment Benchmark** is the portfolio or index whose return is the standard for judging an investment manager. It represents what the client would have earned from the manager's market and style without the manager's decisions. The portfolio's return divides as

> $$P = M + S + A$$

- $P$ is the portfolio's return.
- $M$ is the return on the market index.
- $S = B - M$ is the return to the manager's style, where $B$ is the benchmark's return.
- $A = P - B$ is the return to active management.

> [!example]- Did this manager underperform? {Example}
> A value manager returned $7\%$ in a year when the broad market returned $10\%$ and the value index returned $5.5\%$.
>
> - The style return is $S = 5.5\% - 10\% = -4.5\%$.
> - The active return is $A = 7\% - 5.5\% = 1.5\%$.
> - The manager did well. The value style did badly, and the client chose the style.

## Properties of a valid benchmark

| Property | Meaning |
| --- | --- |
| Unambiguous | The securities and their weights are clearly identified |
| Investable | The client could hold it instead of hiring the manager |
| Measurable | Its return can be calculated regularly |
| Appropriate | It fits the manager's style |
| Reflective of current opinions | The manager knows the securities in it well enough to have a view of them |
| Specified in advance | It is agreed before the period starts |
| Owned | The manager accepts it and is accountable to it |

> [!example]- Is the median manager a valid benchmark? {Example}
> A pension plan compares each manager with the median return of similar funds.
>
> - The median fund isn't known until the period ends, so it isn't specified in advance.
> - Nobody can buy it, so it isn't investable.
> - Its holdings can't be listed, so it is ambiguous.
> - Funds that closed leave the group, so the median suffers from survivor bias.
> - It is measurable, and that is the only test it passes.

## Types of benchmark

| Type | Advantage | Drawback |
| --- | --- | --- |
| Broad market index | Well known and easy to obtain | Ignores the manager's style |
| Style index | Closer to the style, and widely available | Definitions of a style differ, and some indices hold large weights in a few securities |
| Factor model | Shows the sources of the manager's risk | Harder to explain, may not be investable, and several can fit equally well |
| Custom security-based | Meets every property above | Costs more to build and keep up to date |
| Peer group | Easy to apply and to explain | Fails most of the properties |

With one factor, a factor-model benchmark's return is

> $$B = R_f + \beta\,(M - R_f)$$

- $R_f$ is the risk-free rate.
- $\beta$ is the portfolio's sensitivity to the index.

> [!example]- What should this low-beta fund have earned? {Example}
> A fund with a beta of $0.7$ returned $8\%$. The index returned $10\%$, and the risk-free rate was $3\%$.
>
> - The benchmark is $3\% + 0.7(10\% - 3\%) = 7.9\%$.
> - It is a portfolio of $70\%$ in the index and $30\%$ in the risk-free asset.
> - The fund beat it by $0.1\%$, although it trailed the index by $2\%$.

## Building a custom benchmark

1. Study the manager's past portfolios, including the cash held.
2. Choose the securities that fit the manager's process, using the same screens each time.
3. Weight them, including a cash position.
4. Review the result with the manager and change it where needed.
5. Rebalance it on a set schedule.

## Testing the quality of a benchmark

A good benchmark leaves only the manager's active decisions unexplained. In past data:

- The portfolio's beta to it is near $1$, so there is no systematic bias.
- The portfolio's tracking error is lower against it than against the market index.
- The portfolio's risk characteristics are similar to it on average over time.
- A large part of the portfolio is in securities that it also holds.
- Its turnover is low enough to be followed passively.
- Most of the manager's active positions are positive, so it holds few securities the manager would never consider.

## Misfit between the manager's benchmark and the investor's

A manager's normal portfolio, which reflects their usual style, may differ from the benchmark the investor uses for the asset class. The investor's active risk then has two sources. The total active risk is

> $$\sigma_{\text{total}} = \sqrt{\sigma_{\text{true}}^2 + \sigma_{\text{misfit}}^2}$$

- $\sigma_{\text{true}}$ is the risk of the manager's return against the normal portfolio.
- $\sigma_{\text{misfit}}$ is the risk of the normal portfolio against the investor's benchmark.

The manager's information ratio should use the true active return and the true active risk. The misfit is the investor's own decision, which other managers or an index position can offset.

> [!example]- What is the manager's true information ratio? {Example}
> A manager returned $10.5\%$. Their normal portfolio returned $9\%$ and the investor's benchmark $8\%$. The total active risk is $5\%$, and the misfit risk is $3\%$.
>
> - The true active return is $10.5\% - 9\% = 1.5\%$.
> - The true active risk is $\sqrt{5^2 - 3^2} = 4\%$.
> - The information ratio is $1.5/4 = 0.375$.
> - The investor's benchmark would have given $2.5/5 = 0.50$, which credits the manager for the style's return.

## Benchmarks for alternative and private investments

[[Private Equity|Private equity]] and private [[Real Estate|real estate]] have no index that an investor can buy. Common choices are a public index, a peer group of funds that started in the same year, or an index of appraised values. Each fails some of the properties, so the policy statement should name the choice and its limits.

A [[Hedge Fund|hedge fund]] that aims for a return in any market may be compared with the risk-free rate plus a premium for its risk. The premium should reflect the fund's volatility and its correlation with the investor's other assets.

> [!trap] Choosing the benchmark after the results are known
> A benchmark chosen at the end of the period can always make a manager look good or bad. The choice belongs in the mandate, before the money is invested.
