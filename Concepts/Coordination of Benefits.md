---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:af0f3e524cdef94688d0b0c4f4a76022d005195906cd70ca33cef6a7bb76b7ab
  sources:
    - "CLHIA Guideline G4, Coordination of Benefits: Group Health and Dental (2016), sections 3-6 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G4.pdf (sha256 965f5c51321ea5a79b1be2baab85f9844f1e5e68a74399f85145c28fb1ae6491)"
    - "Understanding the Coordination of Benefits (CLHIA), scenarios 4, 6, 11 — https://www.clhia.ca/cob (sha256 643f63133689211804bbb63eb95e24918e1ddf169c80e902c4e9bb3eb1f740c1)"
    - "NAIC Coordination of Benefits Model Regulation, MO-120 (October 2013), sections 3, 6, 7 — https://content.naic.org/sites/default/files/model-law-120.pdf (sha256 6d78fdb47d3a1dc27d97371547c43e82b1c6af7f20c570decf8943c208cc1d21)"
    - "Minnesota Rules 2742.0400, subparts 4C and 5 — https://www.revisor.mn.gov/rules/2742.0400/ (sha256 1100422573fb023dcc164668e3421e00227a64c6e8dbca57d23232aada1b8004)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Coordination of Benefits.md
---

A **Coordination of Benefits** (COB) rule is a provision that decides the order in which two or more health or dental plans pay the same claim, and limits their combined payment to the eligible expense. The plan that pays first is the primary plan, or first payer.

The first payer pays as though no other plan existed. In Canada, under Guideline G4 of the Canadian Life and Health Insurance Association (CLHIA), the second group plan pays

> $$B_2 = \min\big(N_2,\ E - B_1\big)$$

- $N_2$ is what the second plan would have paid as the first payer.
- $E$ is the eligible expense, before deductibles, coinsurance and maximums.
- $B_1$ is the amount the first plan pays.

> [!example]- What does each of these two plans pay? {Example}
> A dental service has an eligible expense of $\$250$. The first payer covers it at 60% and the second at 80%. Neither plan has a deductible.
>
> > [!answer]-
> > - The first plan pays $B_1 = 0.60(250) = \$150$.
> > - Alone, the second plan would have paid $N_2 = 0.80(250) = \$200$.
> > - It pays the smaller of $\$200$ and $250 - 150 = \$100$, so $B_2 = \$100$.
> > - The family is fully reimbursed. If the second plan covered only 30%, it would pay $\$75$ and the family $\$25$.

## Order of payment in Canada

G4 applies to insured and self-insured group plans. When both plans have a COB provision, the order is:

| Claim for | First payer | Next payer |
| :--- | :--- | :--- |
| The employee | The employee's own plan | The plan covering the employee as a dependent |
| A person with two jobs | The full-time job's plan | The part-time job's plan, then any retiree plan |
| A child | The plan of the parent whose birthday comes earlier in the year | The other parent's plan |
| A child in one parent's sole custody | That parent's plan | That parent's spouse's plan, then the other parent's |

Only the month and day of the birthday count, so a father born on 2 March 1987 comes before a mother born on 14 September 1984. A plan with no COB provision pays before one that has it. If the rules can't settle the order, the plans share the expense in proportion to what each would have paid as first payer.

## Government plans and travel claims

A [[Provincial Health Plan|provincial health plan]] normally pays before a private group plan. The group plan may then use **integration**: it subtracts the government payment from the expense first and applies its deductible and coinsurance to what is left. Medical expenses outside the province or country fall under a separate CLHIA guideline, G17.

## United States

The National Association of Insurance Commissioners publishes a model regulation for the states, and its 2013 text has the same structure. The plan covering a person as an employee pays before one covering the person as a dependent, and the birthday rule applies to the children of parents who live together. If the parents share a birthday, the plan that has covered its parent longest pays first, whereas G4 goes by the alphabetical order of the parents' first names. For a person with [[Medicare]] and other coverage, federal rules can change the order.

State rules can differ from the model. Minnesota, for example, lets a secondary plan use **maintenance of benefits**, which subtracts the first plan's payment from its own normal benefit:

> $$B_2 = \max(N_2 - B_1,\ 0)$$

In the first example the second plan would then pay $200 - 150 = \$50$, and the family would pay $\$50$. The plan must tell its members in advance that the two payments can total less than 100%.

> [!trap] Assuming the total always equals the bill
> The limit is 100% of the eligible expense, which can be less than the provider charged. The second payer also never pays more than it would have paid alone.
