---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:c2fa76d98f5de9d388e3ae9e3fe5eb0ded62727d1780fd7d58ec6f223fa87979
  sources:
    - "Ontario, Ontario Drug Benefit Act, R.S.O. 1990, c. O.10, sha256:079edb1a9fbbc793d6ce5921a7ed0adfb76cef5c46cbd94716ddb09b1d77ba64 — https://www.ontario.ca/laws/docs/90o10_e.doc"
    - "Ontario, Get coverage for prescription drugs — https://www.ontario.ca/page/get-coverage-prescription-drugs"
    - "Ontario, Get help with high prescription drug costs — https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
    - "British Columbia, Fair PharmaCare — https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/pharmacare-for-bc-residents/who-we-cover/fair-pharmacare-plan"
    - "Manitoba, Pharmacare — https://www.gov.mb.ca/health/pharmacare/index.html"
    - "Justice Canada, Canada Health Act, R.S.C. 1985, c. C-6, s. 2, sha256:aefbbb400c524d6452537268f6f030203e19fac5cbd3958c871d5cb45cbc7954 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/C-6.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Provincial Drug Plan.md
---

A **Provincial Drug Plan** is a program under which a province or territory pays for prescription drugs taken outside hospital by residents who qualify. The *Canada Health Act* requires provinces to cover drugs given in hospital, and leaves cover outside it to each province, so eligibility and cost sharing differ across the country.

Three designs are common:

| Design | Who is covered | Example |
| :--- | :--- | :--- |
| Categorical | People in listed groups, such as those over 65 or on social assistance | Ontario Drug Benefit |
| Income-based | Every resident, after a deductible that rises with income | British Columbia's Fair PharmaCare, Manitoba Pharmacare |
| Mandatory insurance | Every resident, through a private group plan or the public plan | [[Québec Public Prescription Drug Insurance Plan]] |

> [!example]- An employee aged 45 earns $\$60{,}000$ and has no group plan. In which design does the province help with a $\$3{,}000$ yearly drug cost? {Example}
> - Under a categorical plan the employee is in none of the groups and gets nothing, unless there is a second program for high costs.
> - Under an income-based plan the employee pays up to the deductible, and the plan shares the rest.
> - In Québec the employee must be in the public plan, which pays most of the cost after a small monthly deductible.

## Cost sharing in an income-based plan

A family with deductible $D$ pays all of its first $D$ of eligible costs. The plan then pays a share, and the family pays a coinsurance rate $c$ until its total reaches a yearly maximum $M$. For eligible costs $X$ above $D$, the family pays

> $$\min\big(D + c\,(X - D),\ M\big)$$

In Fair PharmaCare, $c$ is 30% for most families and the province pays everything after $M$. Both $D$ and $M$ come from the family's net income of two years before.

> [!example]- What does this family pay? {Example}
> A British Columbia family has a deductible of $\$1{,}000$ and a family maximum of $\$1{,}300$. Its eligible drug costs are $\$5{,}000$ for the year.
>
> > [!answer]-
> > - Without the maximum, the family would pay $1{,}000 + 0.30(4{,}000) = \$2{,}200$.
> > - The maximum limits it to $\$1{,}300$, and PharmaCare pays $\$3{,}700$.
> > - The maximum is reached when costs are $1{,}000 + 300/0.30 = \$2{,}000$.

## Ontario's programs

- The **Ontario Drug Benefit** covers residents from the month after they turn 65, people on social assistance or in long-term care homes, and those aged 24 or younger without a private plan. In 2026 most seniors pay the first $\$100$ a year, then up to $\$6.11$ a prescription.
- The **Trillium Drug Program** is for households whose drug costs are high for their income. The deductible is about 4% of after-tax household income, and after it each prescription costs up to $\$2$.
- An **Exceptional Access Program** covers other drugs case by case, when criteria are met.

## Effect on group plans

- Employees over 65 cost a group plan less in a province whose plan pays first for seniors.
- A public plan's formulary and price rules move costs. A drug that a province stops covering can appear as a new claim in private plans.
- A group plan can require members to apply to the province's program for high costs.
- Only money the household itself pays counts toward the Trillium deductible, so a good group plan can keep a family from reaching it.

> [!example]- Does Trillium help this family? {Example}
> An Ontario household has after-tax income of $\$60{,}000$ and drug costs of $\$10{,}000$. Its group plan reimburses 80%.
>
> > [!answer]-
> > - The deductible is about $0.04 \times 60{,}000 = \$2{,}400$.
> > - The group plan pays $\$8{,}000$, so the household pays $\$2{,}000$.
> > - That is below $\$2{,}400$, so Trillium pays nothing and the group plan carries the cost.
> > - Under a plan that paid 50%, the household would face $\$5{,}000$. It would reach the deductible, and the program would then help.

> [!trap] Assuming the *Canada Health Act* guarantees drugs
> The Act's guarantee covers drugs given in hospital. A patient sent home with the same drug may have to pay for it.
