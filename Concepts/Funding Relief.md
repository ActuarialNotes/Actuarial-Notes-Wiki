---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:cdcabd40bf1fc4d55a980c58f13e51ce451e96c36cf6ad95fc261e174172be3d
  sources:
    - "Solvency Funding Relief Regulations, SOR/2006-275, Parts 1 to 3, sha256:a11f17db18788a5053c3da49e520f726f8511a79d0653a1037e6f3779eaaefab — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-2006-275.xml"
    - "Ontario, R.R.O. 1990, Regulation 909, relief options and the 2020 deferral, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Funding Relief.md
---

**Funding Relief** is a temporary easing of the contributions that pension law would otherwise require from an employer. Governments have offered it when low interest rates or falling markets raised [[Solvency Valuation|solvency]] deficiencies across many plans at the same time.

Relief changes when the money is paid. The deficiency itself stays, and members bear the added risk that the employer fails before paying it off. For that reason it usually comes with conditions.

| Form of relief | How it works | Canadian example |
|:--|:--|:--|
| Longer payment period | Spread a solvency deficiency over more years | Federal regulations of 2006 and 2009: up to 10 years instead of 5 |
| Consolidation | Combine old payment schedules into one new schedule | Ontario's options for solvency deficiencies, in reports from 2008 on |
| Deferral | Put off contributions for a set time and repay them with interest | Ontario's 2020 option to defer contributions from October 2020 to March 2021 |
| [[Letter of Credit\|Letters of credit]] | Give security in place of cash | The federal 10-year option with letters of credit |

> [!example]- How much cash does a ten-year schedule free up, and what does it leave behind? {Example}
> A plan has a solvency deficiency of $\$30$ million. Payments are made at the end of each year at 4%. Compare five years with ten.
>
> > [!answer]-
> > - Over five years the payment is $30/a_{\overline{5}|4\%} = \$6.74$ million a year.
> > - Over ten years it is $30/a_{\overline{10}|4\%} = \$3.70$ million a year, which frees $\$3.04$ million a year.
> > - After five years the first schedule has paid everything. The second still owes $\$16.47$ million, more than half of the deficiency.
> > - If the employer fails then, the members are short by about that amount.

## Conditions

The federal regulations of 2006 (SOR/2006-275) show the usual protections. An employer could use the ten-year period in one of two ways:

- **With members' consent.** Members and other beneficiaries got a statement of the plan's position. The option was open only if less than one third of the members, and less than one third of the other beneficiaries, objected.
- **With letters of credit.** The employer covered the difference between the five-year and the ten-year schedules.

Other common conditions are a limit on benefit improvements, a ban on [[Contribution Holiday|contribution holidays]] and extra reports to the [[Pension Regulator|regulator]].

## Relief and permanent reform

Repeated rounds of relief led some provinces to change the permanent rules. Ontario now requires payments only for the gap up to 85% of solvency liabilities, with a stronger going-concern margin. Québec replaced solvency funding with a [[Stabilization Provision|stabilization provision]]. These are new funding rules, so they don't expire the way relief does.

> [!trap] Reading a lower contribution as a better funded plan
> A plan that takes relief pays less this year and has the same deficiency at the valuation date. Its funded ratio improves more slowly than it would have without relief.
