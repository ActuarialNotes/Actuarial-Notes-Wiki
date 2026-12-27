---
aliases:
  - Idiosyncratic Risk
  - Unsystematic Risk
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:35ef91e6a6b47ac078950a4dffd42538c967ff5422a604a2c3ce9c61e91a796a
  sources:
    - "IAA, A Global Framework for Insurer Solvency Assessment (2004), paragraphs 5.16-5.18, sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Specific Risk.md
---
**Specific Risk** is a risk that belongs to one issuer, policyholder or exposure and is independent of the others, so it shrinks as a portfolio grows. It is also called idiosyncratic or diversifiable risk. The risk shared by the whole portfolio, called systematic risk, remains.

For a portfolio of $n$ equal holdings that share one common source of risk, the standard deviation of the return is

> $$\sigma_P = \sqrt{\sigma_c^2 + \frac{\sigma_s^2}{n}}$$

- $\sigma_c$ is the standard deviation of the common part, which is the same for every holding.
- $\sigma_s$ is the standard deviation of each holding's specific part.

As $n$ grows, the second term goes to zero and $\sigma_P$ falls towards $\sigma_c$.

> [!example]- How much of this portfolio's risk disappears as holdings are added? {Example}
> Each share has a common standard deviation of 12% and a specific standard deviation of 24%.
>
> | Holdings | $\sigma_P$ |
> | ---: | ---: |
> | 1 | 26.8% |
> | 16 | 13.4% |
> | 64 | 12.4% |
>
> - With 16 holdings, $\sigma_P = \sqrt{0.12^2 + 0.24^2/16} = \sqrt{0.0144 + 0.0036} = 13.4\%$.
> - Going from 1 to 16 holdings halves the risk.
> - Going from 16 to 64 removes only one more point, because most of what is left is common.

## In a bond or share portfolio

For an investment, specific risk is an adverse move in the price of one security for reasons to do with its own issuer. A fall in all bond prices when interest rates rise is general [[Market Risk|market risk]]. One bond falling because its issuer has lost a lawsuit is specific risk. Limits on any one issuer control it, and a portfolio with few issuers has [[Concentration Risk|concentration risk]].

## In an insurance portfolio

The International Actuarial Association's 2004 solvency report splits insurance risk in the same way:

- **Volatility** is the random variation of claims around their mean. It is diversifiable, since the average claim becomes steadier as the block grows.
- **Uncertainty** is the chance that the model or its parameters are wrong. It is not diversifiable, since the same mistake applies to every policy.

> [!example]- Which part of each of these is specific, and which is shared by the whole book? {Example}
> 1. House fires from separate causes.
> 2. A trend assumption that is 3 points too low.
> 3. Hail damage to cars parked in one city.
>
> > [!answer]-
> > - 1: specific. One fire says nothing about the next house, so writing more homes makes the average steadier.
> > - 2: shared. Every policy is priced with it, and writing more adds to the loss.
> > - 3: mostly shared within the city. Writing cars in other cities makes it diversifiable across the insurer.

> [!trap] Holding capital for specific risk as if it did not diversify
> Adding up the stand-alone capital of each exposure ignores the $1/n$ term and overstates the total. Dividing the whole of the risk by $n$ makes the opposite mistake, because the common part does not shrink.
