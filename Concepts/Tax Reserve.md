---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1fe4c82ff9dd2ed9fa5837df3af46c1125984c4eec58653b7567a5287a0e40bc
  sources:
    - "26 U.S.C. 807, subsections (c)–(f), sha256:892db7d04130f99d989cc4585743e28a8ff29b4ee3f6299ee1e28f38382a5831 — https://www.law.cornell.edu/uscode/text/26/807"
    - "26 CFR 1.807-1, whole section, sha256:7bb84328112ad785eb6ba129a7d45259e2efad2ddaf0f2ca66a1adfe01e351e6 — https://www.law.cornell.edu/cfr/text/26/1.807-1"
    - "26 CFR 1.807-4, whole section, sha256:8951e457735546725ff5163a9db8cb9f161a9d319dbad56afff278c82e143958 — https://www.law.cornell.edu/cfr/text/26/1.807-4"
    - "American Academy of Actuaries, FAQ on Certain Insurance Reserves for U.S. Taxable Income, December 2021, questions 6–12, 18, 19 and 22, pp. 6–15, sha256:b99d42c656e22645d51b1c25209a4d816e6396fdfb1f249087fc758f0ae979c2 — https://actuary.org/wp-content/uploads/2021/12/Tax_WG_FAQ2%20.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Tax Reserve.md
---

A **Tax Reserve** is the policy reserve that an insurer may use when it calculates its taxable income. In the United States it is set by section 807 of the Internal Revenue Code, and it is usually smaller than the reserve in the insurer's statutory statement. For a life insurance contract it is

> $$V^{\text{tax}} = \min\left(\max\left(\text{NSV},\ 0.9281\,V^{\text{NAIC}}\right),\ V^{\text{stat}}\right)$$

- $\text{NSV}$ is the net surrender value, after any surrender charge.
- $V^{\text{NAIC}}$ is the reserve on the method the NAIC prescribes for the contract at the valuation date, less the items tax law excludes.
- $V^{\text{stat}}$ is the statutory reserve for the contract.

The calculation is made for each contract. The $92.81\%$ factor, the floor and the cap are not applied to the block's total.

> [!example]- What is the total tax reserve for these two contracts? {Example}
>
> | Contract | NAIC method | Net surrender value | Statutory |
> | --- | ---: | ---: | ---: |
> | A | 5,000 | 4,000 | 5,000 |
> | B | 8,000 | 7,800 | 8,000 |
>
> > [!answer]-
> > - Contract A: $0.9281 \times 5{,}000 = 4{,}640.50$, above its surrender value.
> > - Contract B: $0.9281 \times 8{,}000 = 7{,}424.80$, so the surrender value of $7{,}800$ applies.
> > - Neither reaches its cap, and the total is $12{,}440.50$.
> > - Applied to the totals, the rule would give $0.9281 \times 13{,}000 = 12{,}065.30$, which is wrong.

## From the statutory reserve to the tax reserve

The NAIC method is the [[Commissioners Reserve Valuation Method|CRVM]] for life insurance and the CARVM for annuities. For recent policies these include the [[Principles-Based Reserving|principle-based]] methods. The steps are

1. Start with the reserve on the NAIC method in force at the valuation date.
2. Remove the items tax law doesn't allow. These include deficiency reserves, asset adequacy reserves, and amounts for deferred and uncollected premiums.
3. Multiply by $92.81\%$.
4. Take the net surrender value if it is larger.
5. Limit the result to the statutory reserve.

The statutory cap in step 5 includes deficiency reserves, but it leaves out deferred and uncollected premiums.

> [!example]- What is the tax reserve after these exclusions? {Example}
> A life insurance contract has a statutory reserve of $\$20{,}000$. That includes a deficiency reserve of $\$900$ and $\$600$ for deferred premiums. Its net surrender value is $\$16{,}500$.
>
> > [!answer]-
> > - The NAIC method reserve for tax is $20{,}000 - 900 - 600 = \$18{,}500$.
> > - $92.81\%$ of it is $\$17{,}169.85$, which is above the surrender value.
> > - The cap is $20{,}000 - 600 = \$19{,}400$, so it has no effect.
> > - The tax reserve is $\$17{,}169.85$.

## Other kinds of contract

Some reserves follow a different rule.

| Reserve | Treatment |
| --- | --- |
| Variable contract | The larger of the net surrender value and the separate account part, plus $92.81\%$ of the excess of the NAIC reserve over that amount; capped at the statutory reserve |
| Supplemental benefit, such as waiver of premium or accidental death | Calculated separately from the main contract |
| Obligation with no life contingency, such as a period-certain annuity | Present value at the highest interest rate the NAIC permits, at least the net surrender value; no $92.81\%$ factor |
| Dividend accumulations and other amounts held at interest | Usually the statutory amount; no $92.81\%$ factor |

> [!example]- What is the tax reserve for this variable annuity? {Example}
> The separate account part of the reserve is $\$88{,}000$, the net surrender value is $\$92{,}000$, and the NAIC method reserve is $\$101{,}000$. The statutory reserve is the same as the NAIC reserve.
>
> - The larger of $\$88{,}000$ and $\$92{,}000$ is $\$92{,}000$.
> - The excess is $101{,}000 - 92{,}000 = \$9{,}000$, and $92.81\%$ of it is $\$8{,}352.90$.
> - The tax reserve is $\$100{,}352.90$, below the cap.

## Effect on taxable income

An increase in tax reserves over the year is a deduction. A decrease is income.

> $$\Delta\text{Tax} = -\tau\left(V^{\text{tax}}_{t} - V^{\text{tax}}_{t-1}\right)$$

- $\tau$ is the corporate tax rate, $21\%$ in the United States.
- $V^{\text{tax}}_{t-1}$ and $V^{\text{tax}}_{t}$ are the tax reserves at the start and the end of the year.

Because the tax reserve grows by less than the statutory reserve while a block is growing, tax is paid earlier than statutory profit suggests. The difference reverses as the policies end. [[Life Insurance Company Taxation]] covers the rest of taxable income, including the DAC tax.

> [!example]- How much extra tax does the smaller reserve cause this year? {Example}
> The statutory reserve rises from $\$40$ million to $\$50$ million. The tax reserve is $92.81\%$ of it at both dates.
>
> - The tax reserve rises by $0.9281 \times 10 = \$9.281$ million.
> - The deduction is $\$0.719$ million less than the statutory increase.
> - At $21\%$ the insurer pays about $\$151{,}000$ more tax this year. It gets this back as the reserve is released.

## Changes of basis

If the insurer changes how it calculates the reserve for policies already in force, the difference is not deducted or taxed as an ordinary change in reserve. It is measured at the end of the year of change, on policies issued before that year:

> $$\text{Adjustment} = V^{\text{tax, new}} - V^{\text{tax, old}}$$

- If it is positive, the whole amount is deducted in the year of change.
- If it is negative, the amount is income spread evenly over four years, starting with the year of change.

> [!example]- How is this change of basis taxed? {Example}
> At the end of the year of change, the tax reserve on policies issued in earlier years is $\$120$ million on the old basis and $\$112$ million on the new one. At the start of the year it was $\$115$ million on the old basis.
>
> - The ordinary increase, on the old basis, is $120 - 115 = \$5$ million, which is deducted.
> - The change of basis is $-\$8$ million, so $\$2$ million is added to income in each of four years.
> - The net deduction this year is $5 - 2 = \$3$ million.
> - Next year starts with the new reserve of $\$112$ million.

> [!trap] Applying the factor to the statutory reserve
> The $92.81\%$ applies after deficiency reserves and the other excluded items are removed. The statutory reserve is used only for the cap.
