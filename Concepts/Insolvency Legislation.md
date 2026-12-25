---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2ret-b
  content_hash: sha256:6d9972d152ed8c320adeff4fe969a8ba8d8b58e984aa052bc446af3dde172069
  sources:
    - "Justice Canada, Bankruptcy and Insolvency Act, sections 81.3 and 81.5, sha256:4dabd032b1bfda6cd942834ce46732d7a7cbb74845d9058377bb93c2cb58dcc8 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/B-3.xml"
    - "Justice Canada, Companies' Creditors Arrangement Act, sections 3, 6, 11.2 and 36(7), sha256:196572613194923275cb146ebd1f05db98bfdaf053fbb3593ce69120a98e2d10 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/C-36.xml"
    - "Parliament of Canada, Pension Protection Act, S.C. 2023, c. 6 (Bill C-228), section 7, sha256:0bf995d9474f1ea3ad98c60a47bfecbe1f9782887114b76e029f169c0b1bb118 — https://www.parl.ca/Content/Bills/441/Private/C-228/C-228_4/C-228_4.PDF"
    - "Justice Canada, Wage Earner Protection Program Act, ss. 2, 7 and 36, sha256:662dd39f61ef58d256a6e205c02627cb5c91269490e6ee728703d29eaa22786c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/W-0.8.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Insolvency Legislation.md
---

**Insolvency Legislation** is the set of laws that decides what happens when a debtor can't pay its debts: who can act against it, whether it can restructure, and in what order its creditors are paid. In Canada it is federal, so it overrides a provincial pension law where the two conflict.

Two statutes matter most to a pension plan.

| | *Companies' Creditors Arrangement Act* (CCAA) | *Bankruptcy and Insolvency Act* (BIA) |
|:--|:--|:--|
| Who uses it | Companies with more than $\$5$ million of debts | Any insolvent company or person |
| Aim | A plan that lets the business continue, or its orderly sale | A proposal to creditors, or the sale of the assets by a trustee in bankruptcy |
| Creditors' vote | A majority in number holding two thirds in value of each class | The same, for a proposal |

A court order under the CCAA stops creditors from collecting while the company works on its plan. The court can also let a new lender rank first, which is called debtor-in-possession (DIP) financing.

## How pension claims rank

Assets already in the pension fund belong to the plan and aren't shared among creditors. The question is about money the employer still owes. For years only two kinds of arrears had priority: deductions from employees' pay that were not remitted, and unpaid normal cost or defined contributions. The plan's deficit was an ordinary unsecured claim.

The *Pension Protection Act* (2023) added these amounts to the priority:

- [[Funding Rule#Special payments|special payments]] that are due and unpaid
- whatever is needed to eliminate the plan's unfunded liability or solvency deficiency.

They now rank ahead of most secured lenders. A few claims stay in front, including certain unpaid wages. A court can't approve a CCAA plan or a sale of the assets unless these pension amounts will be paid, or another agreement has been reached for them.

For an employer that already took part in the pension plan the day before the act came into force, the new part doesn't apply until April 27, 2027.

> [!example]- How much do pensioners recover with and without the 2023 priority? {Example}
> A bankrupt employer has $\$60$ million of assets. It owes a bank $\$50$ million, secured on everything, and $\$40$ million to unsecured suppliers. Its pension plan has a deficit of $\$20$ million and no arrears. Ignore costs and wage claims.
>
> > [!answer]-
> > - **Without the priority**, the bank takes $\$50$ million. The other $\$10$ million is shared by $40 + 20 = \$60$ million of unsecured claims, so the plan gets $10 \times 20/60 = \$3.33$ million.
> > - **With it**, the plan's $\$20$ million is paid first. The bank gets the other $\$40$ million, and suppliers get nothing.
> > - The bank loses $\$10$ million that it would otherwise have recovered. Lenders to employers with large deficits can be expected to charge more or lend less.

## Wages and benefits

Employees also have a secured claim for wages of up to $\$2{,}000$ each earned in the six months before the bankruptcy. The federal Wage Earner Protection Program pays unpaid wages, vacation, termination and severance pay up to a limit, and then claims against the employer in the workers' place. Neither one covers a pension deficit. In Ontario, the [[Pension Benefits Guarantee Fund]] may pay part of it.

> [!trap] Assuming that a provincial deemed trust always comes first
> A provincial [[Trust Law#Deemed trusts|deemed trust]] can be outranked by a charge that a federal court order creates. That happened to the members in [[Pension Case Law#Indalex|*Indalex*]].
