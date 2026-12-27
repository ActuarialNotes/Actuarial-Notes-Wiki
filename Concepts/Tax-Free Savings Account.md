---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:a95502c254d126e3bd49a04f1d034edb6bd4e7d5bfd2eab13db14bc5ec62428a
  sources:
    - "Justice Canada, Income Tax Act, 146.2, 207.01, 207.02, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Canada Revenue Agency, MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE (December 1, 2026), table of limits, sha256:54c470f7c3bacd648baea3c25dd51dbcea69f142daf94393934ca02014ae56c3 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Tax-Free Savings Account.md
---

A **Tax-Free Savings Account** (TFSA) is a registered account for Canadian residents aged 18 or older in which investment income and withdrawals are not taxed. Contributions come from after-tax income and can't be deducted.

Contribution room at the start of year $t$ is

> $$\text{Room}_t = \text{Unused room}_{t-1} + \text{Withdrawals}_{t-1} + L_t$$

- $L_t$ is the TFSA dollar limit for the year. It was $\$7{,}000$ in each of 2024, 2025 and 2026.

The limit is indexed to prices from a base of $\$5{,}000$ and rounded to the nearest $\$500$. It doesn't depend on earnings.

> [!example]- How much can this person contribute in 2026? {Example}
> At the end of 2025 a saver had unused room of $\$4{,}000$. During 2025 she withdrew $\$10{,}000$.
>
> > [!answer]-
> > - Room for 2026 is $4{,}000 + 10{,}000 + 7{,}000 = \$21{,}000$.
> > - Before January 1, 2026 she could put back only $\$4{,}000$. The withdrawal is added in the next year.

A contribution above the room is taxed at 1% a month on the highest excess in the month, with no grace amount.

## TFSA or RRSP

| | TFSA | [[Registered Retirement Savings Plan\|RRSP]] |
| :--- | :--- | :--- |
| Contribution | Not deductible | Deductible |
| Withdrawal | Not taxed, and room comes back | Taxed as income, and room is lost |
| Effect on income-tested benefits | None | Withdrawals count as income |
| Room | The same for everyone, from age 18 | 18% of earned income, less the pension adjustment |
| Latest age | None | End of the year of turning 71 |

If the tax rate is the same going in and coming out, the two give the same result. A TFSA is better when the rate in retirement is higher. That includes many low earners, whose income-tested benefits such as the Guaranteed Income Supplement fall as RRSP income rises.

> [!example]- Which account should this worker use? {Example}
> A worker has $\$2{,}000$ of pay to save, taxed at 20% now. In retirement his tax rate would be 20%, and each dollar of other income would also cut his Guaranteed Income Supplement by 50 cents. The money doubles by then.
>
> > [!answer]-
> > - TFSA: $2{,}000(0.80)(2) = \$3{,}200$ to spend.
> > - RRSP: the $\$2{,}000$ grows to $\$4{,}000$. Tax takes $\$800$ and the lower benefit costs $\$2{,}000$, which leaves $\$1{,}200$.
> > - The TFSA leaves him with $\$2{,}000$ more.

## In an employer's plan

An employer can offer a **group TFSA** beside or in place of a [[Group RRSP|group RRSP]]. Its contributions are taxable pay to the employee with no deduction to offset them. No pension adjustment arises, so the account doesn't affect pension or RRSP limits. It suits lower-paid staff and members who have used up their RRSP room.

On death a spouse named as successor holder takes over the account without using any room.

> [!trap] Replacing a withdrawal in the same year
> Room for a withdrawn amount comes back on January 1 of the next year. Putting the money back sooner uses other room, and any excess is taxed.
