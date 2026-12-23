---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5f5b822c54cf1148bdb6d765bb80afbdb0b475379abeb9268b77b6c036222b28
  sources:
    - "Friedland, Reserving for Reinsurance (CAS Exam 7 study note, 2022), PDF pp.21-23, 66-67 — https://www.casact.org/sites/default/files/2022-11/Exam7_Study_Note_Friedland.pdf (sha256 6da495a26206ececf40a3c3fc8fb3db04556c940242f5bcffe2b21b7e4445ceb)"
    - "Clark, Basics of Reinsurance Pricing (CAS study note, rev. 2014), s.5A, PDF pp.43-46 — https://www.casact.org/sites/default/files/old/studynotes_clark_2014.pdf (sha256 1c4429fee538cc8d90157c1849ca689a3a2173a2670fc57f212d866b493e2c63)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Catastrophe Reinsurance.md
---

A **Catastrophe Reinsurance** treaty is [[Excess of Loss|excess of loss reinsurance]] that pays an insurer for the accumulation of its losses from one catastrophic event, once their total exceeds a retention. The event can be natural, such as a hurricane or an earthquake, or man-made, such as a terrorist attack. The cover is also called a catastrophe cover or cat excess of loss.

> $$\text{Ceded Loss} = \min\big(\text{Limit},\ \max(0,\ \text{Subject Loss} - \text{Retention})\big)$$

- $\text{Subject Loss}$ is the insurer's loss from the event on all covered policies together, usually after its other reinsurance has paid.
- $\text{Retention}$ and $\text{Limit}$ apply to the event, not to each policy.

Reinsurance that pays first and so reduces the loss passed to the catastrophe treaty is said to **inure to the benefit** of that treaty. A [[Surplus Share|surplus share]] or per-risk excess treaty typically does.

> [!example]- After a wildfire, how much does each treaty pay and what does the insurer keep? {Example}
> An insurer has per-risk cover of $\$1$ million excess of $\$1$ million, which inures to the benefit of a catastrophe treaty of $\$40$ million excess of $\$10$ million. The fire causes 60 losses of $\$0.5$ million and 24 losses of $\$2$ million.
>
> > [!answer]-
> > - The total loss is $60 \times 0.5 + 24 \times 2 = \$78$ million.
> > - The per-risk cover pays $24 \times 1 = \$24$ million, which leaves a subject loss of $\$54$ million.
> > - The catastrophe treaty pays $\min(40,\ 54 - 10) = \$40$ million.
> > - The insurer keeps $\$14$ million: the $\$10$ million retention and $\$4$ million above the treaty's limit.

## Reinstatement

One large event can use up the whole limit. Most catastrophe treaties therefore restore it after a loss, often for an extra premium. [[Reinstatements]] covers the premium and the limit it produces for the year.

An actuary tracks reinstatement premium separately. It appears only after a loss, so mixing it with other premium distorts the relationship between premiums and losses.

## Losses-occurring or risks-attaching

A treaty covers either events during its term or events on policies written during its term, as [[Losses-Occurring-During and Risks-Attaching]] explains. The choice matters for a catastrophe treaty because a single event strikes policies written in two treaty years.

> [!example]- How much is recovered on each basis? {Example}
> An insurer renews a $\$10$ million excess of $\$20$ million treaty every 1 January. A storm on 15 March causes $\$30$ million of loss on policies written last year and $\$30$ million on policies written this year.
>
> > [!answer]-
> > - On a losses-occurring basis, this year's treaty covers the whole event. It pays $\min(10,\ 60 - 20) = \$10$ million, and the insurer keeps $\$50$ million.
> > - On a risks-attaching basis with no clause sharing the event, each year's treaty applies its own retention to its own policies and pays $\min(10,\ 30 - 20) = \$10$ million. The recovery is $\$20$ million and the insurer keeps $\$40$ million.

A risks-attaching treaty can therefore make the reinsurer pay two limits for one event. Many treaties include an **interlocking clause**, which shares the loss between the two contracts.

## Pricing

Past losses alone rarely support a price, so [[Catastrophe Modelling|catastrophe models]] are the usual basis. The model gives the average annual loss to the layer, as in [[Catastrophe Expected Loss Cost]]. It must reflect the inuring reinsurance and any exposure the model leaves out, such as fire following an earthquake.

## Unpaid claims

Triangles of catastrophe losses develop erratically. An ice storm in January is nearly settled by December, while a hurricane in December has barely been reported. The [[Chain Ladder Method|chain ladder method]] can fail for this reason, and many actuaries take catastrophe losses out of the triangle.

Reinsurers commonly estimate these losses one event and one contract at a time, from the ceding insurers' reports and the exposures in the area. Soon after the event, when adjusters may not have reached the area, a catastrophe model can supplement that information.

> [!trap] Applying the retention to each policy
> A house with a $\$2$ million loss does not trigger a treaty with a $\$10$ million retention, but a hundred such houses in one storm do. The losses are added across policies first, and the retention is taken once.
