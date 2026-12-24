---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:6ae6078b4301b41e6ed11a633ac61cd214534573548a58217953e919d84dc81f
  sources:
    - "IAIS, Holistic Framework for Systemic Risk in the Insurance Sector (Nov 2019), paragraphs 15-17, 22-23, 29-32, sha256:ba5872a8bde2a1f4462a489acb87a1033a37e7cd80a38548e35ac6d77851b058 — https://www.iais.org/uploads/2022/01/191114-Holistic-Framework-for-Systemic-Risk.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Systemic Risk.md
---

**Systemic Risk** is the risk that all or part of the financial system is damaged badly enough to disrupt financial services and harm the wider economy. It concerns the system, and not the losses of any one insurer. This is the sense used by supervisors such as the International Association of Insurance Supervisors (IAIS), whose 2019 framework is followed here.

The word has other meanings nearby:

| Term | Meaning |
| --- | --- |
| Systemic risk | Damage to the financial system that spreads to the economy |
| Systematic risk | Risk that a larger portfolio does not reduce, the opposite of [[Specific Risk|specific risk]] |
| [[Internal Systemic Risk|Internal]] and [[External Systemic Risk|external systemic risk]] | Two sources of uncertainty in a reserve, in the Marshall risk margin framework |

Many books, including those behind [[Risk Classifications]], also write *systemic* where this table says *systematic*. Read the sentence around the word to see which is meant.

## Two sources

1. **One institution.** Its failure harms others because of its size, its complexity, its links to other firms, or the lack of anyone to take its place.
2. **Many institutions together.** Each is sound alone, but they hold the same exposures or react in the same way, so they act as one large firm would.

> [!example]- Which source of systemic risk is each of these? {Example}
> 1. The only large writer of a type of marine cover closes, and ships cannot sail without it.
> 2. Forty life insurers hold the same low-rated bonds and all sell when the bonds are downgraded.
>
> > [!answer]-
> > - 1: one institution. Nobody else can replace the service.
> > - 2: many institutions together. None of the forty is large enough to matter alone, but their sales push the price down for everyone.

## How it spreads

The IAIS names the ways an insurer's distress can reach the system:

- **Asset sales.** A large or shared sale of assets lowers prices, which weakens others who hold them.
- **Exposures.** Those who lent to, insured with or traded with the insurer take losses, which is [[Contagion Risk|contagion]].
- **Critical functions.** A cover that the economy needs stops being offered, as could happen in catastrophe, marine, aviation, export credit or mortgage guarantee insurance.

The activities that make this more likely include heavy [[Liquidity Risk|liquidity risk]], strong links to banks and markets, and products whose value moves with the whole economy. The IAIS notes that insurance also supports stability, because it pools and diversifies risks and is a source of long-term funding.

## What an insurer does about it

An insurer cannot diversify the risk away. It can limit its largest counterparties, hold enough liquid assets to avoid a forced sale, and test scenarios in which markets, reinsurers and claims all turn bad at once.

> [!example]- Why does this scenario cost more than the sum of its three stress tests? {Example}
> An insurer tested three events separately: a 20% fall in shares cost $\$30$ million, the failure of a reinsurer cost $\$25$ million, and a surge in directors' liability claims cost $\$15$ million. A financial crisis would bring all three, with another $\$10$ million from selling bonds quickly at low prices.
>
> > [!answer]-
> > - The separate tests sum to $30 + 25 + 15 = \$70$ million, and the crisis costs $\$80$ million.
> > - The extra $\$10$ million comes from the way the events act on each other, since the claims must be paid while asset prices are down.
> > - A model that treats the three as independent would also give the joint event almost no chance, although one cause sets off all of them.
