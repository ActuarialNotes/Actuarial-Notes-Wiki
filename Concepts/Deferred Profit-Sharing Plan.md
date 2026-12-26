---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:bfec0212342158ed4b8ef6f5e2a07c018b0ce5c0b8282c106eaab5e6fd52b2cd
  sources:
    - "Justice Canada, Income Tax Act, 147(2), 147(5.1), 144, 207.8, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Deferred Profit-Sharing Plan.md
---

A **Deferred Profit-Sharing Plan** (DPSP) is a registered trust that an employer pays into out of its profits for its employees. The employer deducts the contributions, and employees pay no tax until they receive the money.

Only the employer contributes. The [[Pension Adjustment|pension credit]] for a member is what the employer puts in, plus any forfeited amounts reallocated to the member. It can be at most

> $$\min\left(18\%\ \text{of compensation},\ \tfrac{1}{2} \times \text{money purchase limit}\right)$$

> [!example]- What is the most this employer can contribute to a DPSP? {Example}
> Two employees earn $\$70{,}000$ and $\$130{,}000$ in 2026, when half of the money purchase limit is $\$17{,}695$. Neither is in another plan.
>
> > [!answer]-
> > - For the first, 18% of pay is $\$12{,}600$, which is the limit.
> > - For the second, 18% of pay is $\$23{,}400$, so the dollar limit of $\$17{,}695$ applies.
> > - Each amount is a PA and reduces the employee's RRSP room for 2027.

## Main rules

- **Profits.** Contributions are made by reference to profits. The plan can use a formula, or a percentage of pay that is paid out of profits.
- **Vesting.** Amounts belong to the member no later than after 24 months in the plan.
- **Forfeitures.** What a departing member loses goes back to the employer or to other members by the end of the following year.
- **Who can't join.** People related to the employer, and shareholders with 10% or more of any class of shares, together with their relatives.
- **Investments.** The trust can't hold the employer's debt. It can hold the employer's shares if they qualify.
- **Payment.** The vested amount is payable by the end of the year in which the member turns 71, or within 90 days of leaving or of the member's death if that is sooner. It can be paid as cash, in instalments over up to 10 years or as an annuity, or moved to an [[Registered Retirement Savings Plan|RRSP]].

The member can be allowed to withdraw while still employed. The money isn't locked in.

> [!example]- Which plan suits this employer's match? {Example}
> A cyclical manufacturer with 400 employees and high turnover in the first year wants to match employee savings, skip the match in loss years, and have no pension law to follow.
>
> > [!answer]-
> > - A DPSP fits. Contributions depend on profits, unvested money comes back from those who leave within two years, and pension standards law doesn't apply.
> > - Employees can't contribute to it, so their own savings go into a [[Group RRSP|group RRSP]].
> > - A [[Defined Contribution Plan|defined contribution]] pension plan would require contributions even in a loss year.

## Compared with an employees profit-sharing plan

An [[Employee Profit-Sharing Plan|employees profit-sharing plan]] also shares profits, but it defers no tax. Its allocations are taxed each year, and it creates no PA.

> [!trap] Setting one up for an owner
> A DPSP can't cover the owner or the owner's family. An [[Individual Pension Plan|individual pension plan]] or an RRSP is the usual choice for them.
