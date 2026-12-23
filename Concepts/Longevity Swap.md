---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c33ef90eaad12b6818ebd45ccda488491bc5d511805d4015e9c2ed4dc0730d2d
  sources:
    - "Joint Forum (BIS), Longevity Risk Transfer Markets, December 2013, executive summary, p. 1; sections 2.2 and 2.3, pp. 6-7; section 3.3, p. 12; section 4.2, pp. 15-16, sha256:51aaae298139ab3441389c416d631dba49d44fc3ab794b52949615a41430d87d — https://www.bis.org/publications/longevity-risk-transfer-markets-market-structure-growth-drivers-and-impediments-and-potential-risks.pdf"
    - "Blake, Cairns, Dowd and Kessler, Still Living with Mortality, Pensions Institute PI-1804, section 5.3.3, p. 14, and Table 6, p. 25 (index and customized hedges), sha256:bea5e085bff5ab3c18babd785acd5254e16191ddfee76469e3a71fc0b348c849 — https://openaccess.city.ac.uk/id/eprint/23979/1/www.pensions-institute.org_wp-content_uploads_2019_workingpapers_wp1804.pdf"
    - "Baxter (Hymans Robertson), Longevity Indices: Is the time ripe?, Mortality and Longevity Seminar 2018, slide 6 (index swaps need no tracking of members), sha256:1052f8143d809a176ff385bfdeb384b1f15e29430fe80521b829d5237a5ebe06 — https://www.actuaries.org.uk/system/files/field/document/180619%20Longevity%20indices%20-%20is%20the%20time%20right%20%28final%2C%20pdf%20version%29.pdf"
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

An **indemnity swap** pays on the plan's own pensioners. An **index swap** pays on the mortality of a reference population, such as a country. An index swap can be easier to trade, because it is based on published data. It leaves the plan with **basis risk**, the risk that its pensioners' mortality differs from the index.

> [!example]- How well does an index swap protect this plan? {Example}
> After the swap is signed, life expectancy at 65 rises above what was expected by $0.5$ years in the reference population and by $1.2$ years among the plan's pensioners.
>
> - The swap pays for the improvement in the reference population.
> - The plan's benefits rise by more than the swap's payments.
> - The plan bears the cost of the other $0.7$ years, which is its basis risk.
