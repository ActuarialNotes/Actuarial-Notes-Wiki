---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:f88477800d9a271894b61b500ce45fb50cce467a9b37e29717a32c34fe6ffd04
  sources:
    - "CIA Standards of Practice (April 2026), 1440.05-.06 and 1620.21, PDF pp. 37-38, 66, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
    - "Werner & Modlin, Basic Ratemaking (5th ed. 2016), Ch. 1 pp. 9-11, Ch. 5 premium trend, Ch. 9 pp. 153-158, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques, Ch. 3 pp. 29-30, Ch. 7 pp. 103-105, Ch. 8 p. 139, Ch. 15 table of IBNR, Ch. 16, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
    - "ASOP No. 12, Risk Classification, section 3 (adverse selection, credibility), sha256:7d4f2631a589bac24cf34b1f622e95aa7bfa979aaca96de27c651099c0b12dc7 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop012_132.pdf"
    - "CAS Exam 7 Spring 2019, Q14, sample answers and examiner report p. 76, sha256:f6c6d52b71498f5c65eae5da824d1f74f31bf531f5059dcc64f0bfcf7c4b8416 — https://www.casact.org/sites/default/files/2021-03/19-7_0.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Homogeneity.md
---

![[Media/Figures/Homogeneity.svg|340]]

**Homogeneity** is the property of a group of risks with similar expected costs, so that their experience can be averaged into one rate, or projected with one development pattern, without material distortion. It is about expected costs, not actual ones: even identical risks have different loss experience in a policy period, because insured events are random. A classification aims for groups that are homogeneous within and heterogeneous between, and it is traded against [[Credibility|credibility]], because a finer group has less data.

> [!example]- Is this commercial auto class of light trucks homogeneous? {Example}
> A commercial auto class of light trucks is rated at one rate. Its experience by radius of operation is:
>
> | Radius | Exposures | Losses ($) |
> | :--- | ---: | ---: |
> | Local | 6,000 | 3,600,000 |
> | Intermediate | 2,500 | 2,125,000 |
> | Long haul | 1,500 | 2,250,000 |
>
> > [!answer]-
> > - The pure premiums are $\$600$ local, $\$850$ intermediate and $\$1{,}500$ long haul.
> > - The class pure premium is $7{,}975{,}000/10{,}000 = \$797.50$, so the relativities are $0.75$, $1.07$ and $1.88$.
> > - Long-haul risks cost more than twice as much as local ones, so the class is not homogeneous.
> > - The single rate is 33% above the local trucks' cost and 47% below the long-haul trucks'. Radius of operation should become a [[Rating Variable|rating variable]], with credibility-weighted relativities.

## Homogeneity as a criterion for a rating variable

Werner & Modlin, after Finger, group the criteria for evaluating a rating variable into four categories:

1. **Statistical**: statistical significance, homogeneity and credibility.
2. **Operational**: objective, inexpensive to administer and verifiable.
3. **Social**: affordability, causality, controllability and privacy concerns.
4. **Legal**: the variable is permitted by law.

Homogeneity is one of the statistical criteria. If a group contains materially different risks, it is subdivided with more levels of a variable or a new variable. If a level has too few risks or is unstable, similar levels are combined to make it credible, as ASOP No. 12 asks the actuary to consider. Creating more groupings can improve homogeneity and reduce discontinuities between rates, but it reduces credibility and raises expense.

## Homogeneity and adverse selection

A heterogeneous class charges its better risks more than their cost and its worse risks less. A competitor that segments more finely can quote the better risks a lower rate and take them, while the worse risks stay, so the insurer's average loss cost rises. This is [[Adverse Selection|adverse selection]]. Overly broad rating territories are an example: one average territorial relativity overcharges the better risks and undercharges the worse. An insurer that introduces a rating variable that better matches rates to risk can attract lower-risk classes with lower rates, which improves its long-run profitability.

## Homogeneity in reserving

Friedland subdivides claims into groups with similar characteristics on:

1. Consistency of the coverage triggered, so that the claims are subject to similar laws, policy terms and claims handling.
2. The volume of claim counts.
3. The time to report a claim once it has occurred.
4. The ability to set an appropriate case reserve through the life of the claim.
5. The time to settle a claim once it is reported.
6. The likelihood that a claim reopens once it is settled.
7. The average settlement value, the severity.

Development techniques assume the historical pattern applies to the immature years. Data that blends segments with different patterns, such as short-tailed and long-tailed coverages, gives development factors that describe neither, and they become biased when the mix between the segments shifts. Splitting the data restores homogeneity but reduces the volume in each segment and makes its link ratios more variable. Reinsurance data, with its varied treaties and retentions, is especially hard: split into homogeneous groups it loses credibility.

> [!example]- What happens if liability grows to 55% of the losses at 12 months? {Example}
> A commercial package book is reserved with one triangle. Property claims develop by a 12-to-24 factor of 1.05 and liability claims by 1.60, and liability is 42% of the losses at 12 months, giving a combined factor of 1.28.
>
> > [!answer]-
> > - The combined factor is a weighted average of the two coverages' factors, by their share of the losses at 12 months.
> > - At a 55% liability share, the true combined factor is $0.45 \times 1.05 + 0.55 \times 1.60 = 1.35$.
> > - The historical triangle still shows 1.28, so it understates the development on the latest years.
> > - Separate property and liability triangles are each homogeneous, and the combined estimate is their sum.

## Homogeneity in life insurance data

Life pricing data is grouped by whatever changes the rate being studied. For [[Mortality|mortality]] that is age, sex, smoking status, risk class and the time since [[Underwriting|underwriting]]. For [[Lapse|lapse]] it is the product, the policy year and the channel.

The [CIA's Standards of Practice](https://www.cia-ica.ca/publications/226011e/) (section 1440) say that splitting a data set can improve its predictive value when parts of it aren't representative of the whole, and that the actuary weighs homogeneity against the size of the data.

> [!example]- Can one mortality rate be used for this block's new sales? {Example}
> A block of term insurance has this experience at ages 45 to 49:
>
> | Group | Policy-years | Deaths |
> | :--- | ---: | ---: |
> | Non-smokers | 40,000 | 60 |
> | Smokers | 10,000 | 45 |
>
> New sales are expected to be 10% smokers.
>
> > [!answer]-
> > - The rates per 1,000 are $60/40 = 1.50$ for non-smokers and $45/10 = 4.50$ for smokers, so the block isn't homogeneous.
> > - The combined rate is $105/50 = 2.10$, which reflects the 20% of the block who smoke.
> > - For new sales, the rate is $0.90 \times 1.50 + 0.10 \times 4.50 = 1.80$. Using 2.10 would overstate mortality by 16.7%.
> > - Each group should have its own rate. With 60 and 45 deaths, neither is fully [[Credibility|credible]], so each rate is blended with an industry table for that group.

> [!trap] Combining segments because their frequencies match
> Two segments with the same claim frequency can still report and settle at different speeds. Homogeneity for reserving is about development and settlement patterns, so compare the segments' development factors and diagnostics, not their frequencies.
