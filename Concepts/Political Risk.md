---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret2
  content_hash: sha256:984688de92371a7eb287cb1758b6bd74322d38310102366a393207a1e9eaec1e
  sources:
    - "CIA, Financial Condition Testing educational note (Aug 2025), Appendix B, p. 56, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Political Risk.md
---

**Political Risk** is the risk that a government's decisions, or political instability or conflict, harm an insurer's business, assets or claims. The CIA's guidance on [[FCT|financial condition testing]] (FCT) lists government and political risk among the risks an actuary considers for a P&C insurer.

It reaches an insurer in three ways:

| Way | Examples from the CIA's guidance |
| --- | --- |
| **Government policy at home** | A rate freeze or rollback, a tax increase, a change to required coverage, or a line of business taken over by the government |
| **Instability in another country** | Assets seized, new business stopped, or controls on moving money out |
| **Conflict between countries** | Broken supply chains and higher inflation, which raise claim costs |

> [!example]- What does a one-year rate freeze cost this automobile insurer? {Example}
> The insurer writes $\$200$ million of annual policies evenly through the year. Its indicated rate change is $+8\%$ for policies written from January 1, and the province freezes rates for that whole year.
>
> > [!answer]-
> > - The policies written in the year needed $200(1.08) = \$216$ million, so they are $\$16$ million short.
> > - Policies written evenly through the year are on average half earned by December 31, so about $\$8$ million of the shortfall falls in the first year.
> > - The other $\$8$ million falls in the second year, even if the freeze ends on time.
> > - Costs that keep rising in the meantime would add to this.

## Ripple effects

The first loss is rarely the only one. The CIA's note suggests looking for effects such as higher litigation costs, more business sent to [[Residual Market|industry pools]] and larger assessments from them, a forced sale of assets, and reinsurance that costs more or is not offered at renewal. The actuary then considers what management could do, such as writing less, leaving the line or the province, or changing its reinsurance.

> [!example]- Which ripple effects could follow from the rate freeze? {Example}
> The insurer stops taking new customers in the province because each policy loses money.
>
> > [!answer]-
> > - Other insurers do the same, so more drivers go to the industry pool.
> > - The pool loses money too, and its losses are shared among insurers through assessments.
> > - Fixed expenses are spread over fewer policies, so the expense ratio rises.
> > - The capital strain may lead to assets being sold at a poor time.

## Pension plans

For a pension plan, CAPSA's [Guideline No. 10](https://www.capsa-acor.org/Documents/View/2101) calls this **legislation risk**. It is the risk that a public policy or political decision affecting the plan isn't anticipated, or makes it harder for the plan to meet its objectives. The guideline lists political stability separately, among the external and strategic risks.

A government can change how fast a deficit must be paid, the benefits a plan has to provide, or the tax on contributions and investment income. The plan can't pass the cost on through its prices as an insurer can. It falls on the sponsor, or on the members where contributions are fixed.

> [!example]- What does a shorter payment period cost this sponsor? {Example}
> A plan has a deficit of $\$60$ million that may be paid off over 10 years. A new government cuts the period to 5 years. Ignore interest.
>
> > [!answer]-
> > - The yearly payment rises from $60/10 = \$6$ million to $60/5 = \$12$ million.
> > - The deficit is the same. The change takes cash from the business sooner.

## Measuring and managing it

There is little data to fit a distribution to, so political risk is usually tested with [[Scenario Analysis|scenarios]]. If a change could plausibly take effect at once, the CIA's note allows it to be modelled from the first partial year of the forecast. Spreading business across provinces and countries helps, because one government's decision then touches less of the book. It is not a cure, since every policy in a province is hit together.

> [!trap] Treating political and regulatory risk as the same thing
> A rate freeze is a political decision carried out through regulation, so it can be filed under either. War abroad that raises repair costs is political and involves no regulation. Choose one home for each scenario so that it is counted once.
