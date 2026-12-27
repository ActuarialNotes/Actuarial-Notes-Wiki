---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:7a7dd63d2c391bf60c3ef6c18a6689859040814ce12307bd7231f5df442f3122
  sources:
    - "Income Tax Act, R.S.C. 1985, c. 1 (5th Supp.), s. 146.3, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Income Tax Regulations, C.R.C., c. 945, 7308(4), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Registered Retirement Income Fund.md
---

A **Registered Retirement Income Fund** (RRIF) is a tax-deferred account that pays income to its owner in retirement, with a minimum withdrawal every year. It is registered under section 146.3 of the [[Income Tax Act]]. Most RRIFs are opened with money from a [[Registered Retirement Savings Plan]], which must mature by the end of the year in which the owner turns 71.

The minimum for a year is the balance at the start of the year times a prescribed factor, which is

> $$M = f_x \times B$$

- $B$ is the market value of the fund on January 1.
- $f_x$ is the factor for the owner's age $x$ on January 1. Below 71 it is $1/(90-x)$. From 71 it comes from the table in section 7308(4) of the *Income Tax Regulations*.

| Age | Factor | Age | Factor |
|:--|:--|:--|:--|
| 65 | 4.00% | 80 | 6.82% |
| 70 | 5.00% | 85 | 8.51% |
| 71 | 5.28% | 90 | 11.92% |
| 75 | 5.82% | 95 and over | 20.00% |

There is no maximum, and nothing has to be withdrawn in the year the fund is opened. Every withdrawal is taxed as income.

> [!example]- What must this owner withdraw in the next two years? {Example}
> A RRIF holds $\$400{,}000$ on January 1, when the owner is 71. She withdraws the minimum at the start of each year, and the fund earns 4% a year. The factor at 72 is 5.40%.
>
> > [!answer]-
> > - The first withdrawal is $0.0528(400{,}000) = \$21{,}120$.
> > - The balance grows to $(400{,}000 - 21{,}120)(1.04) = \$394{,}035$ by the next January 1.
> > - The second withdrawal is $0.0540(394{,}035) = \$21{,}278$.

## Choosing the age

An owner can elect, before any payment is made, to use the age of a younger spouse. The factor is lower, so less has to be withdrawn and more stays sheltered from tax.

> [!example]- How much does a younger spouse's age save? {Example}
> The owner above has a spouse aged 65 and elects to use that age.
>
> > [!answer]-
> > - The factor is $1/(90 - 65) = 4.00\%$.
> > - The minimum is $0.0400(400{,}000) = \$16{,}000$ instead of $\$21{,}120$.

## RRIF, LIF and life annuity

| | RRIF | [[Life Income Fund\|LIF]] | [[Life Annuity\|Life annuity]] |
|:--|:--|:--|:--|
| Source of the money | Personal savings | A pension plan | Either |
| Minimum each year | Yes | Yes, the same | Fixed payment |
| Maximum each year | None | Yes | Fixed payment |
| Who bears longevity risk | The owner | The owner | The insurer |
| Left for the estate | The balance | The balance | Nothing, unless there is a guarantee |

An owner who takes only the minimum never empties the fund, because each withdrawal is a share of what is left. The income falls in later years as the balance shrinks, which is a risk to plan for in [[Decumulation|decumulation]].

> [!trap] Using the balance at year end
> The minimum is based on the value and the age at the start of the year. A fall in the market during the year doesn't reduce it.
