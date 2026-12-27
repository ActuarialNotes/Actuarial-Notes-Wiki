---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:4e91e5ded9f60a4ef87ebc05a087b3d53ed622c1bd498c1d4f59ec780ec35a97
  sources:
    - "Cambridge Associates, Portable Alpha (2005), sha256:322a1c74591748a9398a28867147bdf3fedb337593610d28d6d7a678bb9d2813 — https://publishedresearch.cambridgeassociates.com/wp-content/uploads/2014/12/Portable-Alpha-2005.pdf"
    - "Petajisto, Active Share and Mutual Fund Performance (2013), sha256:4bd3c9956daf785480d14b63fd15457fd4df38f3706556b89a7b8936c9671864 — https://www.petajisto.net/papers/petajisto%202013%20faj%20-%20active%20share.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Alpha and Beta Separation.md
---

**Alpha and Beta Separation** is getting market exposure (beta) and active return (alpha) from different sources and paying for each on its own. An investor can buy beta cheaply through an index fund or derivatives, then look for alpha wherever it is easiest to find.

A portfolio's return splits into the two parts as

> $$R_P = \underbrace{r_f + \beta(R_M - r_f)}_{\text{beta}} + \underbrace{\alpha}_{\text{active return}}$$

- $r_f$ is the risk-free rate and $R_M$ the return on the market.
- $\beta$ is the exposure to the market.

A usual source of alpha on its own is a **market-neutral** portfolio, which is long the shares the manager likes and short an equal amount of those it dislikes. Its beta is close to zero.

> [!example]- What does an investor pay for active return in a fund that hugs its index? {Example}
> - A fund charges 0.80% and puts 90% of its money in the index. An index fund charges 0.05%.
> - The index part is worth $0.90 \times 0.05\% = 0.045\%$ in fees.
> - The other 0.755% pays for active management of 10% of the money, a rate of 7.55%.
> - Buying the two parts separately shows that price.

## Portable alpha

Portable alpha adds the active return of one market to the exposure of another. The investor takes its index exposure through [[Futures Contract|futures]] or a [[Swap|swap]], which need little cash, and gives the cash to a manager with no beta. For each dollar of index exposure the return is

> $$R_P = (R_I - f) + (1 - m)\,R_\alpha + m\,r_c$$

- $R_I$ is the return on the index and $f$ the financing rate in the derivative's price.
- $m$ is the share of cash kept as margin, earning $r_c$.
- $R_\alpha$ is the return on the market-neutral portfolio.

> [!example]- What does a plan earn by moving a market-neutral manager's alpha onto its index? {Example}
> A plan has $\$100$ million. It buys $\$100$ million of index futures, keeps $\$5$ million as margin and gives $\$95$ million to a market-neutral manager. The index returns 6.0%, the manager 6.5% and cash 4.0%. The futures price implies financing at 4.0%.
>
> > [!answer]-
> > - The futures gain $6.0\% - 4.0\% = 2.0\%$.
> > - The manager adds $0.95 \times 6.5\% = 6.175\%$, and the margin earns $0.05 \times 4.0\% = 0.20\%$.
> > - The total is 8.375%, which is 2.375% above the index.
> > - That is the manager's return above cash, 2.5%, on 95% of the money.

## Risks

- The strategy uses leverage. A fall in the index brings calls for more margin, and they can come when the alpha manager's assets can't be sold.
- A manager described as market neutral may carry hidden beta, credit or liquidity risk, which shows up in a crisis.
- The derivative may not match the index exactly, and a swap adds the risk that the dealer defaults.
- Short selling is limited or costly in some markets.
- Rolling the futures costs money, and the financing rate can exceed the rate earned on cash.

The approach suits an investor whose policy index is hard to beat, such as large companies, and who can find skill elsewhere. Without real alpha it adds cost and leverage to an index fund.

> [!trap] Counting the manager's whole return as alpha
> The futures price already charges the investor the cash rate. Only the manager's return above that rate adds to the index return.
