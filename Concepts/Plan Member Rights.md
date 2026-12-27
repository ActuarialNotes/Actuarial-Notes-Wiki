---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8f3af293bb9039ade3794a9245da7d7787ad86edeb6129c8511fe95465500aa0
  sources:
    - "Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 25-31, 37, 39, 41, 42, 44, 48, 74, 75, 85, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08"
    - "Ontario Regulation 909 (General) under the Pension Benefits Act, ss. 19, 20, 38-45, consolidation from July 1, 2026, sha256:7a6dd4efa9d80dc62434382b2f2f5114fff72fc9d8564e9db1ea949be4ff2652 — https://www.ontario.ca/laws/regulation/900909"
    - "Pension Benefits Standards Act, 1985, ss. 14-17, 21-23, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Plan Member Rights.md
---

**Plan Member Rights** are the minimum entitlements that pension benefits standards law gives the members of a [[Registered Pension Plan|registered pension plan]], whatever the plan text says. A plan can be more generous, up to the limits of the [[Income Tax Act]].

The rules on this page come from Ontario's Pension Benefits Act (as of November 30, 2026) and its Regulation 909 (as of July 1, 2026), with the federal Pension Benefits Standards Act, 1985 (PBSA) for comparison. The law that applies to a member is that of the jurisdiction where the member works.

| Right | Ontario | PBSA |
|---|---|---|
| Joining, full-time | After 24 months of employment at most | The same |
| Joining, part-time | 24 months, with 35% of the YMPE or 700 hours in each of two consecutive years | 24 months, with 35% of the YMPE in each of two consecutive years |
| [[Vesting]] | Immediate | Immediate |
| Early retirement | Within 10 years of the normal retirement date | From 10 years before pensionable age |
| Spouse's pension after the member's death in retirement | At least 60% | At least 60% |
| Half-cost rule | Excess is paid out as a lump sum | Excess increases the pension |
| Grow-in | Yes | No |

The YMPE is the year's maximum pensionable earnings under the Canada Pension Plan.

## Leaving the plan

A member who leaves before retirement keeps the whole pension earned, as a deferred pension. An Ontario member not entitled to an immediate pension can instead move its [[Commuted Value|commuted value]] to:

- another pension plan, if that plan accepts it
- a prescribed arrangement such as a locked-in retirement account
- a life annuity, if the plan permits

The money stays locked in to provide a retirement income. Contributions are not refunded, and a pension cannot be assigned. Small benefits are among the exceptions.

**Half-cost rule.** A member's own contributions since 1987, with interest, can pay for no more than half of the commuted value of the benefits they relate to. Anything more goes back to the member. The federal rule does not apply to a plan that indexes deferred pensions by at least 75% of the rise in the Consumer Price Index less 1%.

**Transfer ratio.** If the plan's transfer ratio is below 1, only that share of the commuted value moves at once. The rest follows within five years, with interest. The plan can pay in full at once if the employer has paid in the shortfall, or if all such shortfalls since the last review date are no more than 5% of the plan's assets.

> [!example]- What does this member receive on leaving a contributory plan? {Example}
> An Ontario member leaves with a commuted value of $\$90{,}000$, all for contributory service. Her contributions with interest are $\$52{,}000$. The plan's transfer ratio is 0.92, and no exception applies.
>
> > [!answer]-
> > - Her contributions can pay for at most $0.5(90{,}000) = \$45{,}000$ of the commuted value.
> > - The excess of $52{,}000 - 45{,}000 = \$7{,}000$ is paid to her as a lump sum.
> > - The plan transfers $0.92(90{,}000) = \$82{,}800$ of the commuted value now.
> > - The other $\$7{,}200$ follows within five years, with interest.

## Grow-in

**Grow-in** gives an Ontario member early retirement benefits that he or she would have reached by staying in the plan. It applies when:

- age plus years of employment or membership total at least 55, and
- the plan is wound up, or the employer ends the employment on or after July 1, 2012.

It does not apply to a resignation or to dismissal for wilful misconduct. Jointly sponsored and [[Multi-Employer Plan|multi-employer]] plans can elect out.

The member can choose:

- an immediate pension, if already eligible
- an unreduced pension from the date it would have been reached with continued membership
- a reduced pension from the date that would have been reached

Service stops growing for the amount of the pension. It continues only for testing eligibility. A member with 10 years of employment or membership also gets the plan's [[Ancillary Benefit|bridge]].

> [!example]- Which of these members can grow in to the unreduced pension? {Example}
> An Ontario plan pays an unreduced pension at 60 with 20 years of service. Otherwise pensions start at 65, with an equivalent reduction for an earlier start. The employer ends three members' jobs without cause.
>
> | Member | Age | Service |
> |---|---|---|
> | A | 45 | 12 |
> | B | 38 | 14 |
> | C | 52 | 6 |
>
> > [!answer]-
> > - A has $45 + 12 = 57$ points. By 60 A would have 27 years of service, so A can take the pension earned to date unreduced from 60.
> > - B has $38 + 14 = 52$ points and does not qualify. B has a deferred pension from 65.
> > - C has $52 + 6 = 58$ points. C would reach 20 years of service at 66, after normal retirement age, so grow-in adds nothing.
> > - If A had resigned, A would have had only the deferred pension.

Grow-in raises [[Solvency Valuation|solvency]] and wind-up liabilities, because those valuations assume the plan ends.

## Spouses and death

- **After retirement.** A member with a spouse receives a joint and survivor pension that continues at 60% or more. Its commuted value must be at least that of the normal pension. The couple can waive it in writing.
- **Before retirement.** An Ontario spouse is entitled to the commuted value of the member's pension, as a lump sum, a transfer or a pension. Under the PBSA the survivor receives the member's pension benefit credit.
- **Marriage breakdown.** The pension earned during the relationship can be divided, under family law.

## Information

| Statement in Ontario | Due |
|---|---|
| Explanation of the plan | Within 60 days before the employee becomes eligible, or 60 days after starting work if eligible at once |
| Annual statement to members | Six months after the plan's fiscal year-end |
| Statement to former and retired members | Every two years |
| Statement on leaving | 30 days after employment ends |
| Options before retirement | At least 60 days before the retirement date |
| Explanation of an amendment | 60 days after it is registered |

The annual statement shows the pension earned, the member's contributions with interest, the retirement dates, the spouse and beneficiary on file, and the transfer ratio with an explanation of it.

Members can also inspect the plan text, amendments, filed reports and correspondence with the regulator, without charge. When an amendment would reduce future benefits or otherwise harm members, the regulator normally requires notice to them before it is registered.

## When the plan changes

An [[Plan Amendment|amendment]] cannot reduce benefits already earned, apart from exceptions such as some multi-employer and target benefit plans. Benefits for future service can be reduced.

When a business is sold or plans of the same employer merge, assets can move only with the regulator's consent. The commuted value of the members' benefits must be protected, and transferred members receive notice. The [[Plan Merger and Spin-Off|plan merger]] page covers these transfers.

If the plan is wound up with too little money, the employer must pay the deficiency on the benefits the law requires. If the employer cannot, the regulator can declare that Ontario's Pension Benefits Guarantee Fund applies. It covers up to $\$3{,}000$ a month of pension from Ontario employment for wind-ups from March 26, 2026, and $\$1{,}500$ for earlier ones since May 19, 2017.

> [!trap] Counting the member's own future service in the pension
> Grow-in changes when the pension can start and how it is reduced. The amount still uses pay and service to the termination date.
