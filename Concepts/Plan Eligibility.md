---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:dc180f43f9bdd984f596934d7d33633a9af1d322cb83e5af48c6ddc6d2f37dc9
  sources:
    - "26 U.S.C. 410(a), 2024 edition, sha256:51253e9879a85415bb86ebaafd18d6dbbd9fa2ac959c1787bdccb900741d7aae — https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapD-partI-subpartB-sec410.htm"
    - "26 U.S.C. 401(k)(2)(D), 2024 edition, sha256:c61aa7dff81d72986d79f33aa29eaa02ced47573fd9edff15273bee4f4ea6dfd — https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapD-partI-subpartA-sec401.htm"
    - "Treas. Reg. 1.410(a)-4, sha256:78b9e5c7c9ab6d73a576505c0e811b4a6738c9c72c46955abad43f60c17126c4 — https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-26?chapter=I&subchapter=A&part=1&section=1.410(a)-4"
    - "Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, s. 31, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08"
    - "Hayden and Pfadenhauer, Implementing Early Retirement Incentive Programs (HR Advisor, September/October 2005), sha256:302490c6761701c3c1ed23898b59dc92704e1f104320f945802c9b74874ff34e — https://www.shrm.org/content/dam/en/shrm/topics-tools/news/hr-magazine/7328_article_1192.pdf"
    - "Exam RET 101 curated past exam solutions, RETDAC/U Fall 2020 Q1 and Q6, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Plan Eligibility.md
---

A **Plan Eligibility** rule is a condition an employee must meet to join a [[Retirement Plan|retirement plan]], such as belonging to a covered class of employees, reaching a minimum age or completing a waiting period. Joining the plan starts the accrual of benefits. It does not by itself give the member a right to keep them, which depends on [[Vesting|vesting]].

A plan uses the word *eligible* at several points, and each has its own conditions:

| Stage | What the member becomes eligible for | Typical condition |
| :--- | :--- | :--- |
| Joining | Membership and benefit accrual, or contributions to an account | Covered class of employees, age 21, one year of service |
| Vesting | Keeping the employer-funded benefit on leaving | A number of years of service |
| [[Early Retirement|Early retirement]] | Starting a pension before the normal retirement age | Age 55 with 5 years of service |
| Unreduced or [[Subsidized Benefit|subsidized]] pension | A pension with little or no reduction | Age 62 with 20 years of service |
| [[Retiree Health Care|Retiree health benefits]] | Coverage after retirement | Age 55 with 15 years of service |

> [!example]- What is this member entitled to at age 59 with 12 years of service? {Example}
> A plan vests members after 4 years, allows early retirement from 57 with 8 years of service, and pays an unreduced pension from 63 with 25 years of service. Retiree health coverage needs age 57 and 15 years of service.
>
> > [!answer]-
> > - The member is vested, with 12 years against the 4 required.
> > - They can retire early, being past 57 with more than 8 years, but the pension is reduced because they are under 63 and short of 25 years.
> > - They have no retiree health coverage, which needs 3 more years of service. That gap may keep them at work even though they can draw a pension.

## Reasons for a waiting period

A waiting period saves the sponsor the benefits it would pay for employees who leave soon after they are hired. The saving is largest where turnover among new staff is high.

Its costs fall on members and on recruiting. Employees who change jobs often can spend many years in waiting periods, with no contributions going in, and those early contributions would have had the longest time to grow. Immediate eligibility with automatic enrolment raises participation, so it suits a [[Defined Contribution Plan|defined contribution plan]] whose members are not saving enough.

> [!example]- What does a one-year wait cost this employee at 65? {Example}
> A 25-year-old earning $\$50{,}000$ joins an employer whose plan contributes 10% of pay at the end of each year, but only after a one-year wait. The account would earn 6% a year.
>
> > [!answer]-
> > - The missed contribution is $0.10 \times 50{,}000 = \$5{,}000$, which would have been paid at age 26.
> > - It would have grown for 39 years, to $5{,}000\,(1.06)^{39} = \$48{,}518$ at 65.

## Legal limits on the conditions

Pension law sets the longest wait a plan may impose. A plan can always be more generous. As the laws read in December 2026:

| | U.S. qualified plan (Internal Revenue Code, section 410(a)) | Ontario registered plan (*Pension Benefits Act*, section 31) |
| :--- | :--- | :--- |
| Longest service condition | One year of service, or two years if the member is then fully vested at once. A 401(k) plan may not ask for more than one year, or two years in a row of at least 500 hours if that comes first (section 401(k)(2)(D)). | 24 months of continuous full-time employment |
| Minimum age | 21 | None stated |
| Hours or earnings test | A year of service is 12 months with at least 1,000 hours of service. | For part-time staff, in each of two consecutive calendar years, the lesser of 700 hours and earnings of 35% of the Year's Maximum Pensionable Earnings |
| Maximum age | Not allowed | None stated |

In the U.S., an employee who has met the conditions must enter the plan by the earlier of the first day of the next plan year and six months after meeting them. Many plans therefore admit members on two dates a year.

> [!example]- When must this U.S. employee be in the plan, and when does the plan admit them? {Example}
> An employee aged 25 is hired on March 10, 2026 and works full time. The plan requires age 21 and one year of service, its plan year is the calendar year, and its entry dates are January 1 and July 1.
>
> > [!answer]-
> > - The employee is already over 21 and completes the year of service on March 10, 2027.
> > - The first day of the next plan year is January 1, 2028. Six months after meeting the conditions is September 10, 2027, which is earlier, so entry is required by then.
> > - The plan's next entry date is July 1, 2027, which meets the rule.

## Eligibility for an early retirement offer

An early retirement incentive needs eligibility conditions of its own. They decide who can take the offer, and so what it costs. The conditions should:

1. Follow the business objective, by covering only the locations or job classes that are being reduced.
2. Be strictly objective, such as age, service and job class, so that nobody is chosen by judgement.
3. Fit the pension and retiree health plan conditions, since employees who would lose health coverage may turn the offer down.
4. Fit the number of departures wanted. If more people than that are likely to accept, a higher age or service condition narrows the group.

> [!trap] Treating membership as entitlement
> An employee can be a member with years of accrued benefit and still lose the employer-funded part by leaving before it vests. Joining, vesting and qualifying for an early or subsidized pension are three separate tests.
