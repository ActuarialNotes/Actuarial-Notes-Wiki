---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:1f12493b34ada72fd9dfab897b37bf586f4f9f2ac84d0c0e908f4ab586ef8d54
  sources:
    - "Form 51-102F6, Statement of Executive Compensation, consolidation to June 30, 2015, sections 1.1, 2.1, 2.4, 3.1, 5.1 and 6.1, sha256:5e58346dcd3b55f3cbc6da56ab7f9ef3afe1b93b5168fd2ccff7de8e8909c1a8 — https://www.osc.ca/sites/default/files/2020-09/rule_20150630_51-102f6_unofficial-consolidation.pdf"
    - "Alberta Securities Commission, instrument page for National Instrument 51-102, which lists the June 30, 2015 consolidation of Form 51-102F6 as current, form sha256:51193327ece73643650de1f2e87a042c1214b8dc76b376145bcfda6b0057d0fe — https://asc.ca/securities-law-and-policy/regulatory-instruments/51-102"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Executive Compensation.md
---

**Executive Compensation** is everything a company pays its senior officers for their service, in cash, shares, pensions and other benefits. Its purpose is to attract and keep good executives and to tie their pay to the company's results, so that they act in the shareholders' interest. That is the problem [[Agency Theory|agency theory]] describes. Total compensation for a year is

> $$\text{Total} = \text{Salary} + \text{Incentives} + \text{Pension Value} + \text{Other}$$

- $\text{Incentives}$ are bonuses, share-based awards and option-based awards. Share and option awards count at their fair value on the grant date.
- $\text{Pension Value}$ is the pension earned in the year from service, plan changes and pay that rose more than assumed.
- $\text{Other}$ includes perquisites, severance and company payments into share purchase plans.

## The components

| Component | What it rewards | Main weakness |
| :--- | :--- | :--- |
| Salary | The job and its responsibilities | No link to results |
| Annual bonus | This year's targets | Can encourage short-term choices |
| [[Long-Term Incentive Plan\|Long-term incentives]] | Results or share price over several years | The share price moves for reasons the executive doesn't control |
| Pension, often with a [[Executive Retirement Plan\|supplementary plan]] | Staying with the company | Cost is hard for shareholders to see |
| [[Group Insurance\|Group benefits]] and perquisites | Health, security, convenience | No link to results |
| Severance and change-in-control terms | Accepting the risk of losing the job | Can reward failure |

> [!example]- How much of this executive's pay is at risk? {Example}
> For one year a chief executive has a salary of $\$800{,}000$, a bonus of $\$600{,}000$, share awards of $\$1{,}200{,}000$ and options of $\$400{,}000$ at grant-date fair value, a pension value of $\$250{,}000$ and perquisites of $\$50{,}000$.
>
> > [!answer]-
> > - The total is $800 + 600 + 1{,}200 + 400 + 250 + 50 = \$3{,}300$ thousand.
> > - Pay that depends on results or the share price is $600 + 1{,}200 + 400 = \$2{,}200$ thousand.
> > - That is $2{,}200/3{,}300 = 67\%$ of the total.
> > - The grant-date value isn't what the executive will receive. The options could end up worth nothing.

## Severance

**Severance** is a payment for losing the job without cause. For most employees, employment standards law sets a minimum. An executive's contract usually promises more, often a multiple of salary and bonus. In the accounts it is an [[Employment Termination Benefit|employment termination benefit]].

## Change in control

A **change-in-control agreement** sets what an executive receives if the company is taken over. It may pay on the takeover alone, or only if the executive also loses the job within a set time. It is meant to let executives judge a bid on its merits when their own jobs are at stake. The usual terms are cash severance, early vesting of share awards and extra pension service.

The value of an award that vests early is part of the payment. For an option it is the gain on exercise, and for a share unit it is the share price.

> [!example]- What would this change-in-control agreement pay? {Example}
> An executive earns a salary of $\$600{,}000$ with a target bonus of 60% of salary. If the company is taken over and she loses her job, she receives two years of salary and target bonus, and all her awards vest. She holds 40,000 unvested options with an exercise price of $\$25$ and 20,000 unvested share units. The share price is $\$31$.
>
> > [!answer]-
> > - Cash severance is $2 \times (600{,}000 + 360{,}000) = \$1{,}920{,}000$.
> > - The options are worth $40{,}000 \times (31 - 25) = \$240{,}000$.
> > - The share units are worth $20{,}000 \times 31 = \$620{,}000$.
> > - The total is $\$2{,}780{,}000$.

## Governance

The board sets executive pay, usually on the advice of a **compensation committee**. Good practice shows in what Canadian public companies must disclose about it in the [[Proxy Circular|proxy circular]]:

- Whether each committee member is independent, and what relevant experience they have.
- What the pay program is meant to reward, how each amount is decided, and which companies are used as a benchmark.
- Whether the board considered the risks the pay program could encourage, and how it limits them.
- Any consultant used, the fees for pay advice, and the fees for other work. Large fees for other work could compromise the advice.
- Whether executives may hedge the shares they are given. Hedging would undo the link to the share price.

> [!trap] Adding contributions to the pension fund as pay
> The pension value is the change in the executive's [[Defined Benefit Obligation|defined benefit obligation]] that comes from service and pay. The cash the company put in the fund that year is a funding decision and says nothing about what the executive earned.
