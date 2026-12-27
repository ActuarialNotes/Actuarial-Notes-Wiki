---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:af00f37e7b526a21e26ebd36d5a326a04548daa0b47858dcb415a218b58a4fb8
  sources:
    - "IRS news release, 401(k) limit increases to $24,500 for 2026, sha256:dab952ca4102ed87f6e7b612d9d886367adba37342d74f634005d2ead08eeac3 — https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500"
    - "26 U.S.C. 401(k), 2024 edition, sha256:c61aa7dff81d72986d79f33aa29eaa02ced47573fd9edff15273bee4f4ea6dfd — https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapD-partI-subpartA-sec401.htm"
    - "CAPSA Guideline No. 3, Guideline for Capital Accumulation Plans (September 2024), s. 1.2.1, sha256:d500b957b6d72fe0f642830f47845e58e50694e3b8907fcc0a7f863e622fee3b — https://www.capsa-acor.org/Documents/View/2099"
    - "Income Tax Act (Canada), ss. 146.2(2), 147(2), sha256:7c7f27540e9644658da245f74efe8b76deb5c6a82e16838a17f8475851033c99 — https://laws-lois.justice.gc.ca/eng/acts/I-3.3/"
    - "Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, s. 63, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08"
    - "Exam RET 101 curated past exam solutions, RETDAC/U Spring 2022 Q2, Fall 2020 Q1, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Savings Plan.md
---

A **Savings Plan** is a [[Defined Contribution Plan|defined contribution]] arrangement in which employees choose how much of their pay to save, usually up to a legal or plan limit, and the employer often adds a contribution that matches part of what they save. Each employee has an individual account, and the benefit is whatever the account has grown to. An account is only as large as the contributions the employee makes, the match they attract and the return earned.

The employer's matching contribution for the year is

> $$M = m\,\min(c,\,k)\,S$$

- $S$ is the employee's pay for the year.
- $c$ is the share of pay the employee contributes.
- $m$ is the match rate, the amount the employer adds for each dollar matched.
- $k$ is the highest share of pay that is matched.

A plan described as "50% of the first 6% of pay" has $m = 0.50$ and $k = 0.06$, so its most generous match is 3% of pay.

> [!example]- What goes into each employee's account for the year? {Example}
> A savings plan matches 50% of contributions up to 6% of pay. Two employees each earn $\$60{,}000$. The first contributes 8% of pay and the second contributes 4%.
>
> > [!answer]-
> > - The first employee contributes $0.08 \times 60{,}000 = \$4{,}800$.
> > - Only 6% of pay is matched, so the match is $0.50 \times 0.06 \times 60{,}000 = \$1{,}800$ and the account receives $\$6{,}600$.
> > - The second employee contributes $0.04 \times 60{,}000 = \$2{,}400$, and the match is $0.50 \times 2{,}400 = \$1{,}200$.
> > - The second account receives $\$3{,}600$. Saving another 2% of pay would have brought in the remaining $\$600$ of match.

## Compared with a defined contribution pension plan

| | Savings plan | Defined contribution pension plan |
| :--- | :--- | :--- |
| Employee contributions | Voluntary, at a rate the employee chooses | Often required, at a rate the plan sets |
| Employer contributions | Often a match, so nothing for an employee who saves nothing | Often a fixed share of pay for every member |
| Main purpose | Saving, for retirement or for other goals | Retirement income |
| Access before retirement | Withdrawals may be allowed | Restricted, in Canada by pension law |

Both leave the investment, inflation and longevity risk with the employee. A savings plan adds the risk that the employee does not save, or withdraws the money early.

## Common vehicles

| Country | Vehicle | Contributions |
| :--- | :--- | :--- |
| U.S. | 401(k) plan | The employee elects to have part of their wages paid into an account, and the employer may match those deferrals or contribute for every participant. |
| Canada | Group [[Registered Retirement Savings Plan|registered retirement savings plan]] (RRSP) | Contributions are tax deductible, within the employee's own RRSP room. |
| Canada | Deferred profit sharing plan (DPSP) | Only the employer contributes. |
| Canada | Tax-free savings account (TFSA) | Contributions come from after-tax pay. |

The Canadian vehicles are examples of a *capital accumulation plan*, the name used in the pension regulators' Guideline No. 3 (September 2024) for a tax-assisted plan whose members choose among two or more investment options.

Contribution limits are set by law and change each year. In the U.S. the limit on an employee's own 401(k) contributions is $\$24{,}500$ for 2026, before the extra "catch-up" amount allowed from age 50.

## Tax now or tax later

A traditional 401(k) or RRSP contribution is made before tax, grows untaxed and is taxed when withdrawn. A Roth 401(k) or TFSA contribution is made after tax and is not taxed when withdrawn. If the pre-tax amount $C$ earns $i$ a year for $n$ years, the amounts left after tax are

> $$C\,(1+i)^n\,(1-t_r) \qquad \text{and} \qquad C\,(1-t_w)\,(1+i)^n$$

- $t_r$ is the tax rate when the money is withdrawn in retirement, which applies to the first expression.
- $t_w$ is the tax rate while working, which applies to the second.

The growth factor is the same in both, so the two tie when the tax rates are equal. Paying tax later wins when the retirement rate is lower.

> [!example]- Which account leaves this employee with more after tax? {Example}
> An employee can put $\$5{,}000$ of pre-tax pay into a tax-deferred account, or pay the tax now and save the rest in an account whose withdrawals are not taxed. The tax rate is 30% now and is expected to be 20% in retirement. Both accounts earn 5% a year for 20 years.
>
> > [!answer]-
> > - The growth factor is $1.05^{20} = 2.6533$.
> > - The tax-deferred account grows to $5{,}000 \times 2.6533 = \$13{,}266$, which is $13{,}266 \times 0.80 = \$10{,}613$ after tax.
> > - The after-tax account starts at $5{,}000 \times 0.70 = \$3{,}500$ and grows to $3{,}500 \times 2.6533 = \$9{,}287$.
> > - The tax-deferred account leaves about $\$1{,}327$ more, because the employee's tax rate falls in retirement.

## Design features

These features raise the amount saved:

- **Automatic enrolment** starts contributions from an employee's pay unless they opt out.
- **Automatic escalation** raises the employee's contribution rate over time.
- **A stretched match** spreads the same employer cost over more employee saving, such as 50% of the first 6% of pay in place of 100% of the first 3%.
- **A core contribution** goes to every eligible employee, including those who save nothing.
- **Limits on withdrawals** keep the money invested until retirement.

Matching rewards the employees who can afford to save. An employer that wants a base level of retirement income for everyone needs a core contribution as well.

> [!example]- How much is the match worth to this employee at retirement? {Example}
> An employee aged 40 earns $\$60{,}000$ and contributes 6% of pay at the end of each year until 65. The employer matches 50% of the contribution. Pay stays level and the account earns 5% a year.
>
> > [!answer]-
> > - The employee contributes $0.06 \times 60{,}000 = \$3{,}600$ a year and the employer adds $\$1{,}800$.
> > - The accumulated value of $\$1$ a year for 25 years is $(1.05^{25} - 1)/0.05 = 47.7271$.
> > - The account reaches $5{,}400 \times 47.7271 = \$257{,}726$ at 65.
> > - The match supplies $1{,}800 \times 47.7271 = \$85{,}909$ of that, a third of the account.

> [!trap] Counting the match an employee doesn't earn
> The match depends on the employee's own contribution. A plan matching 100% of the first 6% of pay costs the employer 6% of pay only for employees who save at least 6%, and adds nothing to the account of an employee who saves nothing.
