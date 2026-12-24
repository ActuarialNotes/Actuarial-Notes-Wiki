---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:3a1b682a2ffc3726c1b1f45e84d722ba190dfba20426fb3228f9e0677e3d25ee
  sources:
    - "SOA and LIMRA, Group Long-Term Disability Incidence Study, 2015-2022, section 2.1, sha256:ebc42260ca0870e99da7261a5bdf6e558d0ced2165a7bd0a87634219e519c7f9 — https://www.limra.com/siteassets/research/dashboards/2015-2022-group-long-term-disability-incidence-study-report.pdf"
    - "Human Resources Director, report on the RBC Insurance Group LTD Forecast, 16 January 2017, sha256:ee3e64d0d72fcf4b6df866af5fc98387886e8614198a75434ccc0f0bae5c7890 — https://www.hcamag.com/ca/news/general/long-term-disability-linked-to-gdp/155035"
    - "CIA, educational note 226088, Valuation of Group Life and Health Policy Liabilities, sections 4, 7.5.2.7, 8.5 to 8.7 and glossary, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Disability Incidence.md
---

**Disability Incidence** is the rate at which people who are insured and able to work become disabled and qualify for a benefit. For long-term disability (LTD), a disability counts as a new claim once it has lasted through the elimination period.

The incidence rate for a period, usually quoted per 1,000 lives a year, is

> $$i = \frac{\text{new claims incurred in the period}}{\text{life-years exposed}}$$

> [!example]- What is this block's LTD incidence rate? {Example}
> A block insured 2,400 members for two full years. Nine disabilities that began in those years lasted through the six-month elimination period.
>
> > [!answer]-
> > - The exposure is $2{,}400 \times 2 = 4{,}800$ life-years.
> > - The rate is $9/4{,}800 = 0.001875$, or 1.88 per 1,000.
> > - Claims are counted by the year the disability began, so the count is not complete until six months after the second year ends, plus the time claims take to be reported.

## From incidence to a rate

Incidence is half of the cost of LTD insurance. The other half is how long claims last, which comes from a [[Group Long-Term Disability Termination Study|termination study]]. The monthly net rate per $\$100$ of monthly benefit is

> $$\text{Rate} = 100 \times \frac{i\,a}{12}$$

- $a$ is the value, at the end of the elimination period, of $\$1$ a month paid while the member stays disabled.

> [!example]- What is the net monthly rate per $\$100$ of benefit? {Example}
> - Incidence is 2.5 per 1,000 a year, and the value of $\$1$ a month to a new claimant is 62.
> - The rate is $100 \times 0.0025 \times 62/12 = \$1.29$.
> - If incidence rose 20% and claims lasted as long, the rate would rise 20% too.

## What moves incidence

- **Age.** Incidence rises with age.
- **Elimination period.** A longer one removes the short disabilities. In a study of insured U.S. groups from 2015 to 2022, incidence was 4.39 per 1,000 with a three-month period and 3.57 with six months.
- **Occupation.** The same study found lower rates for white-collar groups than for others.
- **Plan design.** A high ratio of benefit to earnings, a tax-free benefit or a loose definition of disability brings more claims.
- **The economy.** Claims change with the business cycle, and studies disagree on the direction. A 2017 Canadian insurer's study of its own clients found that claims rose when the economy grew. Disability claims can also rise with unemployment, when members who are partly disabled lose their jobs.

## Sources and their limits

| Source | Use | Limit |
| :--- | :--- | :--- |
| The insurer's own claims | Closest to its contracts and claims management | Few claims once split by age and occupation |
| Published U.S. group LTD incidence studies | Shape by elimination period, size and industry | U.S. contracts and public benefits, with no rates by age |
| Canada and Québec Pension Plan disability data | Direction over time | A stricter test of disability than group LTD |
| Canadian Institute of Actuaries LTD termination study | How long claims last | Gives no incidence rates |

An actuary blends the insurer's own rates with the outside source by [[Credibility|credibility]], after bringing both to the same elimination period and mix of ages.

> [!example]- What incidence should this block's manual rate use? {Example}
> An insurer's own rate is 2.8 per 1,000 with a credibility of 70%. An outside source gives 4.0 per 1,000 for a three-month elimination period, and the insurer's contracts have six months. A factor of 0.81 converts three months to six.
>
> > [!answer]-
> > - The outside rate on the insurer's basis is $4.0 \times 0.81 = 3.24$ per 1,000.
> > - The blended rate is $0.70 \times 2.8 + 0.30 \times 3.24 = 2.93$ per 1,000.

> [!trap] Comparing rates with different elimination periods
> A block with a 120-day elimination period will show more claims per 1,000 than one with 180 days even if its members are just as healthy. Convert the rates to one elimination period before reading a difference as good or bad experience.
