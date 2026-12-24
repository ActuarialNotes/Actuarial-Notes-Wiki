---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:640ddadc44fe7dac7dddc9619c705a8cd816971dad67505e3f72afeb4dfd1ca6
  sources:
    - "Ontario Regulation 909 (General) under the Pension Benefits Act, ss. 3.0.1, 4, 5, 7.0.1-7.1, 8, 11.1, 11.2 and its Table 1, consolidation from July 1, 2026, sha256:7a6dd4efa9d80dc62434382b2f2f5114fff72fc9d8564e9db1ea949be4ff2652 — https://www.ontario.ca/laws/regulation/900909"
    - "Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 14.0.1, 55, 55.1, 55.2, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08"
    - "Pension Benefits Standards Act, 1985, s. 10.1, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml"
    - "Pension Benefits Standards Regulations, 1985 (SOR/87-19), ss. 9, 9.3, consolidation current to March 31, 2026, sha256:8870c0b56d35d163a83c6a0257e15c477d5c5d17a1e0aa4928e17254730f73fb — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-87-19.xml"
    - "Income Tax Act (Canada), s. 147.2(2), consolidation current to November 12, 2026, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Income Tax Regulations (C.R.C., c. 945), s. 8516, consolidation current to November 12, 2026, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "SOA RET 301 March 2026 model solutions, maximum permissible contributions, sha256:69a1a64f4348ecd5bcdb916e1db07270e6c0bf2f03a570b37eccb268d1b200ac — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret301-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Funding Rule.md
---

A **Funding Rule** is a requirement in pension or tax law that sets the least or the most that can be paid into a [[Defined Benefit Plan|defined benefit]] plan. In Canada the pension benefits standards acts set the minimum, and the [[Income Tax Act]] sets the maximum. The [[Funding Policy|funding policy]] chooses a contribution between the two.

The rules on this page are Ontario's, from Regulation 909 as of July 1, 2026, for a single-employer plan. The last sections compare the federal minimum and give the tax maximum.

The minimum for a year is

> $$C_{\min} = NC\,(1 + PfAD) - C_{\text{ee}} + SP$$

- $NC$ is the [[Normal Cost|normal cost]] of the year, including any allowance for expenses paid from the fund.
- $PfAD$ is the provision for adverse deviations, as a percentage.
- $C_{\text{ee}}$ is members' required contributions.
- $SP$ is special payments due in the year.

Normal cost and special payments are paid monthly.

## The provision for adverse deviations

The provision is added to the [[Going-Concern Valuation|going-concern]] liability as well as to the normal cost. Future indexing and annuities already bought can be left out of it. The percentage is

> $$PfAD = A + B + C$$

- $A$ is 5% for a closed plan and 4% for any other.
- $B$ depends on the share of the target asset mix outside fixed income, from the table below, interpolated.
- $C$ is the duration of the liabilities times the excess of the going-concern discount rate over the benchmark rate, and zero if there is no excess.

| Non-fixed income | 0% | 20% | 40% | 50% | 60% | 70% | 80% | 100% |
|---|---|---|---|---|---|---|---|---|
| $B$, closed plan | 0% | 2% | 4% | 5% | 7% | 11% | 15% | 23% |
| $B$, other plans | 0% | 1% | 2% | 3% | 4% | 6% | 8% | 12% |

The benchmark rate is

> $$BDR = 0.5\% + y + 1.5\% \times w_F + 5\% \times (1 - w_F)$$

- $y$ is the yield on long-term Government of Canada bonds at the valuation date.
- $w_F$ is the share of the target mix in fixed income.

## Special payments

| Shortfall | Paid off over | Starts |
|---|---|---|
| Going-concern unfunded liability, after the provision | 10 years | One year after the valuation date |
| Increase in the going-concern liability from an amendment | 8 years | At the amendment's effective date |
| Reduced solvency deficiency, the gap to 85% | 5 years | At the valuation date, or up to 12 months later |

Each new valuation replaces the last 10-year schedule with a new one. Payments from the earlier report continue for the first year, and an amendment's 8-year schedule runs its full term. If the valuation shows a going-concern excess, the excess ends or shortens the schedules that are left. Solvency schedules are not reset this way. A new one covers only what the scheduled payments do not. The [[Solvency Valuation]] page gives the solvency formula.

> [!example]- What must this employer pay in 2026 and 2027? {Example}
> An open Ontario plan is valued at December 31, 2025. The going-concern liability is $\$40.0$ million at 5.75% and $\$45.6$ million at 4.75%, and assets are $\$39.0$ million. The normal cost is $\$1.2$ million a year, and members pay $\$300{,}000$. The target mix is half fixed income, and the long Canada yield is 3.40%. The solvency ratio is 88%, and there are no earlier schedules. Payments are at the end of each month, and the normal cost is the same in both years.
>
> > [!answer]-
> > - The benchmark is $0.5\% + 3.4\% + 0.75\% + 2.5\% = 7.15\%$. It is above 5.75%, so $C = 0$.
> > - The provision is $4\% + 3\% + 0\% = 7\%$.
> > - The liability with the provision is $40.0(1.07) = \$42.8$ million, so the unfunded liability is $\$3.8$ million.
> > - The solvency ratio is above 85%, so there is no solvency payment.
> > - In 2026 the employer pays $1{,}200{,}000(1.07) - 300{,}000 = \$984{,}000$.
> > - From January 2027 the special payment is $3{,}800{,}000/91.708 = \$41{,}436$ a month for 120 months, or $\$497{,}229$ a year.
> > - In 2027 the employer pays $984{,}000 + 497{,}229 = \$1{,}481{,}229$.

The factor 91.708 is the value of 120 payments of $\$1$ a month at 5.75% a year.

## Contribution holidays

An employer can use surplus in place of normal cost and its provision. The available actuarial surplus is zero if special payments are required. Otherwise it is the smaller of:

- going-concern assets less the liability, the provision and any credit balance
- the amount that would bring the transfer ratio down to 105%

> [!example]- How much surplus can this employer use? {Example}
> An Ontario plan has no special payments and no credit balance. Going-concern assets are $\$62.0$ million, and the liability is $\$50.0$ million before an 8% provision. Solvency assets are $\$60.5$ million. The liabilities in the transfer ratio are $\$54.0$ million.
>
> - On the going-concern basis the excess is $62.0 - 50.0(1.08) = \$8.0$ million.
> - On the transfer ratio basis it is $60.5 - 1.05(54.0) = \$3.8$ million.
> - The available actuarial surplus is $\$3.8$ million.

To take the holiday the administrator must also:

1. File an actuarial cost certificate in the first 90 days of the fiscal year. A new valuation dated no earlier than the day before the year begins can replace it.
2. Use no more than the smaller of the available surplus the last report gives for that fiscal year and the available surplus the certificate estimates.
3. Give notice to members, former members, retired members and the union, normally in the first six months of the fiscal year.

## Benefit improvements

An amendment that raises past benefits is void if it would leave the solvency ratio or the going-concern funded ratio below 80%. The employer can avoid this with a lump sum at least equal to the larger of the increases in the two liabilities.

The increase in the going-concern liability that is not paid by a lump sum is paid off over eight years. The [[Plan Amendment#Notice and registration|plan amendment]] page covers notice and registration.

## The federal minimum

Under the Pension Benefits Standards Act, 1985 (regulations as of March 31, 2026):

- A going-concern unfunded liability is paid off over 15 years.
- The solvency payment is one fifth of the deficiency, based on a three-year average solvency ratio, less going-concern special payments for the year.
- Contributions can be reduced by the smaller of the going-concern excess and solvency assets above 105% of solvency liabilities.
- An amendment needs OSFI's authorization if it would take the solvency ratio below 85%.

Both laws let an employer replace some solvency payments with a letter of credit, up to 15% of the solvency liabilities.

## The maximum

For a plan that is not a designated plan, the largest deductible contribution is generally the employer's normal cost, including expenses and the provision, plus the larger of:

- the going-concern unfunded liability
- the [[Hypothetical Wind-Up Valuation|hypothetical wind-up]] deficiency

If the plan in the first example has a wind-up deficiency of $\$8.3$ million, its 2026 maximum is $984{,}000 + 8{,}300{,}000 = \$9{,}284{,}000$.

When there is surplus, the actuary can ignore only the part up to 25% of the going-concern liabilities. An employer cannot contribute while the plan has more surplus than that, except as pension law requires.

> [!trap] Starting the new payment too early
> Ontario's new going-concern payment begins a year after the valuation date. The first year's minimum uses the previous schedule, which can be zero.
