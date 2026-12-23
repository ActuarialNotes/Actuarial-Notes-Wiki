---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f4548e53c92475be66b5b567a7f9d99909a552d82ba0a4fa71c4ebf5af728c4d
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Longevity Swap.md
---

A **Longevity Swap** is a contract that transfers [[Longevity Risk|longevity risk]], the risk that pensioners or annuitants live longer than expected. A pension plan or insurer makes fixed payments based on expected mortality. In return, the counterparty makes payments based on the mortality that occurs. The two payments are netted, so each period the plan receives

> $$\text{Net receipt} = \text{Actual benefits} - \text{Fixed payment}$$

- The fixed payment is the benefits expected when the contract was signed, plus a fee.

A negative amount is paid by the plan.

> [!example]- What does the plan receive or pay in each year of this swap? {Example}
> A plan's swap has fixed payments of expected benefits plus $2\%$. Amounts are in millions.
>
> | Year | Expected benefits | Actual benefits |
> | ---: | ---: | ---: |
> | 1 | 50.0 | 50.5 |
> | 2 | 48.0 | 49.6 |
> | 3 | 46.0 | 48.9 |
>
> > [!answer]-
> > - The fixed payments are $51.00$, $48.96$ and $46.92$.
> > - In year 1 the plan pays $51.00 - 50.5 = 0.50$.
> > - In year 2 it receives $49.6 - 48.96 = 0.64$.
> > - In year 3 it receives $48.9 - 46.92 = 1.98$.
> > - After paying its pensioners, the plan's cost each year is the fixed payment, however long they live.

## What the plan keeps

The plan keeps its assets, so it keeps their investment risk. It also remains responsible for paying its pensioners, and it depends on the counterparty to pay what it owes. That credit risk can be reduced with collateral.

A swap can be compared with the two other common forms of [[Pension Risk Transfer|pension risk transfer]]:

| | Longevity swap | Buy-in | Buy-out |
| --- | --- | --- | --- |
| Payment by the plan | Over time | A premium at the start | A premium at the start |
| Longevity risk | Transferred | Transferred | Transferred |
| Investment risk | Kept | Transferred | Transferred |
| Who owes the pensioners | The plan | The plan | The insurer |

> [!example]- Which form suits each plan sponsor? {Example}
> - Sponsor A is satisfied with its investment strategy and wants protection only against longer lives. A longevity swap isolates that risk and needs no large payment at the start.
> - Sponsor B wants the pension obligation off its balance sheet. Only a buy-out transfers the obligation itself.

## Indemnity and index swaps

An **indemnity swap** pays on the plan's own pensioners. An **index swap** pays on the mortality of a reference population, such as a country. An index swap is easier to trade and discloses less about the plan's members. It leaves the plan with **basis risk**, the risk that its pensioners' mortality differs from the index.

> [!example]- How well does an index swap protect this plan? {Example}
> Life expectancy at 65 rises by $0.5$ years in the reference population and by $1.2$ years among the plan's pensioners.
>
> - The swap pays for the improvement in the reference population.
> - The plan's benefits rise by more than the swap's payments.
> - The plan bears the cost of the other $0.7$ years, which is its basis risk.
