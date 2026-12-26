---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:4a81bb9e9ecd205da73fe720e972abcc0c551fc52e682b7159fcce1b56980787
  sources:
    - "Justice Canada, Income Tax Act, 146(1), (5), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Canada Revenue Agency, Guide T4130, Employers' Guide: Taxable Benefits and Allowances, registered retirement savings plans, sha256:883a537b5bef3aee5d7e52d4c2fd6fef21a6a519e0b004f340ae9a32a35e5faa — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4130/employers-guide-taxable-benefits-allowances.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Group RRSP.md
---

A **Group RRSP** is a set of individual [[Registered Retirement Savings Plan|registered retirement savings plans]] that an employer arranges for its employees with one provider. Members usually pay by payroll deduction, and the employer often adds a matching amount.

Each account is the member's own RRSP, so the tax rules apply to the member and not to the plan. An employer contribution counts as pay:

> $$\text{Taxable pay} = \text{salary} + \text{employer contribution} - \text{RRSP deduction}$$

> [!example]- What does a 4% match cost each side? {Example}
> A member earns $\$75{,}000$. The member and the employer each put 4% into the group RRSP. The member has enough RRSP room.
>
> > [!answer]-
> > - The employer pays $\$3{,}000$, which is added to the member's income. Taxable pay before the deduction is $\$78{,}000$.
> > - The member deducts $\$6{,}000$, so $\$72{,}000$ is taxed.
> > - The contributions use $\$6{,}000$ of the member's room.
> > - If the money can be withdrawn while employed, the match is pensionable and insurable. The employer then also pays its share of Canada Pension Plan contributions and Employment Insurance premiums on it, up to the yearly maximums.

The payroll deduction gives tax relief at once. The employer can leave out withholding tax on contributions it reasonably believes the member can deduct.

## Compared with other employer plans

| | Group RRSP | [[Deferred Profit-Sharing Plan\|DPSP]] | [[Defined Contribution Plan\|Defined contribution pension plan]] |
| :--- | :--- | :--- | :--- |
| Who contributes | Member, and employer through pay | Employer only | Employer, and members if required |
| Payroll taxes on employer money | Yes, usually | No | No |
| [[Vesting]] of employer money | At once | Up to 24 months | Set by pension law |
| Locked in | No | No | Yes |
| Room used | The member's own, this year | Through the [[Pension Adjustment\|PA]], next year | Through the PA, next year |
| Pension standards law | Doesn't apply | Doesn't apply | Applies |

Many employers join the two: members pay into the group RRSP and the match goes into a DPSP. The match is then free of payroll taxes and can be forfeited by those who leave early.

> [!example]- Can this member take the full match? {Example}
> A member earned $\$75{,}000$ last year and again this year. She has no unused room and wants to put 10% in the group RRSP. The employer adds 5%, either in the group RRSP or in a DPSP.
>
> > [!answer]-
> > - Room is $0.18(75{,}000) = \$13{,}500$ a year with no PA.
> > - With everything in the group RRSP the total is $\$11{,}250$, which fits.
> > - With the match in a DPSP, the PA of $\$3{,}750$ cuts next year's room to $\$9{,}750$. Her $\$7{,}500$ still fits.

## Drawbacks

Money can be taken out at any time, so savings may be gone before retirement. An employer can discourage this by suspending the match after a withdrawal. A member who changes jobs keeps the account, but may have to move it to an individual plan with higher fees.

> [!trap] Counting the match as outside the member's room
> The employer's money goes into the member's own RRSP. Member and employer contributions together must fit within the member's deduction limit.
