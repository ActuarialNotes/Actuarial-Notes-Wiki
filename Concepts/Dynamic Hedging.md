---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2ffb2a636ff567ec728e4de93042eec86db8984057ba9b947fdc03f902fd2dfb
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test (2025), sections 7.3.1 to 7.3.3, pp.154-157, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf"
    - "SOA, INV 201 curated past solutions (Version 2025-1), QFI QF Spring 2022 Q11(a), PDF p.129; QFI QF Fall 2020 Q6(c), PDF p.98, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
    - "Milliman, How effective is variable annuity guarantee hedging? (2016), pp.3, 5 and 8, sha256:c150f51ce833e0e0c1410d184e53caa93b99101c1a0c485fd621d9651c1191fc — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/variable-annuity-guarantee-hedging.pdf"
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 6, Proposition 6.1, sha256:167696a4bbddc0a46390bb60e20e70fa3912df0a1ff520012d1405561eba3b38 — https://personal.ntu.edu.sg/nprivault/MA5182/black-scholes-pde.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Dynamic Hedging.md
---

**Dynamic Hedging** offsets a liability with a position that is rebalanced as prices, interest rates and time change, so that its sensitivities keep matching the liability's. [[Delta Hedging|Delta hedging]] with the underlying asset is the simplest form. A wider program also matches other [[Option Greeks|Greeks]], such as rho with interest rate [[Swap|swaps]] and gamma and vega with options.

> [!idea] The idea
> Trading the underlying asset replaces options that the hedger cannot buy, or that cost too much.

## Rebalancing a hedge

To hedge options it has sold, a dealer holds delta shares for each option and borrows or lends the rest of the cost. After each period it trades the change in delta.

> [!example]- What does the dealer trade each week, and has the hedge worked? {Example}
> A dealer sells $1{,}000$ three-month calls at $\$3.23$ with $K = \$50$ on a non-dividend-paying stock at $\$50$. It rebalances weekly, with $\sigma = 30\%$ and $r = 4\%$. The stock is then $\$52$, $\$51$ and $\$48$ at the ends of weeks 1, 2 and 3.
>
> > [!answer]-
> > - The dealer starts by buying $556$ shares, and trades the change in delta each week.
> >
> > | Week | Stock | Call | Delta | Shares traded | Gain to date |
> > | ---: | ---: | ---: | ---: | ---: | ---: |
> > | 0 | $\$50$ | $\$3.23$ | $0.556$ | $+556$ | |
> > | 1 | $\$52$ | $\$4.31$ | $0.658$ | $+102$ | $\$14$ |
> > | 2 | $\$51$ | $\$3.53$ | $0.608$ | $-50$ | $\$107$ |
> > | 3 | $\$48$ | $\$1.83$ | $0.426$ | $-182$ | $-\$35$ |
> >
> > - Deltas are rounded to whole shares.
> > - The gain to date is the value of the shares, less the loan with interest, less the value of the calls.
> > - The dealer buys after a rise and sells after a fall.
> > - The gain falls by about $\$140$ in week 3, when the stock moves most. A seller of options is short gamma, so a large move costs it money.
> > - The result stays near zero while the value of the calls ranges from $\$1{,}832$ to $\$4{,}309$.

## Rebalancing more often

A hedge is exact only if trading is continuous. For a fixed option, the standard deviation of the final hedging error falls roughly with the square root of the number of rebalances. Halving the error takes about four times as many trades, and each trade has a cost.

> [!example]- How much does the error fall as rebalancing becomes more frequent? {Example}
> The three-month call above was hedged on $40{,}000$ simulated paths, with no trading costs and a realized volatility equal to $30\%$.
>
> | Rebalances | Standard deviation of the error per call |
> | ---: | ---: |
> | 13 | $\$0.70$ |
> | 52 | $\$0.36$ |
> | 208 | $\$0.18$ |
>
> - Each row uses four times as many trades as the row above and has about half the error.
> - The average error was close to zero in each case.

Some programs rebalance at fixed times. Others wait until delta has moved by a set amount, which saves trades in a calm market and adds them in a volatile one.

## When it fails

- **Realized volatility is above the assumed volatility.** With $36\%$ realized in the example and 208 rebalances, the dealer loses about $\$0.60$ a call on average.
- **Prices jump.** The hedger has no chance to trade during the move. See [[Jump Diffusion]].
- **The instruments don't match.** The hedge leaves [[Basis Risk|basis risk]] when the liability follows a fund and the hedge follows an index.
- **Markets become illiquid.** The hedger has to trade at poor prices, or cannot trade at all.
- **The liability changes.** Lapses, withdrawals and deaths alter the number of contracts that need a hedge.

## Capital credit in Canada

OSFI's LICAT guideline lets a life insurer reduce its equity risk requirement for segregated fund guarantees that are dynamically hedged, once OSFI has confirmed that its conditions are met. The program must have been in place for at least three years. Its quarterly hedge effectiveness must have been between $70\%$ and $130\%$ in those of the last 12 quarters in which the hedged liabilities changed by more than $10\%$.

[[Static Hedging]] compares the two approaches side by side.

> [!trap] Treating a dynamic hedge as a bought option
> A bought option fixes the cost on the first day. The cost of a dynamic hedge depends on the volatility that occurs over its life, and is known only at the end.
