---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:60e57f26b851d27fdf8546bdd634c89b8f0ca59ed48efba7e7eaff00f8b62720
  sources:
    - "MacDonald, Osberg and Moore, How Accurately Does 70% Final Employment Earnings Replacement Measure Retirement Income (In)Adequacy? ASTIN Bulletin (2016), ss. 3.3, 4, sha256:c4a3061b81995f9f8b70a49c7c4ba18f0ada454ac0dce8a7e7142d2c644e129c — https://www.cambridge.org/core/services/aop-cambridge-core/content/view/0A52D9DC1B08B10EF2FDC6B1A66BDA42/S0515036116000209a.pdf/how-accurately-does-70percent-final-employment-earnings-replacement-measure-retirement-income-inadequacy-introducing-the-living-standards-replacement-rate-lsrr.pdf"
    - "Exam RET 101 curated past exam solutions, RETDAC/U Spring 2022 Q2, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf"
    - "SOA RET 101 November 2025 model solutions, Q1, sha256:e90363235374c66912ee24a1630759eaf8cb30df300cd507f74b68a25e56620b — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ret101-solutions.pdf"
    - "SOA RET 101 July 2026 model solutions, Q1 and Q6, sha256:653809476530743fc2c586120d9fb4748f9ab5fce85428eaa74e707a8da0a58e — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-ret101-solutions.pdf"
    - "SOA RET 101 March 2026 model solutions, Q5, sha256:8c81cfcf5e69d2e634aa675b85798ee3a843c5711a5be1471bd9e11100467c73 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Benefit Adequacy.md
---

A **Benefit Adequacy** test is a comparison of the income a person will have in retirement with the income they need. The need is most often stated as keeping the standard of living they had while working. The test counts every source: government pensions, employer plans and personal savings.

The amount missing is the annual income shortfall:

> $$\text{Shortfall} = I^{*} - (G + P + W)$$

- $I^{*}$ is the target annual income.
- $G$ is income from [[Social Insurance|social insurance]] and other government programs.
- $P$ is income from employer plans.
- $W$ is income drawn from personal savings.

> [!example]- How much more capital does this person need at 65? {Example}
> A person earning $\$80{,}000$ aims to retire at 65 on 70% of pay. They expect $\$18{,}000$ a year from the government and $\$26{,}000$ from an employer pension, and have no other savings. A level annuity-due of $\$1$ a year for life costs $\$13.5498$ at 65.
>
> > [!answer]-
> > - The target income is $0.70 \times 80{,}000 = \$56{,}000$ a year.
> > - The shortfall is $56{,}000 - (18{,}000 + 26{,}000) = \$12{,}000$ a year.
> > - The capital needed is $12{,}000 \times 13.5498 = \$162{,}598$.
> > - A level annuity fills the gap only at 65. An income that keeps up with prices would cost more.

## Setting the target

| Target | How it is set | Limits |
| :--- | :--- | :--- |
| [[Replacement Ratio|Replacement ratio]] | A share of pay just before retirement, with 70% a common choice | It is easy to calculate and compare, but it uses one year's pay as the measure of living standards. |
| Budget | The cost of a chosen basket of goods and services | It measures needs directly, but someone must decide what belongs in the basket. |
| Living standards | Income available to spend in retirement against the average while working | It is closest to the aim, but needs lifetime family data. |

A plan can also protect an *income floor*, the least a retiree could live on, before it aims for the full target.

## Weaknesses of the replacement ratio

As a test of adequacy, the conventional ratio of retirement income to final pay leaves out:

1. earnings before the final year, which may have been much higher or lower
2. household size, especially children who have left home by retirement
3. how expenses change, such as work costs that end and health costs that rise
4. taxes, which are usually lower in retirement
5. savings and home equity that can be spent
6. personal preferences, such as leaving a bequest

The study that introduced the living standards measure followed simulated Canadians born from 1951 to 1958. Among those who reached about a 70% ratio, the correlation between the ratio and how well their living standard was kept was only 0.11.

## Living standards replacement rate

The **living standards replacement rate** (LSRR) compares what a person can spend on themselves in retirement and before it:

> $$LSRR = \frac{\text{average real annual income available to spend in retirement}}{\text{average real annual income available to spend while working}}$$

- The income available to spend is the family's after-tax income, less saving while working, or plus savings drawn down in retirement.
- Each year's amount is divided by $\sqrt{m}$ for a family of $m$, so that families of different sizes can be compared.
- The working-life average takes the 30 years before retirement and drops the five highest and five lowest.

The authors treat a result between 80% and 120% as a living standard that has been kept.

> [!example]- Is this couple's retirement income adequate? {Example}
> One spouse earned $\$130{,}000$ in the final year of work. Over their working years the couple and their two children had an average of $\$96{,}000$ a year to spend after tax and saving. In retirement the couple alone have $\$62{,}000$ a year to spend, including savings drawn down. All amounts are in today's dollars.
>
> > [!answer]-
> > - Against final pay, the ratio is $62{,}000/130{,}000 = 47.7\%$, which looks far short of 70%.
> > - While working, spending per person on the family scale was $96{,}000/\sqrt{4} = \$48{,}000$.
> > - In retirement it is $62{,}000/\sqrt{2} = \$43{,}841$.
> > - The LSRR is $43{,}841/48{,}000 = 91.3\%$, inside the 80% to 120% range, so their living standard is largely kept.

## Risks to adequacy

An income that is adequate at 65 can become inadequate later, and in a [[Defined Contribution Plan|defined contribution plan]] the member carries the risks of getting there:

| Risk | Effect on income |
| :--- | :--- |
| Contribution | The member joins late, saves too little or withdraws money early. |
| Investment | Returns are poor, or fall just before retirement. |
| Employment change | Waiting periods and gaps between jobs leave years with no contributions. |
| Inflation | A level income buys less every year. |
| [[Longevity Risk|Longevity]] | The member outlives the savings. |
| Policy change | Tax rules or social insurance benefits become less generous. |

## Designing for adequacy

| Plan | Features that improve adequacy |
| :--- | :--- |
| Defined benefit | An [[Integration with Social Insurance|integrated]] formula, [[Pension Indexation|indexation]], and pay and service rules that do not penalize a member who works reduced hours before retiring |
| Defined contribution | Automatic enrolment and escalation, a core contribution, a match stretched over more saving, limits on withdrawals, a sound [[Participant Investment Option#Default option|default investment]], and a way to turn the account into lifetime income |

## Trade-offs with other goals

Adequacy is one goal among several, and a design that serves it can work against the others:

| Goal | Where it pulls against adequacy |
| :--- | :--- |
| Low cost | A higher accrual rate, core contribution or indexation raises adequacy and cost together. |
| Stable cost | A final average pension protects living standards best, and leaves the sponsor with the most salary, investment and longevity risk. |
| Security of the benefit | In a [[Target Benefit Plan|target benefit plan]], a larger target pension is more likely to be cut. |
| Attracting and keeping staff | Long [[Vesting|vesting]] and service-based benefits reward those who stay, and leave people who change jobs with less. |
| Managing retirements | An unreduced early pension helps move people out, but it pays a lower pension for longer. A member who cannot afford to retire stays on at a cost to the employer. |

A sponsor weighs these by ranking its goals first, then measuring each design against the ranked list. A recommendation should say which goal it gives up and why.

> [!example]- Which plan suits each sponsor better? {Example}
> Two sponsors are choosing between a final average plan and a defined contribution plan with a 5% core contribution and a match. The first ranks an adequate income for career employees first and a stable cost second. The second ranks a stable cost first, and most of its staff leave within five years.
>
> > [!answer]-
> > - The final average plan suits the first sponsor. It ties the pension to pay near retirement and gives a career employee a lifetime income. The sponsor gives up some stability of cost, which it ranked second.
> > - The defined contribution plan suits the second. Its cost is a known share of pay, and employees who leave early take an account with them. The sponsor gives up certainty about members' retirement income, and the core contribution limits the harm to those who don't save.

> [!trap] Judging adequacy from the employer plan alone
> A plan that replaces 45% of pay can be adequate when social insurance replaces another 25%, and inadequate for a high earner whose social insurance replaces 8%. Compare the total of all sources with the target.
