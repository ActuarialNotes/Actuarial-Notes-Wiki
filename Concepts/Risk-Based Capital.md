---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5fb967549e74aa0742ad78cdbc46f4f11438adb52ac13ba25c43a6bd7df3e98c
  sources:
    - "Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2014), Ch.19, printed pp.229-284, sha256:eee4cf26c25cc24d4802029ecc44bbc9b419f2bfa9d1859e6e808884a0ec04e6 — https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf"
    - "NAIC, Risk-Based Capital (RBC) for Insurers Model Act #312 (Jan 2012), PDF pp.1-11, sha256:973063eff4e1d044765b1d06e88d025da452d900d587faadd85528ba4c45bf63 — https://content.naic.org/sites/default/files/model-law-312.pdf"
    - "SOA, GI 302 curated past exam solutions (Nov 2025), PDF pp.39, 49, 163, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf"
    - "Foley & Lardner, NAIC Spring 2026 Meeting Update: Property and Casualty Risk-Based Capital Working Group, catastrophe risk proposals, sha256:6d80db5ad50f9d659341ff7d6b3c49e6ce9dd74dbb2bffd63bfd4e60df1d3e47 — https://www.foley.com/insights/publications/2026/04/naic-spring-2026-meeting-update-the-property-and-casualty-risk-based-capital-e/"
    - "IAA, A Global Framework for Insurer Solvency Assessment (2004), ¶3.4-3.6, 7.1-7.7, sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://www.casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf"
    - "Norton Rose Fulbright, Insurance regulation in Asia Pacific 2025, p.13, sha256:9e1c6a6166f49b5e188ca686b0c5f6a95c02d4cbe00b7c5d73ba75517a74584d — https://www.nishimura.com/sites/default/files/articles/file/911.pdf"
    - "Skadden, The Prudential Solvency Regime of China (Sept 2025), overview, sha256:02a50feedd4587f5ac316910fac68eb9faa79a0da1817a3ecf5f0592e66b06b7 — https://www.skadden.com/insights/publications/2025/09/chapter-7-the-prudential-solvency-regime-of-china"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Risk-Based Capital.md
---
**Risk-Based Capital** (RBC) is a capital requirement that rises with the risks an insurer takes. In the U.S. it is the NAIC's standardised formula for the minimum capital an insurer needs given its asset, credit, underwriting and catastrophe risks, together with the model act that ties regulatory action to the ratio of the insurer's **Total Adjusted Capital** (TAC) to its **Authorized Control Level** (ACL) RBC.

For a U.S. P&C insurer, the RBC after covariance is

> $$\text{RBC}_{\text{cov}} = R_0 + \sqrt{R_1^2 + R_2^2 + R_3^2 + R_4^2 + R_5^2 + R_{\text{cat}}^2}$$

- $R_0$ is the charge for affiliated insurance companies, plus off-balance-sheet and miscellaneous items (guarantees, contingent liabilities). It is added in full, outside the square root.
- $R_1$ is the charge for fixed-income assets: bonds by NAIC designation, mortgage loans, cash and short-term investments, plus an asset-concentration charge.
- $R_2$ is the charge for equity assets: unaffiliated common and preferred stock, real estate and other long-term assets.
- $R_3$ is the credit risk charge on [[Reinsurance Credit Risk|reinsurance recoverables]] and other receivables.
- $R_4$ is the reserve risk charge: line-of-business factors on unpaid loss and LAE, adjusted for the company's own development and for investment income, plus a charge for excessive premium growth.
- $R_5$ is the written premium risk charge: line factors on net written premium, from the excess of an investment-income-adjusted combined ratio over $100\%$ and blended with company experience, plus a growth charge.
- $R_{\text{cat}}$ is the [[Catastrophe Risk|catastrophe risk]] charge on modelled hurricane and earthquake losses. In spring 2026 an NAIC group released a proposal to add wildfire, and losses from severe convective storms were reported for information only. Older texts show the formula without $R_{\text{cat}}$.

Adding the charges would assume every risk goes wrong at once. The square root treats $R_1$–$R_5$ and $R_{\text{cat}}$ as independent, which gives the largest diversification credit.

An [[Operational Risk|operational risk]] charge of $3\%$ of $\text{RBC}_{\text{cov}}$ is added, and the Authorized Control Level RBC is half the total:

> $$\text{ACL RBC} = \tfrac{1}{2}\big(1.03 \times \text{RBC}_{\text{cov}}\big)$$

The RBC ratio is

> $$\text{RBC ratio} = \frac{\text{TAC}}{\text{ACL RBC}}$$

- $\text{TAC}$ is [[Capital and Surplus|statutory surplus]], adjusted chiefly by removing any non-tabular reserve discount and by affiliate adjustments.

> [!example]- What are this insurer's RBC ratio and action level? {Example}
> A P&C insurer with no life affiliates reports, in $\$$ millions:
>
> | $R_0$ | $R_1$ | $R_2$ | $R_3$ | $R_4$ | $R_5$ | $R_{\text{cat}}$ |
> | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
> | 6 | 4 | 18 | 10 | 55 | 38 | 12 |
>
> TAC is $105$ and the trend-test combined ratio is $123\%$.
>
> > [!answer]-
> > - The sum of squares is $16 + 324 + 100 + 3{,}025 + 1{,}444 + 144 = 5{,}053$.
> > - $\text{RBC}_{\text{cov}} = 6 + \sqrt{5{,}053} = 6 + 71.08 = 77.08$.
> > - The operational risk charge is $0.03 \times 77.08 = 2.31$.
> > - $\text{ACL RBC} = \tfrac{1}{2}(77.08 + 2.31) = 39.70$.
> > - The RBC ratio is $105/39.70 = 264.5\%$.
> > - The undiversified sum of the charges is $143$, and covariance cuts it to $77.08$. The four smaller charges total $44$ but add only about $4$ once squared alongside $R_4$ and $R_5$.
> > - On capital alone, $264.5\% \geq 200\%$ means no action.
> > - The ratio lies between $200\%$ and $300\%$ and the combined ratio exceeds $120\%$, so the trend test is failed. The insurer is at **Company Action Level** and must file an RBC plan.

## The reinsurance split between $R_3$ and $R_4$

If the loss-reserve charge exceeds the whole credit risk charge (other receivables plus reinsurance recoverables), half of the reinsurance charge moves from $R_3$ into $R_4$. Otherwise the whole charge stays in $R_3$, so that an insurer with small net reserves can't diversify away part of its credit risk.

> [!example]- How much does the split add inside the square root? {Example}
> Credit RBC on non-reinsurance receivables is $3$, the reinsurance-recoverable charge is $8$, and the loss-reserve charge is $50$.
>
> > [!answer]-
> > - The test is $50 > 3 + 8 = 11$, so the charge is split.
> > - $R_3 = 3 + 4 = 7$ and $R_4 = 50 + 4 = 54$.
> > - $R_3^2 + R_4^2 = 49 + 2{,}916 = 2{,}965$.
> > - With the whole charge in $R_3$, $11^2 + 50^2 = 121 + 2{,}500 = 2{,}621$.
> > - The split adds $344$ inside the square root. Adding to the largest component earns almost no diversification credit.

## Action levels

| RBC ratio | Level | What happens |
| :--- | :--- | :--- |
| $\geq 200\%$ | None | No action, except the trend test below |
| $150$–$200\%$ | Company Action Level | The insurer files an RBC plan within 45 days |
| $100$–$150\%$ | Regulatory Action Level | RBC plan, examination or analysis, and a corrective order |
| $70$–$100\%$ | Authorized Control Level | The commissioner *may* take control |
| $< 70\%$ | Mandatory Control Level | The commissioner must, with narrow exceptions, place the insurer under regulatory control (rehabilitation or liquidation) |

A ratio of $200$–$300\%$ with a combined ratio above $120\%$ fails the **trend test** and is treated as Company Action Level.

The NAIC says RBC is not meant to rank insurers. It is a floor that triggers legal authority, one tool of [[Solvency Monitoring|solvency monitoring]] alongside the [[IRIS Ratios]]. The great majority of insurers trigger no action level.

## Risk-based capital outside the U.S.

Many supervisors outside the U.S. set a risk-based requirement in their own [[Solvency Standard|solvency standard]], with other charges and action levels. [[Solvency II]] in the EU, C-ROSS in China and the risk-based regimes of Singapore and Hong Kong are examples. Hong Kong's replaced a rules-based regime, so that insurers hold capital in line with the risks they bear.

The requirement protects policyholders if the insurer fails. It also discourages risks the insurer can't support and gives the supervisor a level at which to act.

[[Economic Capital|Economic capital]] is the amount the insurer itself judges it needs for its ongoing operations. A standardised formula uses the same factors for every insurer, so it only approximates this amount. Two features of a regime bring them closer:

- An approved internal model replaces the standard factors with the insurer's own risk measurement.
- An own risk and solvency assessment ([[ORSA]]) has the insurer compare its own view of its capital needs with the requirement.

> [!example]- How do the required capital and the economic capital of this insurer compare? {Example}
> A regime charges 60 for catastrophe risk and 80 for other risks, and combines them with a correlation of 0.25. The insurer's catastrophe exposure is more concentrated than the standard factor assumes, and its own model gives economic capital of 140. It holds capital of 150.
>
> > [!answer]-
> > - The required capital is $\sqrt{60^2 + 80^2 + 2(0.25)(60)(80)} = \sqrt{12{,}400} = 111.4$.
> > - The insurer holds $150/111.4 = 135\%$ of the requirement.
> > - It holds only $150/140 = 107\%$ of its economic capital.
> > - The formula understates this insurer's catastrophe risk by its own measure. In its ORSA it should judge its capital against 140.

> [!trap] Stopping at 200% without the trend test
> A P&C insurer with an RBC ratio between $200\%$ and $300\%$ is not clear until its combined ratio is checked. Above $120\%$, it is at Company Action Level.
