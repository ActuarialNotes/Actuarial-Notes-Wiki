---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:562933a007070bf529ac49b98e4bb8e7ae1c4d4ff081b93acebe0086bf34e61d
  sources:
    - "SOA, FAP Module Objectives (2020), p.28, Section 6 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11)"
    - "ASB, ASOP No. 56, Modeling, s.3.6.1(a), 3.6.2 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195-1.pdf (sha256 fba1fcec717852b4ce7611104841f39659e94cbe46f4dfb7d621b2cbf8e41f33)"
    - "ASB, ASOP No. 23, Data Quality, s.2.5, 3.3, 3.8 — https://www.actuarialstandardsboard.org/asops/data-quality/ (sha256 69618a59d8106dbbd907101fa0713b359f67733f629311684b0380d2c4893c36)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Data Reconciliation.md
---

**Data Reconciliation** is a comparison of two versions of the same quantity, in which every material difference is either explained or corrected. In designing an actuarial solution it is done at two points: the data going into a [[Actuarial Model|model]] are reconciled to their source, and the model's results are reconciled to earlier results and to the experience that later emerges.

The part of the difference that still needs work is

> $$\text{Unexplained} = (\text{Model figure} - \text{Reference figure}) - \sum_k \text{Known item}_k$$

- $\text{Reference figure}$ is the same quantity from the source, such as an administration system or the previous valuation.
- Each $\text{Known item}_k$ is a difference with an identified cause, such as new business, a cut-off date or an exclusion.

> [!example]- Does this valuation file reconcile to last year's policy count? {Example}
> Last year's file held 12,400 policies. During the year the insurer issued 1,150, 980 lapsed and 210 ended by death or maturity. This year's file holds 12,285.
>
> > [!answer]-
> > - The change in the count is $12{,}285 - 12{,}400 = -115$.
> > - The known movements are $1{,}150 - 980 - 210 = -40$.
> > - The unexplained difference is $-115 - (-40) = -75$ policies.
> > - The actuary looks for a cause, such as a product or branch missing from the extract, before using the file.

Totals taken from financial records are compared the same way, after both are put on the same basis and period. [[Data Validation#Reconciliation to financial totals|The reconciliation of premium and losses to the books]] works through that case.

## Reconciling model results

Results are reconciled in a sequence of steps when a model is rerun. The change from the last run is split by cause, such as updated data, changed assumptions and corrected formulas, by altering one item at a time. Whatever is left is a warning that something else changed.

After the solution is in place, its projected results are compared with the results that emerge. A gap may come from chance, from an assumption that was wrong or from a model that doesn't suit the problem, and [[Monitoring Results|monitoring]] works out which.

> [!example]- A liability rises from $\$50.0$ million to $\$54.5$ million between two runs. Is the change explained? {Example}
> Rerunning the model one change at a time gives $+\$1.8$ million for a year of new data, $+\$2.4$ million for a lower discount rate and $-\$0.3$ million for a corrected expense formula.
>
> > [!answer]-
> > - The total change is $54.5 - 50.0 = \$4.5$ million.
> > - The known items add to $1.8 + 2.4 - 0.3 = \$3.9$ million.
> > - The unexplained part is $4.5 - 3.9 = \$0.6$ million, or 1.2% of the opening liability.
> > - The actuary finds its cause, or judges it immaterial and documents it, before the result is used.

## Reconciliation and validation

Reconciliation asks whether two figures agree once their differences are explained. [[Model Validation|Validation]] asks whether the model's output reasonably represents what it is meant to model. A model can reconcile perfectly to last year's run and still be wrong in the same way, so both are needed.

In the United States, the actuarial standard on [[Data Quality|data quality]] asks the actuary to review data for reasonableness and consistency and to consider comparing them with the data of the prior analysis. It doesn't require an audit. The modelling standard lists reconciling inputs to their source as part of testing, with material differences addressed and documented.

> [!trap] Accepting a small net difference
> Two large errors in opposite directions can nearly cancel in a total. Reconciling by product, period or type of movement shows them, and one grand total doesn't.
