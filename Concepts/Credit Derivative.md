---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:922ea53cdc5ea2c43a50955585fbfa24fdb6639eb879812e7c6e2481179ca99b
  sources:
    - "Lesniewski, Interest Rate and Credit Models, Lecture 3 (Baruch, 2019), pp. 3-26 and 41-45, sha256:cd4a2b97f7a5439c3d6dfdf2d9413b7c1835c80d1a74a7bd6c120dc6e6099758 — https://mfe.baruch.cuny.edu/wp-content/uploads/2019/12/IRC_Lecture3_2019.pdf"
    - "OCC Bulletin 1996-43, Credit Derivatives: Guidelines for National Banks, types of credit derivatives; counterparty risk, sha256:ba6553dca69b38d6f456465b2bdc359b543f6cc07c78d4a1d9e0164b46d4ce8d — https://occ.gov/news-issuances/bulletins/1996/bulletin-1996-43.html"
    - "Bank for International Settlements, International finance through the lens of BIS statistics: derivatives markets, Quarterly Review (December 2025), central clearing of credit derivatives, sha256:d787247e69b011ea48ee28d3b2e2d4221108c9f66ed925df73754f2f6077d3c5 — https://www.bis.org/publ/qtrpdf/r_qt2512d.htm"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Credit Derivative.md
---

A **Credit Derivative** is a contract whose payoff depends on whether a borrower defaults or on how its credit quality changes. The borrower is called the **reference entity** and isn't a party to the contract. The contract moves [[Credit Risk|credit risk]] from one party to another without the loan or bond being sold.

## Credit default swap

A **credit default swap** (CDS) is the most common credit derivative. The **protection buyer** pays a regular premium. If a credit event occurs before the contract ends, the **protection seller** pays

> $$L\,(1 - R)$$

- $L$ is the notional amount.
- $R$ is the recovery rate, the value of the defaulted debt as a fraction of its face value.

The premiums then stop. Credit events are defined in the contract, and usually include bankruptcy and failure to pay. Settlement can be physical, where the buyer hands over the defaulted bond for its face value, or in cash.

> [!example]- What does each side pay if the bond issuer defaults after 16 months? {Example}
> An insurer owns $\$10$ million of a company's bonds. It buys five-year protection on $\$10$ million at a spread of $3\%$ a year, paid quarterly. The company defaults 16 months later, and its bonds recover $45\%$.
>
> > [!answer]-
> > - Each quarterly premium is $10{,}000{,}000(0.03)(0.25) = \$75{,}000$.
> > - The insurer has paid five premiums, $\$375{,}000$, and owes one month more, $\$25{,}000$.
> > - The seller pays $10{,}000{,}000(1 - 0.45) = \$5.5$ million.
> > - The bonds are worth $\$4.5$ million, so the insurer holds $\$10$ million in total, less the $\$400{,}000$ of premiums.

## CDS spread

The **par spread** is the premium rate that makes a new CDS worth zero. It sets the expected value of the premiums equal to that of the default payment. If defaults are settled at the end of the year and premiums are paid only by survivors, it is

> $$s = \frac{(1 - R)\sum_{t}P(0, t)\left[Q(t-1) - Q(t)\right]}{\sum_{t}P(0, t)\,Q(t)}$$

- $P(0, t)$ is the price today of a zero-coupon bond that pays $1$ at $t$.
- $Q(t)$ is the risk-neutral probability that the reference entity survives to $t$.

With a constant rate of default $\lambda$, called the hazard rate, the spread is close to

> $$s \approx (1 - R)\,\lambda$$

> [!example]- What is the par spread on this three-year CDS? {Example}
> The reference entity defaults with probability $2\%$ in each year it reaches. The recovery rate is $40\%$ and the continuously compounded risk-free rate is $4\%$. Premiums are annual.
>
> > [!answer]-
> > - The survival probabilities are $0.98$, $0.9604$ and $0.9412$, and the discount factors are $0.9608$, $0.9231$ and $0.8869$.
> > - The premiums are worth $0.9608(0.98) + 0.9231(0.9604) + 0.8869(0.9412) = 2.6629$ for each unit of spread.
> > - The default payment is worth $0.6\left[0.9608(0.02) + 0.9231(0.0196) + 0.8869(0.0192)\right] = 0.03261$.
> > - The par spread is $0.03261/2.6629 = 1.22\%$.
> > - The short formula gives $0.6 \times 2.02\% = 1.21\%$, with $\lambda = -\ln(0.98)$.

The short formula also reads a default rate out of a market spread. A spread of $2\%$ with $R = 40\%$ implies $\lambda = 0.02/0.6 = 3.33\%$, or a $15.4\%$ chance of default within five years.

## Value after the trade

If the market spread moves, an existing CDS gains or loses value. To the protection buyer it is worth

> $$L\,(s_{\text{now}} - s_{\text{contract}}) \times A$$

- $A$ is the present value of $1$ a year paid until default or the end of the contract.

The buyer gains when the reference entity's credit gets worse, even if it never defaults.

## CDS and insurance

| | Credit default swap | Insurance policy |
| --- | --- | --- |
| Loss to the buyer | Not needed: the buyer may not own the debt | Needed: the policyholder must suffer the loss |
| Changes in value | Marked to market | Not marked to market |
| Transfer | Can be traded | Can't be traded |
| Ending it early | Settle at the current market value | Stop paying the premium |

## Other credit derivatives

| Contract | What it does |
| --- | --- |
| Total return swap | One side pays all of an asset's return, including price changes. The other pays a fixed or floating rate |
| CDS index | Gives protection on a list of borrowers in one contract |

## Uses and remaining risk

- A lender keeps a client's loan but hedges its default.
- A party to a [[Swap|swap]] buys protection on the other party, so that a default doesn't cost it the gains it is owed.
- An investor sells protection to earn the spread, which takes on credit risk without buying a bond.

Protection is only as good as its seller. If the seller fails when the reference entity does, the buyer may get nothing, so [[Counterparty Risk|counterparty risk]] remains. Many CDS now go through [[Central Clearing|central clearing]] for that reason.

> [!trap] Long the CDS is short the credit
> The protection buyer is called long the CDS. It gains when the borrower's credit gets worse, the opposite of someone who owns the bond.
