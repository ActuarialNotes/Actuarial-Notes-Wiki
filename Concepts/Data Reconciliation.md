---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ef026f008a40b04e814ee5c7967088e56253ffe3236372c87e9ca5c4cfe2f1fd
  sources:
    - "SOA, FAP Module Objectives (2020), p.28, Section 6 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11)"
    - "ASB, ASOP No. 56, Modeling, s.3.6.1(a), 3.6.2 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195-1.pdf (sha256 fba1fcec717852b4ce7611104841f39659e94cbe46f4dfb7d621b2cbf8e41f33)"
    - "ASB, ASOP No. 23, Data Quality, s.2.5, 3.3, 3.8 — https://www.actuarialstandardsboard.org/asops/data-quality/ (sha256 69618a59d8106dbbd907101fa0713b359f67733f629311684b0380d2c4893c36)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Data Reconciliation.md
---

**Data Reconciliation** is a comparison of two versions of the same quantity, in which every material difference is addressed and documented. In designing an actuarial solution it is done at two points: the data going into a [[Actuarial Model|model]] are reconciled to their source, and the model's results are reconciled to earlier results and to the experience that later emerges.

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

[[Data Validation#Reconciliation to financial totals|Data validation]] works through a comparison of premium and losses with the financial records.

## Reconciling model results

When a model is rerun, its output can be reconciled to the prior run, given the changes in data, assumptions, formulas or other aspects of the model. Whatever those changes don't account for is unexplained.

After the solution is in place, its projected results are compared with the results that emerge. This helps verify that the model was appropriate for the problem, and it is part of [[Monitoring Results|monitoring the results]].

> [!example]- A liability rises from $\$50.0$ million to $\$54.5$ million between two runs. Is the change explained? {Example}
> Suppose the model is rerun one change at a time, giving $+\$1.8$ million for a year of new data, $+\$2.4$ million for a lower discount rate and $-\$0.3$ million for a corrected expense formula.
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
> Errors can offset. A count that is 500 too high for one product and 490 too low for another is off by only 10 in total, and only a comparison by product shows both errors.
