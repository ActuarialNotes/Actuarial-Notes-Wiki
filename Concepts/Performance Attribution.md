---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:5d36a5c9c6db0109a406ac5dc7b5f34aee339bc28c496f3acb6de7e51094b284
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Performance Attribution.md
---

**Performance Attribution** is the splitting of a portfolio's return, relative to its [[Investment Benchmark|benchmark]], into the parts earned by each investment decision. It follows [[Performance Measurement|performance measurement]], which says how large the difference was. The difference between the portfolio's return $R_P$ and the benchmark's return $R_B$ is the active return, which is

> $$R_P - R_B = \sum_i \left(A_i + S_i + I_i\right)$$

- $A_i$ is the allocation effect of sector $i$, from holding more or less of it than the benchmark does.
- $S_i$ is its selection effect, from holding different securities within it.
- $I_i$ is its interaction effect, from doing both at once.

With portfolio weight $w_i$ and return $R_i$ in the sector, and benchmark weight $W_i$ and return $B_i$, the three effects in the Brinson-Fachler model are

> $$\begin{aligned} A_i &= (w_i - W_i)(B_i - R_B) \\ S_i &= W_i(R_i - B_i) \\ I_i &= (w_i - W_i)(R_i - B_i) \end{aligned}$$

Some reports add interaction to selection, which makes the selection effect $w_i(R_i - B_i)$. A report should say which it uses.

> [!example]- Where did this fund's active return come from? {Example}
> | Sector | Fund weight | Fund return | Benchmark weight | Benchmark return |
> | --- | ---: | ---: | ---: | ---: |
> | Banks | 35% | 6% | 25% | 8% |
> | Utilities | 25% | 3% | 35% | 2% |
> | Energy | 40% | 9% | 40% | 7% |
>
> > [!answer]-
> > - The fund returned $6.45\%$ and the benchmark $5.50\%$, so the active return is $0.95\%$.
> > - Allocation is $0.10(8 - 5.5) - 0.10(2 - 5.5) + 0 = 0.60\%$.
> > - Selection is $0.25(6-8) + 0.35(3-2) + 0.40(9-7) = 0.65\%$.
> > - Interaction is $0.10(6-8) - 0.10(3-2) + 0 = -0.30\%$.
> > - The total is $0.60 + 0.65 - 0.30 = 0.95\%$.
> > - Both the sector weights and the energy picks added value. The bank picks lost some of it, and the fund held extra banks.

## The two Brinson models

The earlier Brinson-Hood-Beebower model measures allocation by the sector's benchmark return alone, so its allocation effect is

> $$A_i = (w_i - W_i)\,B_i$$

It credits the manager for overweighting any sector with a positive return, even one that did worse than the benchmark as a whole. Brinson-Fachler subtracts the benchmark's total return, so an overweight helps only in a sector that beat the total. The sum over all sectors is the same in both models, because the active weights add to zero. Only the effect shown for each sector changes.

> [!example]- Was underweighting utilities a good decision? {Example}
> In the fund above, utilities had a benchmark return of $2\%$ against $5.5\%$ for the whole benchmark. The fund held $10$ points less of them than the benchmark did.
>
> - Brinson-Hood-Beebower gives $-0.10(2\%) = -0.20\%$, which reads as a mistake.
> - Brinson-Fachler gives $-0.10(2\% - 5.5\%) = +0.35\%$.
> - The money went to a sector with a higher return, so the decision was good.
> - Allocation over all three sectors is $0.60\%$ in both models.

## Timing and selection for a whole plan

A plan sponsor can ask the same question of its [[Asset Allocation|asset allocation]]. It compares four portfolios, built from policy or actual weights and from index or actual returns.

| Portfolio | Weights | Returns |
| --- | --- | --- |
| I, the policy benchmark | Policy | Index |
| II, policy and timing | Actual | Index |
| III, policy and selection | Policy | Actual |
| IV, the actual portfolio | Actual | Actual |

The effects are

> $$\begin{aligned} \text{Timing} &= \text{II} - \text{I} \\ \text{Selection} &= \text{III} - \text{I} \\ \text{Other} &= \text{IV} - \text{III} - \text{II} + \text{I} \end{aligned}$$

They add to $\text{IV} - \text{I}$, the total active return.

> [!example]- Did this plan gain more from timing or from selection? {Example}
> | Asset class | Policy weight | Actual weight | Index return | Actual return |
> | --- | ---: | ---: | ---: | ---: |
> | Equities | 60% | 70% | 8.0% | 9.0% |
> | Bonds | 40% | 30% | 3.0% | 2.5% |
>
> > [!answer]-
> > - Portfolio I returns $0.6(8) + 0.4(3) = 6.00\%$.
> > - Portfolio II returns $0.7(8) + 0.3(3) = 6.50\%$.
> > - Portfolio III returns $0.6(9) + 0.4(2.5) = 6.40\%$.
> > - Portfolio IV returns $0.7(9) + 0.3(2.5) = 7.05\%$.
> > - Timing added $0.50\%$, selection $0.40\%$ and the other effect $0.15\%$.
> > - Timing added more. The total is $1.05\%$.

This is **macro attribution**, done for the fund sponsor. **Micro attribution** is done for one manager. They differ in the decisions they examine: the sponsor chooses the policy weights and the managers, and the manager chooses the sectors and securities.

## Factor-based attribution

A factor model explains the return by exposures to common factors, such as the market, value or size, rather than by sectors.

1. The **normal exposures** are the manager's usual ones, read from past portfolios.
2. The **active exposure** to a factor is today's exposure less the normal one.
3. The **active effect** is the active exposure multiplied by the factor's return.
4. The rest, called the specific or unexplained return, is what the factors don't account for.

A large unexplained return may be skill. It may also mean that the model leaves out a factor that matters.

For a fund whose factors can be bought cheaply, the unexplained return is the fund's alpha, which is

> $$\alpha = R_P - \left[R_f + \sum_j \beta_j\,(F_j - R_f)\right]$$

- $R_f$ is the risk-free rate.
- $\beta_j$ is the fund's exposure to factor $j$, and $F_j$ is the return on that factor's index.

> [!example]- How much of this fund's $9.5\%$ return was alpha? {Example}
> The risk-free rate is $2\%$. The fund has an exposure of $0.9$ to equities, which returned $6\%$ above it, and of $0.3$ to credit, which returned $2\%$ above it.
>
> - The factors explain $2\% + 0.9(6\%) + 0.3(2\%) = 8.0\%$.
> - The alpha is $9.5\% - 8.0\% = 1.5\%$.
> - Against a cash benchmark, the fund's $7.5\%$ excess return would have looked like skill. Most of it came from equities.

## Fixed income attribution

A bond portfolio's return depends on interest rates first, so sector weights alone explain little of it. The return is divided in two.

- **The interest rate environment.** This is the return on a default-free benchmark and the effect of changes in forward rates. The manager doesn't control it.
- **The manager's decisions.** These are interest rate management, sector and quality, the choice of securities, and trading.

Another method separates carry, the effect of interest rate changes and the effect of credit spread changes. Carry is close to the portfolio's book yield. For assets that aren't marked to market, only carry appears in the reported return.

## What data the attribution uses

| Approach | Data needed | Limits |
| --- | --- | --- |
| Returns-based | Total portfolio returns only | Uses no holdings or trades, so it can only estimate the decisions |
| Holdings-based | Holdings at the start of each period | Misses trading during the period, so shorter periods are better |
| Transactions-based | Holdings and every transaction | Counts trading and its costs, and needs the most data |

> [!trap] Treating attribution as proof of skill
> Attribution says which decisions added value in one period. One good period can be luck, and past results are a weak guide to the next ones. Judging skill needs a long record and a benchmark that fits the manager.
