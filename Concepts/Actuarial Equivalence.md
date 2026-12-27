---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:3814897e055d8403e4e726cf805a70b99c9f8bfb4b9ac180468e8533262184e9
  sources:
    - "CIA Standards of Practice (effective April 1, 2026), ss. 3520.10, 3530.06, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
    - "Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 41, 42, 44, 49, 74, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08"
    - "Pension Benefits Standards Act, 1985, s. 16, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml"
    - "Ontario Regulation 909 (General) under the Pension Benefits Act, ss. 19, 51.1, consolidation from July 1, 2026, sha256:7a6dd4efa9d80dc62434382b2f2f5114fff72fc9d8564e9db1ea949be4ff2652 — https://www.ontario.ca/laws/regulation/900909"
    - "Income Tax Regulations (C.R.C., c. 945), s. 8503(3)(c), consolidation current to November 12, 2026, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Actuarial Equivalence.md
---

**Actuarial Equivalence** is equality between the actuarial [[Present Value|present values]] of two forms of benefit on the same interest and mortality assumptions. A [[Pension Plan|pension plan]] uses it to change when or how a pension is paid without changing its value.

If a yearly pension of $P_1$ has annuity factor $a_1$, the equivalent pension in another form is

> $$P_2 = P_1 \times \frac{a_1}{a_2}$$

- $a_1$ is the present value of $\$1$ a year in the original form, at the date of the change.
- $a_2$ is the present value of $\$1$ a year in the new form, at the same date.

The ratio $a_1/a_2$ is the conversion factor.

> [!example]- What pension with a 60% survivor benefit is equivalent to this single life pension? {Example}
> A member is retiring with a life-only pension of $\$30{,}000$ a year. On the plan's basis the life-only factor is 14.8, and the factor for a pension with 60% continuing to the spouse is 16.9.
>
> - The conversion factor is $14.8/16.9 = 0.87574$.
> - The pension is $30{,}000(0.87574) = \$26{,}272$ a year, with $\$15{,}763$ a year to the spouse after the member's death.
> - Both pensions are worth $30{,}000(14.8) = \$444{,}000$.

The [[Optional Form of Payment]] page covers the other forms in the same way.

## The basis

Equivalence always depends on the assumptions, so the plan text names them or says how they are set. The choices are:

- **The interest rate.** A lower rate raises the value of later payments. It makes the early retirement reduction smaller and the survivor reduction larger.
- **The mortality table.** It has to be the same for both forms. A blended or unisex table gives men and women the same factor.
- **When the basis changes.** Fixed factors are easy to administer, but they drift from the market. When rates fall, factors set at a higher rate reduce early pensions by more than an equivalent amount.

A group's conversion factors do not fit every member. A member in poor health gains by choosing a guarantee or a lump sum, and that [[Adverse Selection|adverse selection]] costs the plan money.

## Early and postponed retirement

A pension payable from normal retirement age can start early at an equivalent amount. The factor is

> $$ERF = \frac{a^{\text{def}}}{a^{\text{imm}}}$$

- $a^{\text{def}}$ is the factor at the early retirement date for a pension starting at normal retirement age.
- $a^{\text{imm}}$ is the factor at the same date for a pension starting at once.

> [!example]- What is the equivalent early pension at 57, and what does a subsidy add? {Example}
> A member of 57 has earned $\$24{,}000$ a year from 65. At 57, the factor for a pension from 65 is 11.2 and for an immediate pension 17.8. The plan reduces pensions by 3% for each year before 65.
>
> > [!answer]-
> > - The equivalent factor is $11.2/17.8 = 0.62921$, which gives $\$15{,}101$ a year.
> > - The plan pays $1 - 8(0.03) = 0.76$ of the pension, or $\$18{,}240$ a year.
> > - The equivalent pension is worth $24{,}000(11.2) = \$268{,}800$, and the plan's pension $18{,}240(17.8) = \$324{,}672$.
> > - The plan's formula adds a subsidy of $\$55{,}872$.

[[Early Retirement|Early retirement]] covers the subsidy further. A pension that starts after normal retirement age is increased the other way, because fewer payments remain.

Canadian law limits the use of these factors:

- **Early pensions.** Ontario's Pension Benefits Act (November 30, 2026) gives a former member the right to an early pension within 10 years of normal retirement. Its [[Commuted Value|commuted value]] must be no less than that of the deferred pension. The federal act has a similar rule.
- **Spouses.** The Ontario joint and survivor pension must be worth no less than the member's normal pension.
- **Tax.** The [[Income Tax Act]] has its own minimum early retirement reduction, 0.25% a month from the earliest of age 60, 30 years of service and 80 points. A plan pays the smaller of its own pension and the largest that the tax rules allow. An equivalent reduction is usually steeper than the tax minimum.

## Lump sums

A commuted value is the lump sum equivalent of a deferred pension. In Canada its basis is not the plan's choice. Section 3500 of the CIA's Standards of Practice prescribes the rates and mortality, and Ontario's Regulation 909 makes that value the minimum for a member who transfers out.

A deferred pension is normally valued from normal retirement age. If the member can start early on better terms than an equivalent pension, the value is half that at the age with the largest value and half that at the earliest age with an unreduced pension.

> [!example]- How much do early retirement rights add to this member's commuted value? {Example}
> A member of 50 has earned a pension of $\$24{,}000$ a year from 65. With [[Plan Member Rights#Grow-in|grow-in]] the member could retire unreduced at 60, or from 55 with a reduction of 3% for each year before 60. At 50, the factors for pensions starting at 55, 60 and 65 are 14.9, 11.4 and 8.5. Age 55 gives the largest value. Without grow-in an early start is actuarially equivalent.
>
> > [!answer]-
> > - Without grow-in every starting age has the same value, $24{,}000(8.5) = \$204{,}000$.
> > - Starting at 55 with grow-in is worth $24{,}000(0.85)(14.9) = \$303{,}960$.
> > - Starting at 60 unreduced is worth $24{,}000(11.4) = \$273{,}600$.
> > - The commuted value is $0.5(303{,}960) + 0.5(273{,}600) = \$288{,}780$.
> > - Grow-in adds $\$84{,}780$.

## Shortened life expectancy

The usual tables overstate the value of a life pension to someone who is dying. In Ontario a former or retired member can apply to withdraw the commuted value when a physician states that an illness or disability is likely to shorten life expectancy to less than two years. A spouse has to consent. A commuted value on standard mortality is worth more than the pension would be likely to pay.

> [!trap] Mixing dates in the ratio
> Both factors must be taken at the same date. Dividing the factor at 65 by the factor at 57 leaves out eight years of interest and survival.
