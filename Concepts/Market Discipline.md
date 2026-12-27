---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:192a30e063b792afec33b3fe34402981d592e56470318c0a18c2b9539d5264f1
  sources:
    - "Eling, What Do We Know About Market Discipline in Insurance?, CAS copy, sections 1 to 6, sha256:947de412a0d178b14d10b013ca9c52a38df47c8e40cbabf1688264ad7b99f4a6 — https://www.casact.org/sites/default/files/2021-05/6I_Eling_1.pdf"
    - "IAIS, Insurance Core Principles and ComFrame (December 2024), 19.0 and 19.5, pp. 302 to 310, sha256:a380ef874c62e97932f4151abbb1b4f60623cb8b4171bf3769b2fcdbd32547f9 — https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Market Discipline.md
---

**Market Discipline** is the ability of customers, investors, intermediaries and evaluators such as a [[Rating Agency|rating agency]] to monitor an [[Insurer|insurer]] and influence how it is managed. It works beside [[Insurance Regulation|insurance regulation]], and regulators strengthen it mainly by requiring public disclosure.

Market discipline needs two steps, and it fails if either is missing:

1. **Monitoring.** The stakeholder sees a change in the insurer's risk, from a financial report, a rating or complaint statistics.
2. **Influence.** The stakeholder acts on it, and the insurer or its regulator responds.

> [!example]- Did market discipline work in each of these cases? {Example}
> 1. A reinsurer's rating is cut. Its clients move their treaties elsewhere, and its managers raise capital to recover the rating.
> 2. An insurer's published solvency ratio falls sharply. Its customers know that a protection scheme pays all their claims, and none of them leaves.
> 3. An insurer hides a loss inside a complex [[Reinsurance|reinsurance]] arrangement that its published accounts do not explain.
>
> > [!answer]-
> > - Case 1: yes. The clients monitored through the rating, and their leaving changed what the managers did.
> > - Case 2: no. The information was public, but customers had no money at risk, so nobody used it to influence the insurer.
> > - Case 3: no. Stakeholders could not see the risk, so the monitoring step failed.

## How strong it is for each stakeholder

A stakeholder shows discipline through **price**, by paying less for a weaker insurer, or through **quantity**, by buying less from it or leaving. Its strength in insurance differs by stakeholder:

| Stakeholder | Relevance in insurance |
| --- | --- |
| Customers | High |
| Agents and brokers | High |
| Rating agencies | High |
| Stockholders | Limited |
| Bondholders | Limited |
| Auditors and analysts | Limited |

Discipline also depends on the business. It is stronger for commercial than for personal lines, for reinsurance than for primary insurance, for stock than for mutual insurers, and for standard than for complex products.

## How regulators impose it

Regulators make monitoring possible by controlling what an insurer must publish or file:

- **Financial reporting.** Audited accounts and public solvency figures let customers, brokers and rating agencies compare insurers. Public disclosure is the third pillar of a three-pillar regime, after minimum financial requirements and supervisory review. [[Solvency II]] and China's C-ROSS both have it.
- **Rating agencies.** China's third pillar uses credit ratings, and communication between the regulator and the market, as well as disclosure.
- **Product and rate filing.** The regulator reviews policy wording or [[Rate Filing|rates]] before or after sale, because a customer often cannot judge them.

Disclosure works through the market, while a filing rule replaces part of the market's judgment with the regulator's. In a competitive market, price and product controls can reduce efficiency and innovation, so economists see little reason to regulate prices there. The case for regulating solvency and conduct is stronger, because customers find both hard to judge.

## What weakens it

- **Guarantee schemes.** A customer whose claims are protected has less reason to look at the insurer's strength. This is a form of [[Moral Hazard|moral hazard]].
- **Too big to fail.** Stakeholders who expect a government rescue stop monitoring.
- **Complexity.** Reinsurance arrangements and internal models can hide the insurer's risk.
- **Compulsory cover.** A driver who has few assets to protect and must buy liability insurance looks for the lowest price.

Market discipline cannot replace regulation. A person injured by an insured driver never chose the driver's insurer, and so never accepted its low level of safety.

> [!trap] Treating public disclosure as market discipline
> Disclosure only makes monitoring possible. An answer should also say who uses the information, what they have at risk and how their reaction changes the insurer.
