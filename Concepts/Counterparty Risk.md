---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a3b901b56f2616062490fb1238c5d8115a6a5665ac7f87615962c8fefa4190a5
  sources:
    - "BIS, Basel Framework CRE50, paragraphs 50.1, 50.15-50.18, 50.26, 50.28, 50.32, 50.35-50.36, sha256:2de98610a89dab143627a20eecb45a3c1064fec547ecde35f49878139037d15b — https://www.bis.org/committees/bcbs/basel-framework/81382/chapter.pdf"
    - "Glasserman and Yang, Wrong-Way Risk in Measuring Counterparty Risk, OFR Working Paper 15-16, pp.4 and 7 of the paper, sha256:ba6ae763ba6ca3e6e4080953a9f78cc15262d0f5dc5733810405517d1e351d37 — https://www.financialresearch.gov/working-papers/files/OFRwp-2015-16_Wrong-Way-Risk-in-Measuring-Counterparty-Risk.pdf"
    - "BIS, Basel Framework MAR50 (December 2019 version), MAR50.3, sha256:797be9d2421a639d9bf825a7248a6cb391207e3ee6d1a77f71c40dff011bd3b3 — https://www.bis.org/committees/bcbs/basel-framework/81302/chapter-no-footnotes.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Counterparty Risk.md
---

**Counterparty Risk** is the risk that the other party to a derivative or a similar contract defaults before its last payment is made. The loss occurs only if the contract is worth something to the surviving party at that moment. The exposure at any time $t$ is

> $$\max(V_t,\, 0)$$

- $V_t$ is the value of the contract to the surviving party.

A loan puts only the lender at risk. A [[Swap|swap]] can be worth something to either side, so each side is exposed to the other, and the size of the exposure changes with market prices.

## Netting and collateral

A **netting agreement** lets all contracts with one counterparty be settled as a single amount if it defaults. Without one, the survivor could owe the full amount on its losing contracts while waiting as a creditor for the winning ones.

> [!example]- What does this insurer lose if its dealer defaults today? {Example}
> An insurer has four swaps with one dealer. Their values to the insurer are $+\$8$ million, $-\$5$ million, $+\$3$ million and $-\$4$ million. Assume that nothing is recovered.
>
> - Without netting, the exposure is $8 + 3 = \$11$ million.
> - With netting, it is $\max(8 - 5 + 3 - 4, 0) = \$2$ million.
> - If the dealer has also posted $\$1.5$ million of collateral, the exposure is $\$0.5$ million.

Under a **margin agreement**, a party posts [[Daily Settlement|variation margin]] when the exposure to it goes above a set threshold. Some exposure remains, from the threshold and from price moves between the last margin payment and the closing of the contracts.

## The cost of counterparty risk

The **credit valuation adjustment** (CVA) is the amount by which the possible default of the counterparty reduces the value of the contracts. Split the life of the contracts into periods ending at $t_1, \dots, t_n$. The formula below assumes that a default falls at the end of a period, that the exposure doesn't depend on the counterparty's credit quality, and that the surviving party itself cannot default:

> $$\text{CVA} = \text{LGD}\sum_{i=1}^{n} D(t_i)\,\text{EE}(t_i)\,q_i$$

- $\text{LGD}$ is the loss given default, as a share of the exposure.
- $D(t_i)$ is the risk-free discount factor for $t_i$.
- $\text{EE}(t_i)$ is the expected exposure at $t_i$, the mean of $\max(V_t, 0)$.
- $q_i$ is the probability, implied by credit spreads, that the counterparty defaults in period $i$.

> [!example]- What is the CVA on this three-year swap? {Example}
> The expected exposure is $\$3$ million in year 1, $\$4$ million in year 2 and $\$2.5$ million in year 3. The counterparty defaults with probability $2\%$ in each year that it survives to. The loss given default is $60\%$, defaults are treated as falling at year end, and $r = 3\%$.
>
> > [!answer]-
> > - The probabilities of default in the three years are $0.02$, $0.98(0.02) = 0.0196$ and $0.98^2(0.02) = 0.0192$.
> > - Year 1 contributes $0.6(0.9704)(3)(0.02) = \$0.0349$ million.
> > - Year 2 contributes $0.6(0.9418)(4)(0.0196) = \$0.0443$ million.
> > - Year 3 contributes $0.6(0.9139)(2.5)(0.0192) = \$0.0263$ million.
> > - The CVA is $\$0.106$ million.

## Wrong-way risk

**Wrong-way risk** arises when the exposure grows as the counterparty becomes more likely to default. It is general when default is linked to market conditions as a whole. It is specific when the link comes from the contract itself, such as a put bought from a company on its own shares. The formula above then understates the CVA.

## Managing it

- Require collateral, with a lower threshold if the counterparty is downgraded.
- Net all contracts under one agreement.
- Buy protection with a credit default swap, a [[Credit Derivative|credit derivative]], on the counterparty.
- Make the contract's terms depend on a minimum credit rating.
- Use [[Central Clearing|central clearing]], which replaces the counterparty with a clearing house.

A hedging program depends on this. An insurer needs its hedge gains most after a market fall. If a dealer is also more likely to fail then, the insurer faces wrong-way risk.

> [!trap] Using the notional amount as the exposure
> The notional sets the size of the payments. The exposure is the positive value of the contract, which is usually a small part of the notional.
