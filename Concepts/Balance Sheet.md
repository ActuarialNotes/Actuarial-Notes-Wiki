---
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:c5145bcdc577ad61e301e82b8e47c4aa3387436a6a1751651b3eb4c8b3d0666f
  sources:
    - "IAS 1, paragraphs 60 to 76, and IAS 19, paragraph 133, as adopted in Commission Regulation (EU) 2023/1803, sha256:006897affd8f6f6892c479e57cd1185433b7619484514e2e7223ea4c77bd445c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Balance Sheet.md
---
A **Balance Sheet** reports what an insurer owns and owes at a point in time. In the statutory [[NAIC Annual Statement]] it occupies two pages, Assets (page 2) and Liabilities, Surplus and Other Funds (page 3), and counts only **admitted** assets.

The residual, *surplus as regards policyholders*, measures what is actually available to pay claims. It is

> $$\text{Surplus} = \text{Admitted assets} - \text{Liabilities}$$

and the admitted assets are

> $$\text{Admitted assets} = \text{Total assets} - \text{Nonadmitted assets}$$

- $\text{Nonadmitted assets}$ are assets a regulator could not count on to pay claims, which statutory accounting leaves off the balance sheet.

Premiums more than 90 days past due, furniture and equipment, and deferred tax that fails the admissibility test are **nonadmitted**. A nonadmitted asset is not lost, since a receivable may still be collected, but it is charged against surplus.

> [!example]- What is this insurer's statutory surplus? {Example}
> Year-end balances, in \$ millions:
>
> | Item | Amount |
> | :--- | ---: |
> | Bonds | 800 |
> | Common stocks | 150 |
> | Cash and short-term | 50 |
> | Premiums receivable (15 more than 90 days past due) | 120 |
> | Reinsurance recoverable on paid losses | 20 |
> | Furniture and equipment | 10 |
> | Net deferred tax asset (12 admissible) | 30 |
> | Net loss reserves | 500 |
> | Net LAE reserves | 90 |
> | Net unearned premium | 260 |
> | Other liabilities | 40 |
> | Provision for reinsurance | 5 |
>
> > [!answer]-
> > - Total assets are $800 + 150 + 50 + 120 + 20 + 10 + 30 = 1{,}180$.
> > - Nonadmitted assets are $15 + 10 + (30 - 12) = 43$.
> > - Admitted assets are $1{,}180 - 43 = 1{,}137$.
> > - Liabilities are $500 + 90 + 260 + 40 + 5 = 895$.
> > - Surplus is $1{,}137 - 895 = \$242$M.

## Assets

Assets are dominated by invested assets: bonds (investment grade at amortised cost), common stocks (at fair value), and cash and short-term investments. Then come premiums receivable, reinsurance recoverable on **paid** losses, investment income due and accrued, and the admitted part of the net deferred tax asset.

## Liabilities

Liabilities are dominated by the loss and LAE reserves ([[Unpaid Claims]]) and the [[Unearned Premium|unearned premium reserve]], both reported **net of reinsurance**. Then come commissions, expenses and taxes payable, ceded premiums payable, funds held under reinsurance treaties, and the **provision for reinsurance**, the [[Schedule F]] charge for recoverables that are unsecured or overdue.

## Surplus

Surplus comprises capital stock, gross paid-in and contributed surplus, surplus notes, special surplus funds (such as the restricted gain on retroactive reinsurance) and unassigned funds, less treasury stock. Its movement over the year is the [[Capital and Surplus]] account.

## Statutory, GAAP and IFRS 17 balance sheets

[[GAAP]] restores nonadmitted assets, adds a DAC asset, carries available-for-sale bonds at fair value and **grosses up** reinsurance. [[IFRS]] 17 also grosses up, discounts claim liabilities and folds acquisition costs into the liability for remaining coverage. The statutory balance sheet is the smallest and most conservative of the three.

> [!example]- How does each regime present this reinsurance program? {Example}
> Gross unpaid losses are $\$1{,}000$M, of which $\$300$M is ceded to an authorised reinsurer. Gross unearned premium is $\$500$M, of which $\$100$M is ceded.
>
> > [!answer]-
> > - **SAP:** loss reserves $\$700$M and unearned premium $\$400$M, both net. The ceded amounts appear on no line of the balance sheet and are visible only in [[Schedule F]].
> > - **GAAP:** liabilities $\$1{,}000$M and $\$500$M gross. Assets are $\$300$M reinsurance recoverable (less a credit-loss allowance) and $\$100$M prepaid reinsurance premium.
> > - **IFRS 17:** gross insurance contract liabilities, discounted and with a risk adjustment, and a separately measured reinsurance contract asset reduced for non-performance risk.
> > - Net of reinsurance, SAP and GAAP agree, but only the grossed-up presentations show the $\$400$M of counterparty exposure on the face of the statement.

## An ordinary company's balance sheet

A company that makes or sells things, such as a pension [[Plan Sponsor|plan sponsor]], has no admitted assets. Its balance sheet, which IFRS calls the **statement of financial position**, shows

> $$\text{Equity} = \text{Assets} - \text{Liabilities}$$

- $\text{Equity}$ is the owners' share: the money they put in and the profit kept in the company.

Assets and liabilities are split by time. An item is **current** if the company expects to use, collect or settle it within twelve months or its normal operating cycle. Cash, inventory, customers' unpaid bills and amounts owed to suppliers are current. Property, equipment and long-term debt are not.

A [[Defined Benefit Plan|defined benefit plan]] adds one line, the net defined benefit liability or asset, which is the [[Defined Benefit Obligation|obligation]] less the plan's assets. The two gross amounts are in the [[Notes to Financial Statements#An ordinary company's notes|notes]]. The [[Income Statement#Statements of a simple company|income statement]] page shows how the balance sheet links to profit and cash.

> [!example]- How does the pension deficit change this company's equity and current ratio? {Example}
> Amounts are in $\$$ millions. The pension obligation is $800$ and the plan's assets are $640$.
>
> | Assets | | Liabilities | |
> | :--- | ---: | :--- | ---: |
> | Cash | 120 | Suppliers | 130 |
> | Customers' unpaid bills | 90 | Debt due within a year | 40 |
> | Inventory | 210 | Long-term debt | 300 |
> | Property and equipment | 500 | Net pension liability | ? |
>
> > [!answer]-
> > - The net pension liability is $800 - 640 = 160$.
> > - Assets are $120 + 90 + 210 + 500 = 920$, and liabilities are $130 + 40 + 300 + 160 = 630$.
> > - Equity is $920 - 630 = \$290$ million. Without the pension deficit it would be $\$450$ million, ignoring tax.
> > - The current ratio is $(120 + 90 + 210)/(130 + 40) = 2.47$. The deficit doesn't change it if the pension liability is shown as non-current.

The split between current and non-current is in [IAS 1](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803), paragraphs 60 to 76. [[IAS 19]] doesn't say whether to split the pension liability that way.

## Uses of the balance sheet

Leverage tests are built on the balance sheet: premium and reserves to surplus ([[Insurance Leverage]]), [[Risk-Based Capital]] and the [[IRIS Ratios]]. Its loss and LAE reserve line is the figure the appointed actuary's opinion covers.

> [!trap] Reading statutory leverage as gross leverage
> A reserves-to-surplus ratio computed from the statutory balance sheet is a **net** leverage measure. Gross leverage and [[Reinsurance Credit Risk|reinsurance credit risk]] must be read from Schedule F.
