---
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:996dbca3d5cdb9ff47dfd3db3920ffc23e7131db51f358d998a472ab2c330927
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapter 6, sections 6.2.2.1, 6.2.4 and 6.2.5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), section 3.1.2, sha256:4f678048d67f50eb46a8772182e23b6319c072a583fc15da55667f904d9e34f8 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-3-credit-risk-balance-sheet-items"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Concentration Risk.md
---

![[Media/Figures/Concentration_Risk.svg|340]]

**Concentration Risk** is the risk that exposures which appear separate turn out to be a single exposure: many policies struck by one event, many recoverables owed by one reinsurer, many risks depending on one regulator's decision. It is the failure of the diversification that insurance depends on.

In a P&C insurer it takes five forms:

1. **Geographic.** Property exposure concentrated where a single [[Earthquake Exposure Risk Margin|earthquake]], hurricane, wildfire or [[Flood Insurance|flood]] would strike it all at once.
2. **Counterparty.** [[Reinsurance Contracts Held|Reinsurance recoverables]] concentrated with one reinsurer, or investments with one issuer.
3. **Line or product.** A book dominated by one class, so a single reserving error or reform affects everything.
4. **Regulatory or jurisdictional.** Most of the book subject to one province's [[Rate Regulation|rate regime]] and reform politics.
5. **Distribution.** Reliance on one broker or one channel for most of the premium.

## Concentration and correlation

Concentration and correlation are the same problem seen from two directions. The reinsurer most likely to fail is the one exposed to the same catastrophe as its cedants. The province most likely to suppress rates is the one where costs are rising fastest.

## Concentration and the MCT

Concentration risk is largely invisible to the standardised [[MCT]] formula, which applies factors exposure by exposure. The [[Credit Risk Margin]] charges the same total whether recoverables are spread over eight reinsurers or held with one. The [[Insurance Risk Margin]] charges by line, not by whether all the business is in one jurisdiction. Concentration is therefore an [[ORSA]] and [[Risk Appetite]] matter, and one of the clearest cases where the insurer must hold capital beyond the formula.

[[OSFI]] addresses it through exposure limits in its guidance, the earthquake requirements, reinsurance concentration expectations and supervisory challenge of an insurer's own limits. [[Reverse Stress Testing]] is the tool best at finding it.

> [!example]- Which concentrations in this insurer's book matter? {Example}
> The board is reassured that no single policy exceeds $2\%$ of capital and no single investment exceeds $3\%$. The book is:
>
> | Line | Share of book |
> | :--- | ---: |
> | Personal auto, all in one province | $65\%$ |
> | Commercial property, $40\%$ of it in one metropolitan area | $25\%$ |
> | Other | $10\%$ |
>
> Catastrophe reinsurance is placed $70\%$ with one reinsurer.
>
> > [!answer]-
> > - Individual policy and investment limits control idiosyncratic risk, which is not what threatens an insurer.
> > - The largest concentration is jurisdictional. $65\%$ of the book depends on one province's rate approvals, reforms and courts, carries no MCT charge, and no reinsurance protects it.
> > - The most dangerous is the reinsurer. $70\%$ of catastrophe protection comes from one counterparty, which will be under stress from the same event, and the [[Credit Risk Margin]] is the same as if it were spread over five.
> > - Geographic property is $0.40 \times 25\% = 10\%$ of the book in one metropolitan area, a single-event exposure that compounds the first if the area is in the same province.
> > - A major earthquake there would damage property, disrupt auto claims handling, stress the reinsurer and prompt political intervention in rates, while the [[Diversification Credit]] assumes these are independent.
> > - The board should be shown net [[Probable Maximum Loss|PML]] by zone as a percentage of capital, recoverables by reinsurer, premium by jurisdiction, and a [[Reverse Stress Testing|reverse stress test]] naming the combination that would be fatal.

## Concentration at a life insurer

A life insurer's exposures can turn out to be one in these ways:

1. **Large policies.** A few lives with very large benefits.
2. **One place.** A group policy whose employees work in one building.
3. **Assets.** Bonds and mortgages of one issuer, sector or region.
4. **Reinsurer.** Most of the mortality risk passed to one company.
5. **Behaviour.** Many savings policies with the same guarantee, whose holders would all surrender for the same reason.
6. **Distribution.** One agency or one group client behind much of the sales.

### Concentration and the LICAT

OSFI's [[LICAT]] guideline (2025) sees some of these and misses others:

- **Large policies raise the requirement.** The capital for mortality volatility depends on the square of each net benefit:

> $$RC = 2.7 \times A \times \left(1 - \frac{V}{F}\right), \qquad A = \sqrt{\sum q(1-q)\,b^2}$$

- $q$ is the probability of death in the next year for a policy, and $b$ is its death benefit net of registered reinsurance.
- $V$ is the total best estimate liability and $F$ the total face amount, both net of registered reinsurance.

The level shock for life-supported business, such as term insurance, also rises with this figure. It is 11% plus 20% of the ratio of the volatility component to the next year's expected claims, up to 25%.

- **One place isn't seen.** The catastrophe shock is a number of extra deaths per 1,000 lives in the region, however closely the insured people live or work together.
- **One issuer isn't seen.** The factors for bonds depend on rating and term, and are the same for one issuer as for fifty.

What the formula misses belongs in the [[ORSA]] and in the insurer's own limits.

> [!example]- How much capital for volatility do a few large policies add? {Example}
> Two blocks of term insurance each cover $\$1$ billion, and every policy has $q = 0.002$. Block 1 has 10,000 policies of $\$100{,}000$. Block 2 has 9,000 policies of $\$50{,}000$ and 110 of $\$5$ million. Take $V$ as zero.
>
> > [!answer]-
> > - Both blocks expect claims of $\$2$ million a year.
> > - Block 1: $A = \sqrt{10{,}000(0.001996)(100{,}000)^2} = \$0.45$ million, and $RC = \$1.2$ million.
> > - Block 2: $A = \$2.35$ million, and $RC = \$6.4$ million, over five times as much.
> > - If the insurer reinsures the large policies down to $\$500{,}000$ each, $A$ falls to $\$0.32$ million and $RC$ to $\$0.9$ million. It now depends on the reinsurer.

## Managing concentration

The management tools are exposure limits by zone, counterparty and line, reinsurance (which itself creates counterparty concentration), geographic diversification and, where concentration is inherent to the business model, higher capital.
