---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:eefcd16d278759735a3525cc4b017d1481e43bbf6ab1ead1aad4f85c5a972690
  sources:
    - "CIA, FCIA Syllabus - Property and casualty track (2025-10-30), Exam F1PC, Portfolio analytics, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36231&fid=17019, sha256:0575840476ad793f948c74b31fa387d8c7381fb377295679a9347728644b9a39"
    - "Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 10-11, 151, 250-256, 287, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c"
    - "Chalk et al., From GLMs to Comprehensive Insurance Pricing (CAS Monograph 16), sections 10.4.3-10.4.4, PDF pp. 179-180, https://www.casact.org/sites/default/files/2026-02/CAS_Monograph-16_From_GLMs.pdf, sha256:0b293634c3d6320eac9aca5d2f8ba4ca7954f20db8a462b24771c60b5e046d74"
    - "AIRB, Filing Guidelines for Change in Rates & Rating Programs, effective January 1, 2027, pp. 1-5, https://www.airbfordrivers.ca/wp-content/uploads/2026/12/Filing-Guidelines-Effective-January-1-2027-Final.pdf, sha256:885b931f1abace7b866b7decd9c3688ba89371f4caf442c5c5ef57e969a54fa9"
    - "Insurance Act, R.S.O. 1990, c. I.8 (consolidation from November 30, 2026), ss. 227, 238, 410, 412, 417, https://www.ontario.ca/laws/docs/90i08_e.doc, sha256:0c74a6d1b0b16e041b47f39b392759c59df0a1be559a9aed9406d5fbd110663d"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Portfolio Analytics.md
---

**Portfolio Analytics** is the regular measurement of an insurer's whole book, and of its segments, to see whether exposures, prices, claims and compliance are developing as planned. The CIA syllabus names four areas to monitor:

| Area | Measures | Compared with |
| :--- | :--- | :--- |
| Exposures | [[Basic Insurance Ratios#Retention and close ratios\|Close and retention ratios]], policy growth, [[Mix of Business\|mix of business]] | The business plan and the demand models |
| Pricing actions | Average premium change, the change for each policyholder, results of new products and underwriting rules | The change filed or planned |
| Claims experience | Claim frequency, severity and loss ratio | The amounts in the rate indication |
| Compliance | Rates and rules in use, limits on rate changes, prohibited variables | Approved filings and regulation |

> [!example]- After a rate change, the close ratio is 20% against 24% expected, and retention is as expected. What should the insurer check first? {Example}
> - The gap is in new business only, so existing customers have accepted the change as planned.
> - The insurer compares its new business premiums with competitors' by segment, since price is a major reason for accepting a quote.
> - It also checks how quotes are counted, because more quotes per applicant lower the ratio with no change in competitiveness.

## Building a framework

1. Choose measures for each area, and define each one precisely. Insurers count quotes and renewals in different ways.
2. Record the expected value of each measure before a change takes effect.
3. Summarize each measure by key segments and by the rating variables that changed.
4. Compare actual with expected at regular intervals. Close ratios respond soon after a rate change, while claims for [[Long Tail Lines|long tail lines]] take years to develop.
5. Investigate the source of any large difference, and act on it.

## Separating mix from experience

With $w_s$ the share of premium in segment $s$ and $R_s$ its loss ratio, the loss ratio of the portfolio is

> $$R = \sum_s w_s\,R_s$$

It can worsen while every segment stays the same, because the shares have moved. Using 0 for the earlier period and 1 for the later one, the effect of the change in mix is

> $$\text{Mix Effect} = \sum_s \left(w_{s,1} - w_{s,0}\right) R_{s,0}$$

The rest of the change comes from the loss ratios of the segments themselves.

> [!example]- Why did this portfolio's loss ratio rise? {Example}
> | Segment | Share last year | Share this year | Loss ratio last year | Loss ratio this year |
> | :--- | ---: | ---: | ---: | ---: |
> | Standard | 80% | 65% | 60% | 60% |
> | Young drivers | 20% | 35% | 85% | 85% |
>
> > [!answer]-
> > - Last year's loss ratio was $0.80(60) + 0.20(85) = 65.0\%$.
> > - This year's is $0.65(60) + 0.35(85) = 68.75\%$.
> > - The mix effect is $-0.15(60) + 0.15(85) = 3.75$ points, which is the whole increase.
> > - An overall rate increase would charge standard drivers for a problem they did not cause. The insurer reviews its rate for young drivers and why it is attracting so many of them.

## Monitoring a rate change

The actuary compares actual with expected close ratios, retention, distribution of business and claim frequency after a rate change takes effect. A sudden gain in one segment can mean that its rate is too low compared with competitors' ([[Adverse Selection|adverse selection]]). A model's results can also be worse than its tests showed if the new business is concentrated in a segment it prices poorly. The first measures to move are close ratios and mix, so they give a warning before claims do.

For claims, an [[Actual vs Expected Analysis|actual versus expected analysis]] compares reported claims with those the last review projected.

## Monitoring compliance

In Ontario an insurer may use only approved or authorized rates and classification systems for automobile insurance. In Alberta the AIRB limits both the overall change over 12 months and the increase for each policyholder ([[Automobile Insurance Regulation|automobile insurance regulation]]). Both provinces' rules suggest measures for a compliance check:

- premiums charged, compared with those the approved rates give
- the overall change and the largest individual increases over the last 12 months
- reasons for declined and cancelled business in Ontario, compared with the grounds the insurer has filed.

> [!trap] Reacting to the total alone
> An unchanged total can hide one segment getting worse and another getting better. Measures are reviewed by segment before anyone concludes that nothing has changed.
