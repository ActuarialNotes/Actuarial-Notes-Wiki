---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f9663ba70749c0528b3121950f0db86324ba61d085c39c372004c0625f53317b
  sources:
    - "NAIC Health Insurance Reserves Model Regulation (MO-10, 2nd Quarter 2017), NAIC posting, Sections 2A-2C, Appendix A II and Appendix B, pp.2-6 and 21-22 — https://content.naic.org/sites/default/files/model-law-10.pdf (sha256 f93d002ae49666897419d0b0f5e94341fd18f8f431d8c35535d8715c734a3133)"
    - "NAIC Annual Statement Instructions, Life, Accident & Health/Fraternal, 2026, free NAIC download, Exhibit 6 line 10 and Exhibit 8 Part 1 line 3, PDF pp.156 and 159 — https://content.naic.org/sites/default/files/publication-asi-lua-25.pdf (sha256 40386c6d1183a4a34d738738703e70c7f8dbe6d025bc2115538cca1b2695ccbc)"
    - "SOA, CP 321 Curated Past Exam Solutions, November 2025, PDF pp.121-123 (tabular reserve formula, runoff studies with interest, sufficiency) — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf (sha256 80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698)"
    - "American Academy of Actuaries, Claim Reserve Assumption Basis for Long-Term Disability Policies (July 2017), p.2 — https://actuary.org/wp-content/uploads/2017/07/Acad_taxwg_brief_LTD_072817.pdf (sha256 249a344e9cbad95e8c7632b7083aac6213cf242d4d483da2b7d849ab044ded42)"
    - "NAIC Valuation Manual, 2025 edition, NAIC posting, VM-26 — https://content.naic.org/sites/default/files/pbr-data-valuation-manual-2025-edition.pdf (sha256 d48f5ee7576b92c76d2e60f9dac51134d4240c32ff98653afbe6d8bb28191add)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Present Value of Amounts Not Yet Due.md
---

A **Present Value of Amounts Not Yet Due** (PVANYD) is the reserve for the part of claims incurred on or before the valuation date that will only become payable for periods after it. It matters most on disability and long-term care claims, where one claim can pay for years.

U.S. statutory accounting calls these future benefits **unaccrued**, and calls benefits for days of disability or services already past **accrued**. Accrued benefits not yet paid are a claim liability. Unaccrued benefits are the claim reserve measured here. For a claim open at the valuation date, the reserve is

> $$\text{PVANYD} = \sum_{t > 0} v^{t}\,{}_tp^{\,d}\,U_t$$

- $v$ is the one-period discount factor. Discounting is allowed, and a maximum interest rate applies to the statutory minimum.
- ${}_tp^{\,d}$ is the probability that the claimant is still disabled, or still receiving care, at time $t$.
- $U_t$ is the unaccrued benefit paid at time $t$.

This is the [[Claim Reserve#The disabled life reserve|disabled life reserve]] with the accrued part of the next payment taken out. That accrued part sits in the [[In Course of Settlement Reserve|in course of settlement]] amount.

> [!example]- What is the reserve for this claim with three monthly payments left? {Example}
> A disability claim pays $\$2{,}500$ at the end of each month and has three months left in its benefit period. The claimant was paid to the valuation date, so nothing is accrued. The probabilities that the claim is still open at the ends of the three months are 0.96, 0.92 and 0.89. Interest is 0.4% a month.
>
> > [!answer]-
> > - The expected payments are $\$2{,}400$, $\$2{,}300$ and $\$2{,}225$.
> > - Their present values are $2{,}400/1.004 = 2{,}390$, $2{,}300/1.004^2 = 2{,}282$ and $2{,}225/1.004^3 = 2{,}199$.
> > - The reserve is $\$6{,}871$.

## Claims included

The test is whether the claim was incurred by the valuation date, whether or not the insurer has heard of it. The future payments on a claim that is [[IBNR|incurred but not reported]] are therefore unaccrued benefits too.

Claims that will be incurred after the valuation date belong elsewhere. The contract reserve and the unearned premium reserve provide for those.

## Assumptions

The reserve depends on interest and on claim termination, since a claimant who neither recovers nor dies is paid to the end of the benefit period. The NAIC's minimum standard for recent long-term [[Disability Income Insurance|disability income]] claims starts from an industry termination table and takes account of the insurer's own experience, with a margin and a credibility factor. There are exceptions for some insurers and some short benefit periods.

## Testing the reserve

A claim runoff test compares an old reserve with what those same claims have cost since. A reserve $V_0$ was sufficient over the year if

> $$V_0 \geq \frac{\text{Paid}}{(1+i)^{1/2}} + \frac{V_1}{1+i}$$

- Paid is the benefits paid during the year on claims incurred before the start of it, taken at mid-year.
- $V_1$ is the reserve still needed on those claims at the end of the year.
- $i$ is the valuation interest rate.

> [!example]- Was last year's reserve of $\$500{,}000$ enough, if $\$130{,}000$ has been paid and $\$400{,}000$ is still held at 4%? {Example}
> - The payments are worth $130{,}000/1.04^{1/2} = \$127{,}475$ at the start of the year.
> - The closing reserve is worth $400{,}000/1.04 = \$384{,}615$.
> - The claims needed $\$512{,}091$, so the reserve was short by $\$12{,}091$, or 2.4%.
> - Comparing $500{,}000$ with $130{,}000 + 400{,}000$ would show a shortfall of $\$30{,}000$, because it ignores the interest the reserve earns.

> [!trap] Counting newly incurred claims in the runoff
> The closing reserve in the test covers only claims incurred by the earlier valuation date. The whole year-end reserve also holds amounts for claims incurred since, which the old reserve never had to cover, so an adequate reserve can look deficient.
