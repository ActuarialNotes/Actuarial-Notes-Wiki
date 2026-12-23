---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:fdf8712287d73293d5ff3ead82d4a3e0fd23a8bbe652dd350a9bf331685a04e6
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Coordination of Benefits.md
---

**Coordination of Benefits** (COB) sets the order in which plans pay when a person is covered for the same expense by more than one [[Group Health Insurance|group health or dental plan]], and limits their combined payment to the eligible expense. In Canada the rules are in the guidelines of the Canadian Life and Health Insurance Association (CLHIA): Guideline G4 for claims at home and Guideline G17 for claims out of province or out of country.

The first payer calculates its benefit as if there were no other coverage. The benefit from the second payer is

> $$B_2 = \min\left(B_2^{*},\; E - B_1\right)$$

- $B_2^{*}$ is what the second plan would have paid as the first payer, after its own deductible, [[Coinsurance|coinsurance]] and maximums.
- $E$ is the eligible expense: the reasonable and customary amount for medical items, or the fee guide amount for dental items.
- $B_1$ is the benefit paid by the first payer.

The calculation is made separately for each item on the claim.

> [!example]- What does each plan pay on this dental claim? {Example}
> An employee has an eligible dental expense of $\$1{,}200$. Her own plan has a $\$50$ deductible and pays 80%. Her spouse's plan covers her as a dependent, has no deductible and pays 50%.
>
> > [!answer]-
> > - Her own plan pays first: $0.80 \times (1{,}200 - 50) = \$920$.
> > - As first payer the spouse's plan would have paid $0.50 \times 1{,}200 = \$600$.
> > - The expense left is $1{,}200 - 920 = \$280$.
> > - The spouse's plan pays $\min(600, 280) = \$280$, and she pays nothing.

## Order of payment

Under Guideline G4 a plan with no COB provision always pays first. Otherwise the order depends on who has the claim:

| Claim for | First payer | Next |
| :--- | :--- | :--- |
| The plan member | The plan covering them as a member | The plan covering them as a dependent |
| A person who is a member of two plans | The plan where they are an active full-time employee | Active part-time employee, then retiree |
| A person with the same status in two plans | The plan where that status has been in effect longest | The other plan |
| A child of parents who live together or share custody | The plan of the parent whose birthday falls earlier in the calendar year | The other parent's plan |
| A child in single custody | The plan of the parent with custody | That parent's spouse, then the other parent, then the other parent's spouse |
| A student with a student health plan | The student plan | The parent's plan |
| A dental accident | Health plans that cover dental accidents | Dental plans |

The birthday rule compares month and day, not the year of birth. If the birthdays match, the parents' first names decide in alphabetical order. A health care spending account pays after all group plans, unless its terms say otherwise.

> [!example]- Whose plan pays first for this child, and for the father's own claim? {Example}
> The parents live together. The mother was born on September 3, 1980 and the father on March 14, 1985. Each has a group plan that covers the family.
>
> > [!answer]-
> > - For the child, March 14 comes before September 3, so the father's plan pays first and the mother's plan pays second. The years of birth are not used.
> > - For the father's own claim, his plan pays first because it covers him as a member. The mother's plan pays second.

## Proration

When the rules above cannot set an order, the plans share the eligible expense in proportion to what each would have paid as first payer. Plan A's share is

> $$B_A = E \times \frac{B_A^{*}}{B_A^{*} + B_B^{*}}$$

- $B_A^{*}$ and $B_B^{*}$ are the amounts each plan would have paid as the first payer.

Proration applies when the two amounts together exceed $E$. If they do not, each plan pays its own amount.

> [!example]- How do two plans prorate a $\$200$ expense if one pays 90% and the other 60%? {Example}
> - As first payers the plans would pay $\$180$ and $\$120$, a total of $\$300$, which is more than the expense.
> - The first plan pays $200 \times 180/300 = \$120$.
> - The second plan pays $200 \times 120/300 = \$80$.

## Integration with government plans

A government health plan normally pays before a group plan. The group plan then uses **integration**, not coordination: it reduces the covered expense by the government payment and applies its deductible and coinsurance to what is left. The group plan's benefit is

> $$B = c\,(E - G - d)$$

- $G$ is the government plan's payment.
- $d$ is the group plan's deductible.
- $c$ is the share the group plan pays.

> [!example]- What does the group plan pay on this wheelchair under integration, and what would it pay under coordination? {Example}
> A wheelchair costs $\$8{,}000$ and the government program pays $\$5{,}600$. The group plan has no deductible and pays 80%.
>
> > [!answer]-
> > - Under integration the covered expense is $8{,}000 - 5{,}600 = \$2{,}400$.
> > - The plan pays $0.80 \times 2{,}400 = \$1{,}920$, and the member pays $\$480$.
> > - Under coordination the plan would pay $\min(0.80 \times 8{,}000,\; 2{,}400) = \$2{,}400$, and the member would pay nothing.

## Out-of-country and out-of-province claims

Guideline G17 covers travel medical expenses, where a person may have a group plan, individual travel insurance and credit card coverage.

- The insurer contacted first is the **first carrier**. It manages the case, pays up to its own liability, notifies the other carriers and recovers their shares.
- A **primary plan** pays before others. A **secondary plan** has a provision saying it is excess to all other coverage, and it pays only what the primary plans leave.
- All of a person's group plans count as one unit. Guideline G4 sets the order inside the unit.
- Where there are several primary plans, each pays an equal share, subject to its limits. The same holds for several secondary plans.
- A group retiree plan with a lifetime limit of $\$50{,}000$ or less is always secondary to coverage with no lifetime limit. If its limit is higher, only the amount remaining above $\$50{,}000$ is coordinated.

> [!example]- How is this retiree's travel claim shared? {Example}
> A retiree has a $\$30{,}000$ eligible expense abroad, net of the government plan. His group retiree plan has a lifetime limit of $\$75{,}000$, of which $\$15{,}000$ has been used. He also has an individual travel policy that is excess to all other plans.
>
> > [!answer]-
> > - The remaining lifetime limit is $75{,}000 - 15{,}000 = \$60{,}000$.
> > - Only the part above $\$50{,}000$ is coordinated, so the retiree plan pays $60{,}000 - 50{,}000 = \$10{,}000$.
> > - The individual policy is secondary and pays the remaining $\$20{,}000$.

> [!trap] Applying the second plan's coinsurance to the remainder
> The second payer does not pay 50% of the $\$280$ left over in the first example. It pays the lesser of the whole $\$280$ and the amount it would have paid as first payer. Applying coinsurance to the remainder is integration, which is used with government plans.
