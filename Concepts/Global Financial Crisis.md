---
aliases:
  - 2008 Financial Crisis
  - Subprime Mortgage Crisis
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:9072397a45cb6f624a7ed4c5ded37ada1070d1b0be7334f743d2bc4263fb4c02
  sources:
    - "Financial Crisis Inquiry Commission, The Financial Crisis Inquiry Report (2011), Conclusions, pp.xvii-xxv, and dissenting statements, sha256:4ff588a66237fda69da2e08b162003716a08bce95be2e2fad0ee8c2d2825ae7c — https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf"
    - "Self-fulfilling Runs: Evidence from the U.S. Life Insurance Industry, abstract and introduction, sha256:98b441d3cb54f498be9215a5cd6564a5d7759ae28f8d68c7c17f707f32ce5feb — https://www.federalreserve.gov/econresdata/feds/2015/files/2015032r1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Global Financial Crisis.md
---
The **global financial crisis** is the collapse of credit and funding markets in 2007 and 2008 that began with losses on U.S. subprime mortgages and spread through the securities and derivatives built on them. House prices fell, mortgage defaults rose, and institutions that had funded long-dated mortgage assets with short-term borrowing could not renew it.

The U.S. [Financial Crisis Inquiry Commission](https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf) reported in 2011 on what had happened. A majority of its members concluded that the crisis was avoidable and pointed to these causes:

- Failures of financial regulation and supervision.
- Failures of corporate governance and risk management at large institutions.
- Heavy borrowing, risky investments and a lack of transparency.
- A government that was poorly prepared and responded inconsistently.
- A breakdown in accountability and ethics.
- Falling mortgage-lending standards and the securitization pipeline, over-the-counter derivatives, and the failures of the credit [[Rating Agency|rating agencies]].

Other members dissented, giving more weight to a worldwide credit bubble or to U.S. housing policy.

## Mortgage-backed securities

Lenders sold the mortgages they made, and the buyers pooled them into [[Mortgage-Backed Security|mortgage-backed securities]] cut into tranches. A lender that would not hold a loan had less reason to check the borrower. The lower-rated tranches were hard to sell, so they were pooled again into **collateralized debt obligations** (CDOs), most of which was rated AAA.

The ratings assumed that the tranches in the pool would not fail together. They came from similar mortgages made at about the same time, so a nationwide fall in house prices hit them all at once.

> [!example]- How does a small rise in mortgage losses reach a AAA-rated CDO tranche? {Example}
> A CDO holds tranches from many similar mortgage pools. Each tranche absorbs its pool's losses between 3% and 7%. The senior CDO tranche absorbs losses on the CDO's own portfolio above 30%. Find the loss on the senior tranche if every pool loses 2%, 5% or 6%.
>
> > [!answer]-
> > - At 2%, no tranche in the portfolio is touched, and the senior tranche loses nothing.
> > - At 5%, each tranche loses $(5 - 3)/(7 - 3) = 50\%$, and the senior tranche loses $(50 - 30)/(100 - 30) = 28.6\%$.
> > - At 6%, each tranche loses 75%, and the senior tranche loses $45/70 = 64.3\%$.
> > - Three times the mortgage loss takes the senior tranche from no loss to losing most of its value. The 30% cushion protects it only if a few tranches fail while the rest survive.

## Credit default swaps

The Commission found that [[Credit Derivative#Credit default swap|credit default swaps]] contributed in three ways:

| Role | Effect |
| --- | --- |
| Protection on mortgage securities | Investors bought securities they would not have held unprotected, which kept the securitization pipeline running |
| Synthetic CDOs, made of swaps instead of mortgages | Several bets could be placed on the same mortgage securities, which multiplied the losses |
| Links between large firms | When American International Group (AIG) could not meet its obligations as a seller, the U.S. government supported it, for fear of losses spreading to its counterparties |

AIG had not been required to set aside capital for the protection it sold. Its contracts also called for collateral when the insured securities lost value or AIG was downgraded, so a fall in market prices became a demand for cash before any protected security had to default. That is [[Counterparty Risk|counterparty risk]] for the buyer and [[Liquidity Risk|liquidity risk]] for the seller.

## The run on short-term funding

Investment banks and off-balance-sheet vehicles held mortgage assets financed by overnight repurchase agreements and commercial paper. When lenders could no longer tell who held the losses, they stopped renewing. Life insurers felt this too. [Federal Reserve researchers](https://www.federalreserve.gov/econresdata/feds/2015/files/2015032r1.pdf) describe a run in the summer of 2007 on U.S. life insurers' extendible funding agreement-backed notes, whose holders could choose on set dates not to extend them.

## Lessons for risk management

- A rating is an opinion based on a model, and it does not replace the holder's own analysis of the collateral.
- Correlations estimated in calm years understate how much fails together in a crisis.
- Protection is worth no more than the ability of its seller to pay.
- A solvent firm can still fail for lack of cash, so funding is tested separately from capital.

> [!trap] Saying that credit default swaps removed the risk
> A swap moves credit risk from the buyer to the seller. The risk remained in the system, was concentrated in a few sellers, and came back to the buyers when the sellers were weakened by the same losses.
