---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret-b
  content_hash: sha256:4e3c389cabad19458b35152c8aedf4306f921b94376a5a713354b9e4a0badac8
  sources:
    - "CIA, Standards of Practice (revised April 1, 2026), 4220.01, 4230.01 and 4500, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Capitalized Value.md
---

A **Capitalized Value** is the present value of a member's pension benefits, calculated to divide family property when a marriage or common-law relationship ends. In Canada its method and assumptions are set by section 4500 of the CIA's Standards of Practice, unless provincial law prescribes another basis.

It is

> $$CV = \sum_{t} b_t\; v^{\,t}\; {}_tp_x$$

- $b_t$ is the pension expected at time $t$, including indexing.
- $v$ is the discount factor at the prescribed rates.
- ${}_tp_x$ is the probability that the member survives to time $t$.

> [!example]- How does the retirement age change this capitalized value? {Example}
> A member aged 50 has earned $\$24{,}000$ a year payable for life from 65, or unreduced from 60 if employment continues. An annuity-due of 1 a year is worth 20.0 at 60 and 17.0 at 65. The discount factors with survival from age 50 are 0.60 to age 60 and 0.46 to age 65.
>
> > [!answer]-
> > - From 60, the value is $24{,}000 \times 20.0 \times 0.60 = \$288{,}000$.
> > - From 65, it is $24{,}000 \times 17.0 \times 0.46 = \$187{,}680$.
> > - The report shows both, since the court may decide which age applies. The gap is the value of the early retirement subsidy.

## Capitalized value and commuted value

A [[Commuted Value|commuted value]] is what a plan pays to a member who leaves. The two can differ for the same person on the same day.

| | Commuted value (section 3500) | Capitalized value (section 4500) |
|:--|:--|:--|
| Purpose | A payment from the plan | A value for dividing property |
| Rights included | Generally only those that are unconditional | Vested and contingent rights, such as early retirement, bridging and ad hoc indexing |
| Salary increases after the date | None | May be none, general increases only, or all |
| Retirement age | A rule based on the plan's early retirement terms | A range of ages, or the age fixed by the court or the parties |
| Health | Not considered | Impaired health can be recognized if medically determinable |
| Plans covered | Registered pension plans | Also unregistered and unfunded plans |
| Number of answers | One | Often several |
| Income tax | Before tax | Before tax, or both before and after |

The member is valued as if single. A survivor pension already vested in the spouse is valued separately (paragraph 4520.02).

## What the report has to say

- If the plan is so weak that benefits may not be paid in full, the actuary says so. The values assume that the plan meets its obligations (paragraph 4520.05).
- Where the law is unclear, the actuary asks the lawyer. Failing that, the report shows the effect of each reading (paragraph 4520.14).
- The actuary is independent, even when one spouse pays the bill, and can't be paid a fee that depends on the result (paragraphs 4220.01 and 4230.01).

Many provinces now have their own rule for registered plans. Ontario's Family Law Act sets the value at [[Marriage Breakdown|marriage breakdown]], and the plan's administrator calculates it. Section 4500 then matters most for unregistered pensions and for plans outside those rules.

> [!trap] Using the plan's termination statement in a property settlement
> The commuted value on a termination statement leaves out rights that depend on future employment. For a long-service member with a generous early retirement benefit, it can be far below the capitalized value.
