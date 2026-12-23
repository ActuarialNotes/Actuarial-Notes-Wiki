---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:46b09ebfdc9f59ade207d0a57ec0bc7f695d4022d563dd872d3e1ad05f6d1e4a
  sources:
    - "CPP contribution rates, maximums and exemptions (CRA, modified 2026-11-09), table — https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "Second additional CPP contribution rates and maximums (CRA, modified 2026-11-09), table — https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "CPP and EI rates for 2027 (Memorial University), whole document — https://www.mun.ca/hr/media/production/memorial/administrative/human-resources/media-library/services/Enhancement%20to%20the%20Canada%20Pension%20Plan%20Program%20v.2027.pdf (sha256 ebd88c693c818539ddb7509d125dfb8b2b69884eccfd132359998155844aa569)"
    - "CPP payment amounts (modified 2026-09-29), table — https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "CPP disability benefits: who can qualify, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-disability-benefit/eligibility.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "CPP disability benefits: how much you could receive, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-disability-benefit/benefit-amount.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "CPP enhancement, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-enhancement.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "CPP contributions, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/contributions.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "When to start your CPP retirement pension, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-benefit/when-start.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "RBC Insurance, Fast Facts: Group Long Term Disability Coverage, item 2 (CPP offset) — https://rbcinsurance.com/group-benefits/_assets-custom/popups/fast-facts-group-long-term-disability-coverage.html (sha256 8f8b6e64a13958427de5428d185fad59a74269baf25d00b3aff3e5093ac1a448)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Canada Pension Plan.md
---

The **Canada Pension Plan** (CPP) is Canada's contributory, earnings-related [[Social Insurance|social insurance]] plan, which pays retirement, disability, survivor and death benefits. People aged 18 to 69 who work outside Quebec and earn more than $\$3{,}500$ a year contribute to it, and their employers match them. Quebec runs its own Quebec Pension Plan instead.

The employee's yearly contribution is

> $$C = r_1\,\big(\min(E,\,Y_1) - 3{,}500\big) + r_2\,\max\big(\min(E,\,Y_2) - Y_1,\ 0\big)$$

- $E$ is the year's pensionable earnings, above $\$3{,}500$.
- $Y_1$ is the year's maximum pensionable earnings (YMPE), the first ceiling.
- $Y_2$ is the year's additional maximum pensionable earnings (YAMPE), the second ceiling.
- $r_1$ and $r_2$ are the employee rates on the two bands.

A self-employed person pays both halves. The announced figures are:

| Employee figures | 2026 | 2027 |
| :--- | ---: | ---: |
| YMPE | \$74,600 | \$76,700 |
| Rate $r_1$ | 5.95% | 5.75% |
| YAMPE | \$85,000 | \$87,400 |
| Rate $r_2$ | 4% | 4% |
| Maximum contribution | \$4,646.45 | \$4,637.00 |

> [!example]- How much do an employee and the employer each contribute in 2027 on earnings of $\$80{,}000$? {Example}
> - On the first band, the contribution is $0.0575(76{,}700 - 3{,}500) = \$4{,}209$.
> - On the second band, it is $0.04(80{,}000 - 76{,}700) = \$132$.
> - The employee contributes $\$4{,}341$, and the employer the same amount.

## Benefits

The maximum monthly amounts for benefits starting in January 2026 are:

| Benefit | Maximum per month |
| :--- | ---: |
| Retirement pension at 65 | \$1,507.65 |
| Disability benefit | \$1,741.20 |
| Survivor's pension, survivor under 65 | \$803.54 |
| Survivor's pension, survivor 65 or older | \$904.59 |

There is also a flat $\$307.81$ a month for a child of a disabled or deceased contributor who is under 18 or a full-time student. The one-time death benefit is $\$2{,}500$, with another $\$2{,}500$ if the contributor left no survivor and never drew a retirement or disability pension. The average is lower than the maximum: new retirement pensions at 65 averaged $\$858.34$ a month in July 2026.

A retirement pension can start from age 60 to 70. It is reduced by 0.6% for each month before 65, up to 36%, and increased by 0.7% for each month after 65, up to 42%.

## The enhancement

Before 2019 the retirement pension was built to replace 25% of average covered earnings. Work since 2019 earns an enhanced pension that will grow to replace one third. The second earnings ceiling, phased in over 2024 and 2025, is part of the same enhancement.

## Disability benefits and group plans

The disability benefit is for contributors under 65 who cannot regularly do any job because of a long-term disability. They must have contributed in four of the last six years, or in three of the last six with at least 25 years of contributions. A group long-term disability plan that is integrated with the CPP subtracts this benefit from its own ([[Disability Income Insurance|disability income insurance]]), so the CPP bears part of the plan's claim cost.

> [!example]- What does this group plan pay before and after the CPP claim is approved? {Example}
> A long-term disability plan pays 60% of monthly earnings less any CPP disability benefit. The employee earned $\$6{,}000$ a month, and the CPP later approves a benefit of $\$1{,}300$ a month.
>
> > [!answer]-
> > - Before approval, the plan pays $0.60(6{,}000) = \$3{,}600$ a month.
> > - After approval, it pays $3{,}600 - 1{,}300 = \$2{,}300$ a month.
> > - The employee still receives $\$3{,}600$ in total.
