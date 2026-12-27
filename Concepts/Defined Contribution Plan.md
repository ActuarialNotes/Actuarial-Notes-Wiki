---
aliases:
  - DC
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:450bce8b16566ed63d3cc0111a7a4194ad9384d84b304047448d122fbdbbfbe6
  sources:
    - "SOA, Exam ALTAM sample written-answer solutions (January 2026), Q37-Q38 pp. 76-78, sha256:3e52f41d261382185358d31d5ce2eed38ef94578f2c04dce17a3d38b50385e90 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf"
    - "SOA, Tables for Exam FAM (October 2024), SULT, sha256:430c8babdb38ff53ae7ce7d5d1d3bd55c2890eeb9ae96db5015121d1c2f11e17 — https://www.soa.org/globalassets/assets/files/edu/2024/fall/2024-10-exam-fam-tables.pdf"
    - "Income Tax Regulations, C.R.C., c. 945, 8301(4), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Defined Contribution Plan.md
---
A **Defined Contribution Plan** (DC plan) is a [[Retirement Plan|retirement plan]] in which the employer and member pay a fixed contribution rate $c$ of salary into the member's own account. The retirement income is whatever the accumulated account can buy, typically a [[Life Annuity|life annuity]] bought at retirement.

The contribution is promised and the benefit is not. The member bears the risks a [[Defined Benefit Plan|defined benefit plan]] leaves with the [[Plan Sponsor|plan sponsor]]: investment returns before retirement, annuity prices (interest rates and [[Mortality|longevity]]) at retirement, and, if no annuity is bought, outliving the account. The sponsor's cost is fixed at $c$ times payroll.

If each year's contribution is paid at its start and the account earns $i$ a year, the account at retirement after $n$ years is

> $$F_{x_0+n} = \sum_{k=0}^{n-1} c\,S_{x_0+k}\,(1+i)^{\,n-k}$$

- $x_0$ is the age at entry.
- $S_y$ is the salary in the year of age $y$ to $y+1$.

With monthly contributions, a common approximation is mid-year timing, $(1+i)^{n-k-1/2}$.

The annual pension the account buys is

> $$P = \frac{F_{x_0+n}}{\ddot{a}^{(12)}_{x_0+n}}$$

- $\ddot{a}^{(12)}_{x_0+n}$ is the price at retirement of an annuity of 1 a year, paid monthly for life.

Lower interest rates or longer lifetimes raise the annuity price at retirement and reduce the pension, so an annuity price or a pension projected before retirement is not guaranteed.

The replacement ratio, against the final year's salary, is

> $$R = \frac{P}{S_{x_0+n-1}}$$

## Salary growing at a constant rate

When salary grows at a rate $g$ a year, the sum is geometric and the account at retirement is

> $$F_{x_0+n} = c\,S_{x_0}(1+i)^n\, \frac{1-k^n}{1-k}$$

- $k = (1+g)/(1+i)$.

> [!example]- What is this member's replacement ratio? {Example}
> A member joins at 35 with salary $\$50{,}000$ in the year of age 35 to 36. Salaries rise 3.5% a year, 10% of salary is contributed at the start of each year to age 65, and the account earns 6%. At 65 the account buys a monthly life annuity at $\ddot{a}^{(12)}_{65} = 13.0870$.
>
> > [!answer]-
> > - With $k = 1.035/1.06$ and $n = 30$, the account is $F_{65} = 5{,}000\,(1.06)^{30}\,\frac{1 - k^{30}}{1 - k} = 5{,}000 \times 124.516 = 622{,}580$.
> > - The pension is $P = 622{,}580/13.0870 = 47{,}572$.
> > - The final year's salary is $S_{64} = 50{,}000\,(1.035)^{29} = 135{,}594$.
> > - The replacement ratio is $R = 47{,}572/135{,}594 = 35.1\%$.

## Required contribution rate

The account is proportional to $c$, so the contribution rate that meets a target replacement ratio $R^{*}$ is

> $$c^{*} = c\,\frac{R^{*}}{R}$$

- $R$ is the replacement ratio the rate $c$ gives.

> [!example]- What contribution rate gives this member a 60% replacement ratio if the account earns 6%, and if it earns 4%? {Example}
> At a 10% contribution rate, the member's replacement ratio is $35.084\%$ if the account earns 6% and $25.588\%$ if it earns 4%.
>
> > [!answer]-
> > - At 6%, $c^{*} = 0.10 \times 0.60/0.35084 = 17.1\%$.
> > - At 4%, $c^{*} = 0.10 \times 0.60/0.25588 = 23.4\%$.
> > - Two points less return cost the member 6.3 points more of pay a year.

> [!trap] Leaving out a year of interest on each contribution
> Contributions at the start of years 0 to $n-1$ earn $(1+i)^{n-k}$, not $(1+i)^{n-k-1}$, so the first earns $n$ years of interest and the last earns one. Mid-year contributions earn a half-year less.
