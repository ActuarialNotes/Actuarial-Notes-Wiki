---
aliases:
  - Yield Spread
  - Z-Spread
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:90155da69b7e8d24c061744af2baf7f8ea508693c5ceff48008d520745367541
  sources:
    - "CFA Digest (August 2007), summary of Ben Dor et al., DTS (Duration Times Spread), pp.20-22, sha256:f7fe71279c5024d2f00d65df2312234c9058463570abd88e3778adf4b77bfb68 — https://rpc.cfainstitute.org/-/media/documents/article/cfa-digest/2007/dig-v37-n3-4779-pdf.pdf"
    - "Boyarchenko et al., Trends in Credit Market Arbitrage, New York Fed Staff Report 784 (2016), trade mechanics of the CDS-bond basis, sha256:80b2f32560adaa49225b0814f9299f9a8527216dca23a924a562459b3704614b — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr784.pdf"
    - "Brummelhuis and Luo, CDS Rate Construction Methods by Machine Learning Techniques, p.3, sha256:d4c01a49b2de852ed034c54a460a420a67444b1c73ba0b73d2a0561c28dc3b70 — https://arxiv.org/pdf/1705.06899"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Credit Spread.md
---
A **credit spread** is the extra yield that a bond with credit risk offers over a benchmark with little or none, such as a government bond of the same maturity. It pays for expected default losses, for the risk that losses are larger than expected, and for the difficulty of selling the bond. [[Corporate Bond]] shows how the spread divides among them.

For a bond with yield $y$ and a benchmark with yield $y_b$ the simplest measure is

> $$s = y - y_b$$

## Measures of spread

| Measure | Benchmark | What it leaves out or adds |
| --- | --- | --- |
| **G-spread** | Yield of a government bond of the same maturity, interpolated if needed | Ignores the shape of the curve |
| **I-spread** | Swap rate of the same maturity | Ignores the shape of the curve |
| **Z-spread** | The whole curve of spot rates | Uses the timing of every cash flow |
| **Option-adjusted spread** (OAS) | Paths of rates from an interest rate model | Takes out the value of an [[Embedded Option\|embedded option]] |

The Z-spread is the constant $z$ that, added to every [[Spot Rate|spot rate]] $s_t$, makes the present value of the promised cash flows equal to the price:

> $$P = \sum_{t=1}^{n}\frac{CF_t}{(1 + s_t + z)^t}$$

> [!example]- How do the G-spread and Z-spread of this bond compare? {Example}
> A four-year corporate bond pays an annual coupon of 5% and is priced at 97.50. Government spot rates are 2.5%, 2.8%, 3.1% and 3.4% for one to four years, and a four-year government bond yields 3.375%.
>
> > [!answer]-
> > - The corporate bond's yield solves $97.50 = \sum_{t=1}^{4} 5/(1+y)^t + 100/(1+y)^4$, which gives $y = 5.717\%$.
> > - The G-spread is $5.717 - 3.375 = 2.342\%$, or 234 basis points.
> > - With $z = 2.354\%$ added to each spot rate, the four cash flows are worth $4.77 + 4.52 + 4.26 + 83.95 = 97.50$, so the Z-spread is 235 basis points.
> > - The two are close because the curve is not steep and most of the value is in the last payment. They move apart for a steep curve or a bond that repays principal early.

For a callable bond the Z-spread includes pay for the call the investor has sold, so the OAS is lower. For a putable bond the OAS is higher. Bonds with different options are compared on OAS.

## Using spreads in a portfolio

- **Relative value.** Bonds of similar rating, sector and maturity are ranked by spread measured in the same way. A wide spread may mean a cheap bond or a risk that the rating has not caught up with.
- **Compensation for loss.** The spread is compared with $PD \times LGD$, so that the manager sees how much is left to pay for risk.
- **Breakeven.** Over one year, a bond with spread $s$ and spread duration $D_s$ at the year's end earns the same as the benchmark if its spread widens by about $s/D_s$.
- **Risk budgeting.** Limits are set on a portfolio's exposure to a change in spreads, measured by spread duration or by duration times spread.

## Duration times spread

**Duration times spread** (DTS) measures exposure to a proportional change in spreads. For one bond it is

> $$DTS = D_s \times s$$

The return from a relative change in spread $\Delta s/s$ is then approximately

> $$\frac{\Delta P}{P} \approx -D_s\,\Delta s = -DTS \times \frac{\Delta s}{s}$$

A portfolio's DTS is the market-value-weighted sum over its bonds. The measure rests on evidence published in 2007 by [Ben Dor and five co-authors](https://rpc.cfainstitute.org/-/media/documents/article/cfa-digest/2007/dig-v37-n3-4779-pdf.pdf), who found that spreads widen and tighten in proportion to their level in both investment grade and high yield bonds. The volatility of a bond's excess return therefore rises in line with its DTS, and portfolios with the same DTS had similar volatility even when their spreads and durations were very different.

> [!example]- Which bond is riskier, a long safe one or a short risky one? {Example}
> Bond A has a spread duration of 5 and a spread of 100 basis points. Bond B has a spread duration of 2 and a spread of 250 basis points. Spreads widen by 10% of their level.
>
> > [!answer]-
> > - The DTS is $5 \times 100 = 500$ for A and $2 \times 250 = 500$ for B.
> > - A's spread rises by 10 basis points and costs $5 \times 0.10\% = 0.50\%$. B's rises by 25 basis points and costs $2 \times 0.25\% = 0.50\%$.
> > - The two carry the same risk, although spread duration alone would rank A two and a half times as risky as B.

## The CDS-bond basis

A [[Credit Derivative#Credit default swap|credit default swap]] on the same issuer gives a second market price for its credit risk. The difference is

> $$\text{Basis} = \text{CDS spread} - \text{bond spread}$$

When the basis is negative, an investor can buy the bond, buy protection on it, and earn more than the financing cost with little exposure to default. The basis can persist because the bond has to be funded, the protection seller may fail, and the bond may be hard to sell. A positive basis can come from a delivery option in the swap or from bonds that are hard to borrow and sell short.

## Spreads for an issuer that does not trade

Many borrowers and derivative counterparties have no traded bond or swap, so their spread is estimated from others.

- The **intersection** method, also called curve mapping, averages the spreads of issuers with the same rating, sector and region. It is simple, but a bucket may hold few names, and every name in it gets the same spread.
- The **cross-section** method assumes that a spread is a product of factors, and estimates them by regression on all issuers at once:

> $$s = f_{\text{global}} \times f_{\text{sector}} \times f_{\text{region}} \times f_{\text{rating}} \times f_{\text{seniority}}$$

Every issuer in the sample helps to estimate every factor, so a spread can be given even for a combination with no traded names. It is still an average, and [Brummelhuis and Luo](https://arxiv.org/pdf/1705.06899) point out that neither method picks up what is particular to one issuer.

> [!trap] Comparing spreads measured in different ways
> A Z-spread on a callable bond and an OAS on a bullet bond are not comparable, because the first includes the price of the call. Use one measure, against one curve, for every bond in the comparison.
