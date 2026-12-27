---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:195ab78c807156081dd1abda08d11a5531f1735c34db351d4ff85025569bb623
  sources:
    - "ACLI Life Insurers Fact Book 2025, chapter 6, printed pp.80-82 — https://www.acli.com/-/media/public/pdf/news-and-analysis/publications-and-research/2025fb/6_reinsurance_acli_fact_book_2025.pdf (sha256 de68f5b9131d7b3c9420c6d257dd442c64f628d1b1deef63121b1fad93e557b9)"
    - "SOA, CP 341 Curated Past Exam Questions and Solutions, September 2026, PDF pp.8-9, 17-18, 56 and 87 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-341-questions.pdf (sha256 94be26207a669e8837c8899f7115605d0c9c9691a3a07ace1a73168381da3491)"
    - "SOA, Life Reinsurance Treaty Recapture (2020), PDF pp.30-31 and 39 — https://www.soa.org/globalassets/assets/files/resources/research-report/2020/life-reinsurance-treaty-recapture.pdf (sha256 cc1f7c872bf6d3f7453ceb2b75463183af7f8fefdad960b3bd44e8ac24512270)"
    - "American Academy of Actuaries, YRT Reinsurance Treatment Under VM-20 (July 2025), slides 3-6 — https://actuary.org/wp-content/uploads/2025/08/Life-Presentation-YRTReinsurance.pdf (sha256 9097c25702f27a315bd5668f8ce5283157435721ed2a619195f4b1b656acb854)"
    - "NAIC Valuation Manual, 2025 edition, NAIC posting, VM-20 Section 8.B, PDF p.80 — https://content.naic.org/sites/default/files/pbr-data-valuation-manual-2025-edition.pdf (sha256 d48f5ee7576b92c76d2e60f9dac51134d4240c32ff98653afbe6d8bb28191add)"
    - "NAIC Life and Health Reinsurance Agreements Model Regulation (MO-791, October 2002), NAIC posting, Section 3, p.1 — https://content.naic.org/sites/default/files/model-law-791.pdf (sha256 8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56)"
    - "NAIC Statutory Accounting Principles Working Group, agenda item 2024-06, Risk Transfer Analysis on Combination Reinsurance Contracts, NAIC posting, scope question and answer on YRT and nonproportional treaties — https://content.naic.org/sites/default/files/inline-files/24-06%20-%20RT%20YRT-Combo%20contracts_0.docx (sha256 1e966166a1d0692ad56a510f8846a8fb584a3c5f2e87d4205a7b6243d1096b57)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Yearly Renewable Term Reinsurance.md
---

**Yearly Renewable Term Reinsurance** (YRT) is life reinsurance in which the reinsurer covers only the mortality risk on the ceded amount, for a premium that changes each year with the insured's age. The ceding insurer keeps the policy reserve, the assets behind it, and the lapse and investment risks.

The reinsurer covers the net amount at risk, the part of the death benefit not already funded by the reserve. For a policy with face amount $F$ and ceded share $s$, the reinsurance premium in year $t$ is

> $$\text{Premium}_t = q_t\, s\,(F - V_t)$$

- $q_t$ is the YRT rate per dollar at risk in year $t$, from the treaty's rate table.
- $V_t$ is the policy reserve or cash value the treaty uses in year $t$.

> [!example]- How do the premium and the insurer's own exposure change over three years on this policy? {Example}
> An insurer issues a $\$2{,}000{,}000$ whole life policy and cedes 75% on a YRT basis. The figures per $\$1{,}000$ are:
>
> | Year | Reserve per $\$1{,}000$ of face | YRT rate per $\$1{,}000$ at risk |
> | --- | --- | --- |
> | 1 | 10 | 0.80 |
> | 2 | 30 | 0.95 |
> | 3 | 55 | 1.15 |
>
> > [!answer]-
> > | Year | Net amount at risk ceded | Reinsurance premium |
> > | --- | --- | --- |
> > | 1 | $0.75(2{,}000{,}000 - 20{,}000) = \$1{,}485{,}000$ | $\$1{,}188$ |
> > | 2 | $0.75(2{,}000{,}000 - 60{,}000) = \$1{,}455{,}000$ | $\$1{,}382$ |
> > | 3 | $0.75(2{,}000{,}000 - 110{,}000) = \$1{,}417{,}500$ | $\$1{,}630$ |
> >
> > - The amount at risk falls as the reserve builds, while the rate rises with age. Here the rate effect is larger, so the premium grows.
> > - If the insured dies in year 3, the reinsurer pays $\$1{,}417{,}500$. The insurer pays $\$582{,}500$, of which $\$110{,}000$ is the reserve it was holding.

## Renewal and rate guarantees

Yearly renewable describes the premium. The reinsurer cannot end coverage at the end of a year, and stays on the risk until the original policy ends or the business is [[Life Reinsurance Treaty#Recapture|recaptured]].

What the reinsurer may be able to change is the rate. A treaty can guarantee its rates for all years, for a set period, or for one year only. Reinsurers charge more for a guarantee. U.S. insurers have generally chosen the lower rates without one, while guarantees are typical in Canada. If rates are raised, the insurer pays more or uses a right to recapture where the treaty gives one.

## Effect on the financial statements

The insurer's credit is small, because only one year of mortality cost has been ceded. In U.S. principle-based reserving, the reserve credit under the net premium reserve is half of a year's cost of insurance on the reinsured amount at risk.

YRT therefore gives little surplus relief, though it can lower the capital the insurer must hold for mortality risk. Some treaties charge no premium in the first year, which reduces first-year strain, and recover it through higher rates later. U.S. statutory rules exempt YRT from the risk transfer tests applied to coinsurance. A treaty labelled YRT loses the exemption if its first-year relief is greater than a zero first-year premium, with no other allowance, would give.

## Comparison with coinsurance

| | YRT | [[Coinsurance Reinsurance\|Coinsurance]] |
| --- | --- | --- |
| Risks ceded | Mortality | All risks of the policy |
| Premium | The reinsurer's own rates | A share of the policy's premium |
| Reserve and assets | Stay with the insurer | Ceded share moves to the reinsurer |
| Credit exposure to the reinsurer | Mainly unpaid claims | The whole ceded reserve |
| Surplus relief | Small | Large |

YRT suits an insurer that is content with its investments and wants protection against large or adverse death claims at low cost. An insurer that needs capital, or wants its premium and reinsurance cost locked together, will look at coinsurance.

> [!trap] Applying the rate to the ceded face amount
> The rate is per $\$1{,}000$ of net amount at risk. In year 3 above, using $\$1{,}500{,}000$ of face gives $\$1{,}725$, an overstatement of 6% that grows as the reserve builds.
