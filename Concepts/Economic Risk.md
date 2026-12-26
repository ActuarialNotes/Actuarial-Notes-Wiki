---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:72051d669d8f7f55cbc324f25dd81226c50b8a00b97da5117fd16a79ce49b97f
  sources:
    - "CIA, Financial Condition Testing (August 27, 2025), model parameters; integrated scenarios; Appendix A, section 4, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, section 52, p.454, real rate of interest, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Economic Risk.md
---

An **Economic Risk** is the risk that a change in the economy, such as in interest rates, inflation, employment or asset prices, leaves an insurer worse off than it planned. It is wider than [[Market Risk|market risk]], because the economy also changes what policyholders claim, buy and [[Lapse|lapse]].

The CIA's guidance on [[FCT|financial condition testing]] (FCT) lists interest rates, inflation, capital appreciation, investment returns and unemployment as economic parameters of an insurer's model. For a life insurer:

| Change | Effect on assets | Effect on policies |
| --- | --- | --- |
| Interest rates rise quickly | Bonds lose value | Policyholders surrender to earn more elsewhere |
| Interest rates stay low | Maturing bonds are reinvested for less | Long guarantees are harder to support |
| Inflation rises | Real returns fall | Indexed benefits, health claims and [[Expense Risk|expenses]] rise |
| Unemployment rises | More borrowers default | More people claim for disability, and they stay on claim longer |
| Equities and property fall | Those assets lose value | Guarantees on segregated funds cost more |

## Testing it

The changes tend to come together, so economic risk is tested with one consistent [[Scenario Analysis|scenario]] rather than one factor at a time. High inflation, for example, would usually be tested with high interest rates. The CIA's guidance asks the actuary to consider the case where they part as well.

> [!example]- What does this recession cost the insurer, and which part would a market risk report miss? {Example}
> A life insurer holds $\$400$ million of equities and $\$2{,}000$ million of corporate bonds, and expects $\$150$ million of disability claims. In the scenario:
>
> - equities fall 25%
> - 1.5% of the bonds default, and 60% of their value is lost
> - disability claims are 20% higher than expected.
>
> > [!answer]-
> > - Equities: $0.25(400) = \$100$ million.
> > - Defaults: $2{,}000(0.015)(0.60) = \$18$ million.
> > - Disability claims: $0.20(150) = \$30$ million.
> > - The total is $\$148$ million before tax. A report on market and [[Credit Risk|credit risk]] would show $\$118$ million and miss the $\$30$ million of claims.

## The effect of inflation on real returns

The real rate of return is what an investment earns after inflation. It is

> $$r = \frac{1 + i}{1 + \pi} - 1$$

- $i$ is the nominal rate of return.
- $\pi$ is the rate of inflation.

> [!example]- How far does a jump in inflation move the real return on this bond portfolio? {Example}
> A portfolio of fixed-rate bonds yields 4.5%. It backs disability benefits that rise with the consumer price index. Inflation goes from 2% to 5%.
>
> > [!answer]-
> > - Before: $1.045/1.02 - 1 = 2.45\%$.
> > - After: $1.045/1.05 - 1 = -0.48\%$.
> > - The benefits now grow faster than the assets that back them. Inflation-linked bonds would have reduced the gap.

## Managing it

An insurer can match assets to liabilities ([[Asset-Liability Management]]), hedge, choose products whose premiums or credited rates can change, and spread its business across countries and products. It can't diversify all of it away, because a recession reaches every policyholder and borrower in the country together. What is left is held within the [[Risk Appetite|risk appetite]] and backed by capital.

> [!trap] Adding results from scenarios that conflict
> The loss from a sharp rise in interest rates and the loss from a sharp fall can't both happen in the same year. Each set of losses belongs to one scenario, and the scenario's own assumptions have to fit together.
