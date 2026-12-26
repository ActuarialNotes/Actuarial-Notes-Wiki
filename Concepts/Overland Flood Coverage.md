---
aliases:
  - Overland Flood Insurance
  - Overland Water Coverage
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:cd65972b5f48038de8cba9d53bc495d4ddd4f329ca996ff2f0f61c1194cd1e24
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Overland Flood Coverage.md
---

**Overland Flood Coverage** is an optional add-on to a Canadian home insurance policy that covers damage caused by excessive rainfall or snowmelt, and by lakes, rivers and other fresh water overflowing and entering the home. It is the residential form of [[Flood Insurance|flood insurance]] in Canada, sold beside the home policy's own water damage coverage and [[Sewer Backup Coverage|sewer backup coverage]]. The term may refer to one product or several, and some insurers exclude coastal flooding from it.

Residential overland flood coverage was largely unavailable before 2015. Insurers began to offer it once they could assess flood risk property by property instead of treating whole regions as high risk.

## Pricing at the property level

[[Risk-Based Premium|Risk-based pricing]] aligns a home's premium with its expected loss. The pure premium for the coverage is the home's average annual flood loss, the [[Expected Annual Damage|expected annual damage]] to that one property, before any deductible or limit:

> $$\text{Pure Premium} \approx \sum_{i=1}^{k-1} \left(p_i - p_{i+1}\right) \frac{D_i + D_{i+1}}{2}$$

- $p_1 > p_2 > \cdots > p_k$ are the annual exceedance probabilities of the floods modelled at the home.
- $D_i$ is the home's damage in the flood with probability $p_i$.

> [!example]- What are the pure premiums for these two homes? {Example}
> A catastrophe model gives each home's damage in floods of three [[Return Period|return periods]]:
>
> | Home | Flood | Exceedance probability | Damage ($) |
> | :--- | :--- | ---: | ---: |
> | A | 1-in-100 | 0.010 | 0 |
> | A | 1-in-200 | 0.005 | 30,000 |
> | A | 1-in-500 | 0.002 | 60,000 |
> | B | 1-in-5 | 0.200 | 0 |
> | B | 1-in-10 | 0.100 | 20,000 |
> | B | 1-in-50 | 0.020 | 80,000 |
>
> > [!answer]-
> > - Home A's pure premium is $0.005 \times (0 + 30{,}000)/2 + 0.003 \times (30{,}000 + 60{,}000)/2 = 75 + 135 = \$210$.
> > - Home B's pure premium is $0.100 \times (0 + 20{,}000)/2 + 0.080 \times (20{,}000 + 80{,}000)/2 = 1{,}000 + 4{,}000 = \$5{,}000$.
> > - Home B's expected loss is about 24 times home A's, so a risk-based premium for home B is far higher.

In 2023, approximately 88% of Canadian policyholders with overland flood coverage paid $\$300$ or less a year for it, according to [[The State of the Flood Insurance Market in Canada (IBC - 2026)|IBC (2026)]].

## Eligibility and take-up

Eligibility is whether an insurer will offer a property the coverage at all. Take-up is the share of homeowners who buy it. IBC's 2024 Flood Survey found:

- Approximately 94% of residential properties are eligible for overland flood coverage. About 6%, or 850,000 homes, are not.
- The share of homeowners with overland flood coverage rose from approximately 26% in 2017 to more than 70% in 2023.
- Approximately 2% of residential properties account for roughly 57% of potential flood losses.

High-risk properties may not qualify for the coverage, or may be offered it with reduced coverage limits. The properties left without coverage are where the [[Protection Gap|protection gap]] concentrates.

> [!trap] Reading the wording before assuming every flood is covered
> Overland flood coverage does not cover sewage backing up through the drains, which is sewer backup coverage. Some insurers also exclude coastal flooding. What is covered is read from the policy wording, not from the coverage's name.
