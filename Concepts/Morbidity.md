---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:a909b104f92389a87d3db9e5953f66bbfc1eeeb97dc03768444b33f55a618465
  sources:
    - "LIMRA and SOA, 2015-2022 Group Long-Term Disability Incidence Study, Table 2.9, sha256:ebc42260ca0870e99da7261a5bdf6e558d0ced2165a7bd0a87634219e519c7f9 — https://www.limra.com/siteassets/research/dashboards/2015-2022-group-long-term-disability-incidence-study-report.pdf"
    - "Study of United Kingdom disability income claims and economic indicators, Tables 1-2 and literature review, sha256:7bf004d8db41ee57e9859f632998edf27d4b0bc768a85da56d35b01b191a1b4f — https://doi.org/10.1017/S1748499524000307"
    - "CIA educational note, IFRS 17 Estimates of Future Cash Flows for Life and Health Insurance Contracts, section 3.3, sha256:9af25558fd2726ad60a7bb8b974296bab1e5b00e2eb7c2e878e167b189ee949b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36059&fid=16611"
    - "SOA ILA 101 curated past exam solutions, PDF pp. 85-86, 95-96, 142, 294-295, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Morbidity.md
---

**Morbidity** is the frequency, length and severity of sickness, injury and disability in a group of people. It is to health, disability and critical illness benefits what [[Mortality|mortality]] is to life insurance, and it is harder to measure, because a person can fall ill many times, recover, and claim different amounts.

It is described by three rates:

- **Incidence** is the probability that a healthy person becomes sick or disabled in a period.
- **Termination** is the probability that a claim ends in a period, by recovery or by death. Its opposite, **continuance**, is the probability that a claim is still open after a given time.
- **Severity** is the amount paid, such as the monthly disability benefit or the cost of treatment.

For a disability income benefit, the expected claim cost for a year of cover is

> $$\text{Claim cost} = i_x \times B \times \bar{a}^{\,\text{dis}}_x$$

- $i_x$ is the incidence rate at age $x$.
- $B$ is the annual benefit.
- $\bar{a}^{\,\text{dis}}_x$ is the value of a benefit of 1 a year paid while the insured stays disabled, which rises as terminations fall.

> [!example]- How does the claim cost change when incidence rises and claims are shorter? {Example}
> A disability policy pays $\$3{,}000$ a month. Pricing assumed an incidence of 4 per 1,000 and a disabled life annuity of 4.2. Experience shows an incidence of 5 per 1,000 and an annuity of 3.6.
>
> > [!answer]-
> > - The priced claim cost is $0.004(36{,}000)(4.2) = \$604.80$.
> > - The experienced claim cost is $0.005(36{,}000)(3.6) = \$648.00$.
> > - The cost is 7.1% higher. Incidence added 25%, and faster recovery took back 14.3%.

## What drives morbidity

| Factor | Effect |
|---|---|
| Age and sex | Incidence of disability and critical illness rises with age, and differs by sex and cause |
| Occupation | Long-term disability claims start more often in blue-collar and gray-collar industries than in white-collar ones |
| [[Underwriting]] | Lower claims in the first years after selection |
| Economy | When unemployment rises, more disability claims start and fewer claimants recover |
| Benefit design | A short waiting period or a high replacement of income raises incidence and slows recovery |
| Policy definitions | A wider definition of disability or of an illness lets in more claims |
| Medical progress | Earlier detection raises the incidence of diagnosed illness, and better treatment changes how long claims last |
| Claims management | More active management of claims is one of the ways an insurer can respond to poor morbidity experience |

The occupation row is from the [SOA and LIMRA study of group long-term disability incidence, 2015 to 2022](https://www.limra.com/siteassets/research/dashboards/2015-2022-group-long-term-disability-incidence-study-report.pdf). The economy row is from a [study of United Kingdom disability income policies](https://doi.org/10.1017/S1748499524000307), whose authors note that some earlier studies found claims rising in good times instead.

## Setting a morbidity assumption

1. Start from an industry table or a reinsurer's rates for the benefit.
2. Study own experience for incidence and termination separately, since one can hide the other in a loss ratio.
3. Blend the two using [[Credibility|credibility]].
4. Adjust for the design, the definitions, the market and the underwriting of the new product.
5. Add a trend if the data show one, and test it on the profit.

On individual life insurance, morbidity enters through [[Rider|riders]] such as waiver of premium and through accelerated critical illness benefits.

> [!trap] Judging morbidity by incidence alone
> Fewer claims can still cost more if each lasts longer. Incidence and termination have to be looked at together.
