---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:f6b3de6b2f5399c06361cde397838639bfc74ddf3cd9932a74059579293edd61
  sources:
    - "PRA, The impact of climate change on the UK insurance sector (Sept 2015), chapter 5, pp. 59-66, sha256:c9f7286c3fcdd1e3fa50d12c8feba8b596a9813a26c7443ffc821ddf7069e777 — https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/publication/impact-of-climate-change-on-the-uk-insurance-sector.pdf?la=en"
    - "OSFI, Guideline B-15, Climate Risk Management, definitions, sha256:b9be656f0dcb6e56d0be49d31b1dce0ef1941950fdb8db99e37018f33142c838 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/climate-risk-management"
    - "OSFI, Guideline B-15: Climate Risk Management, definitions of climate-related risks; Annex 1-2, sha256:a2ba55a784ec343f15c53d0b65ed4f1ba8c82f8638f6d1f0633c317092b0e53b — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/climate-risk-management"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Climate Liability Risk.md
---

**Climate Liability Risk** is the risk that people who have suffered loss from climate change seek to recover it from those they hold responsible, and that the cost reaches an insurer. An insurer can meet it through the liability policies it sells or as a defendant itself.

It follows from the other two climate risks. OSFI's Guideline B-15 says that [[Physical Risk|physical]] and [[Transition Risk|transition]] risks can both lead to liability risks.

| Route | Who pays |
| --- | --- |
| A policyholder is sued over climate change | The insurer, under a policy such as [[Directors and Officers Liability Insurance|D&O]], professional indemnity or general liability |
| The insurer is sued for how it managed or disclosed its own climate risks | The insurer and its directors |

## Grounds for a claim

The Prudential Regulation Authority (PRA) in the United Kingdom set out three grounds in its 2015 report on insurers:

| Ground | The complaint | How hard to prove |
| --- | --- | --- |
| **Failure to mitigate** | The defendant's emissions helped cause the loss | Hardest. A duty of care and a causal link to one emitter are both difficult to show |
| **Failure to adapt** | The defendant did not allow for climate change in its decisions or advice | Easier, because it uses ordinary negligence and directors' duties |
| **Failure to disclose or comply** | The defendant misled investors or broke a rule | The PRA thought this ground might develop fastest |

> [!example]- Which ground does each of these claims rest on, and which policy could respond? {Example}
> 1. A town sues an oil producer for the cost of a sea wall.
> 2. A building owner sues an engineer whose drainage design used out-of-date rainfall figures.
> 3. Shareholders sue a utility's directors, saying the annual report hid its exposure to a carbon price.
>
> > [!answer]-
> > - 1: failure to mitigate, under the producer's general liability policy.
> > - 2: failure to adapt, under the engineer's professional indemnity policy.
> > - 3: failure to disclose, under the utility's D&O policy.
> > - Claims 2 and 3 have the better chance of success. Whether any policy pays depends on its wording and exclusions.

## At a life insurer

A life insurer doesn't usually sell the liability policies in the first route. It can still meet this risk in two ways:

- **As a defendant.** It is sued over its own conduct. B-15 gives the example of a board that is seen as failing in its legal obligations to manage climate risk, with legal action against the board and harm to the institution's name.
- **As an investor.** A company whose bonds or shares it holds loses a climate case, and the holding loses value. The insurer pays nothing to the claimant.

The product most open to a claim is one sold on its climate features, such as a segregated fund described as low in carbon. A description that overstates what the fund does is **greenwashing**.

> [!example]- How does each event reach this life insurer? {Example}
> 1. A court orders an oil producer to pay for flood defences, and the bonds that the insurer holds fall by 20%.
> 2. Policyholders sue because a "fossil-free" segregated fund held shares in a gas pipeline.
> 3. Shareholders sue the directors for leaving a known climate exposure out of the annual report.
>
> > [!answer]-
> > - 1: as an investor. The loss shows up as [[Credit Risk|credit]] and [[Market Risk|market]] risk.
> > - 2: as a defendant, on the failure-to-disclose ground.
> > - 3: as a defendant, on the same ground. The insurer's own directors and officers insurance may pay part of the cost.

## Why it is hard to price and reserve

The claims take years to appear and longer to settle, and there is little experience to work from. In 2015 the PRA knew of no such claim that an insurer had paid. It still treated the risk as serious, because asbestos and pollution had also produced large claims from policies written long before.

Many policyholders could be sued on the same ground at once. One court decision could therefore turn a book of separate policies into a single accumulation.

> [!example]- How much could one adverse decision cost this insurer? {Example}
> The insurer covers the directors of 40 energy companies with a limit of $\$10$ million each. In a scenario, a court accepts the first failure-to-disclose claim. A quarter of the companies are then sued, and the average loss is 60% of the limit.
>
> > [!answer]-
> > - Companies sued: $0.25(40) = 10$.
> > - Loss: $10(0.60)(10) = \$60$ million, before reinsurance.
> > - The policies looked like 40 separate risks, but one decision links them.
> > - The insurer should count them as one accumulation, and check whether its reinsurance treats them as one event.

## Managing it

- Track the total limits exposed to one ground of claim across all lines.
- Review the wording and exclusions, and consider **claims-made** policies, which respond to claims made in the policy period and so shorten the tail.
- Add a litigation scenario to the [[ORSA]].
- Keep the insurer's own climate disclosure accurate, since it can be a defendant too.

> [!trap] Setting the risk to zero because no claims have been paid
> A long delay before the first claim is a feature of this risk. An empty claims history is weak evidence.
