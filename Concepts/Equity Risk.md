---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:68dd9a27efe7d384ef3a7e69492893d8c769b114c6378352b07bf4a6c7134007
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test (2025), sections 5.2 and 5.2.1, pp.110-111; section 7.2.2, p.150, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf"
    - "SOA, INV 201 March 2026 solutions, Question 7(b), p.27, sha256:e9bf394ca329d071b3a527a5fe3a79b81d6853d279c0ca36de62e6e3528e69cd — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-inv201-solution.pdf"
    - "Milliman, How effective is variable annuity guarantee hedging? (2016), pp.3 and 8, sha256:c150f51ce833e0e0c1410d184e53caa93b99101c1a0c485fd621d9651c1191fc — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/variable-annuity-guarantee-hedging.pdf"
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 6, Propositions 6.1 and 6.4, sha256:167696a4bbddc0a46390bb60e20e70fa3912df0a1ff520012d1405561eba3b38 — https://personal.ntu.edu.sg/nprivault/MA5182/black-scholes-pde.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Equity Risk.md
---

**Equity Risk** is the risk of loss from changes in the prices of equities and of the derivatives written on them. It has a systematic part, which moves the whole market, and a specific part, which belongs to one company. An insurer carries equity risk in the shares it owns and in the guarantees it writes on policyholders' funds.

## Equity risk in insurance guarantees

A maturity guarantee on a [[Equity-Linked Insurance|variable annuity]] gives the policyholder a [[Put Option|put]] on the fund. The insurer is short that put, so its liability grows as equity prices fall. If $V$ is the liability and $S$ the fund value per unit, the equity exposure in dollars is

> $$\text{Dollar delta} = S\,\frac{\partial V}{\partial S}$$

- A negative figure means that the liability rises when the fund falls.

An [[Indexed Annuity|indexed annuity]] has the opposite exposure. The insurer owes more when the index rises, and is short a call.

> [!example]- How large a futures position hedges this guarantee, and what does it miss in a 20% fall? {Example}
> An insurer guarantees that a $\$100$ million fund will be worth at least $\$100$ million in 10 years. It expects $90\%$ of the contracts to be in force then. The fund tracks an index and pays fees of $2\%$ a year. Use Black-Scholes with $r = 3\%$ and $\sigma = 18\%$. The put is worth $\$13.84$ per $\$100$ of fund, with a delta of $-0.2642$.
>
> > [!answer]-
> > - The liability is $0.90 \times 13.84 = \$12.45$ million.
> > - Its dollar delta is $0.90 \times (-0.2642) \times 100 = -\$23.8$ million.
> > - The hedge is to short index futures on $\$23.8$ million of the index.
> > - If the index falls $20\%$ at once, the put is worth $\$20.28$ and the liability rises by $0.90(20.28 - 13.84) = \$5.80$ million.
> > - The futures gain $20\% \times 23.8 = \$4.76$ million.
> > - The hedge misses $\$1.05$ million. Delta changes during the fall, and this is the cost of the insurer's short gamma.

## Equity prices and volatility together

Equity volatility tends to rise when prices fall, and a long-dated put is sensitive to volatility. OSFI's LICAT guideline applies a fall in equity prices and a rise in implied volatility at the same time to segregated fund guarantees.

> [!example]- What does a rise in volatility add to the loss? {Example}
> Use the guarantee above. The index falls $20\%$ and the volatility in the valuation rises from $18\%$ to $22\%$.
>
> - The put is now worth $\$23.56$ per $\$100$ of the original fund.
> - The liability rises by $0.90(23.56 - 13.84) = \$8.75$ million.
> - The futures still gain $\$4.76$ million, so the loss after hedging is $\$3.99$ million.
> - Futures have no vega. Covering this part needs options.

## Ways to manage it

- **[[Dynamic Hedging|Dynamic hedging]]** with index futures offsets delta, and needs rebalancing.
- **[[Static Hedging|Static hedging]]** with options bought at the start offsets delta, gamma and vega together, at the price of the options.
- **Product design** limits the guarantee through its level, fees and fund choices.
- **Capital** absorbs what is left.

The hedge is seldom perfect, because the policyholders' funds don't move exactly with the index. That gap is [[Basis Risk|basis risk]].

## Capital for equities owned

LICAT sets the required capital for common shares as a factor times their market value:

| Shares | Factor |
| --- | ---: |
| Listed, developed market | $35\%$ |
| Unlisted or a substantial investment, developed market | $40\%$ |
| Listed, other market | $45\%$ |
| Unlisted or a substantial investment, other market | $50\%$ |

A substantial investment here is a large ownership interest without control.

> [!trap] Hedging the whole fund value
> The hedge is sized by the liability's dollar delta. Shorting $\$100$ million of futures against the guarantee above would leave the insurer with a large loss when the market rises.
