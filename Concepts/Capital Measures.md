---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:f5c03186c32c995b687de42f2fc27767652dd38e93e50a541fb95b0bb2c5e9ca
  sources:
    - "Geneva Association, Modernising Insurance Solvency Regimes: Key Features of Selected Markets (2016), p.21 (PDF 27), tiers of capital, sha256:c51dcf571b8c608a6cbf08f8c04e188192f3bfd59d88a83c2caa0a1d32ad3e51 — https://www.casact.org/sites/default/files/2021-05/6I_Geneva.pdf"
    - "Reserve Bank of New Zealand, Review of Insurance Solvency Standards: Structure and IFRS 17 (Nov 2020), p.54, deductions, sha256:94acf3ee44c616100050740303237d1500528053a99729ca93ae16e8a10145c2 — https://www.casact.org/sites/default/files/2021-05/6I_New_Zealand.pdf"
    - "IAA, A Global Framework for Insurer Solvency Assessment (2004), ¶3.4-3.6 and PDF pp.40, 46, 48, sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://www.casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Capital Measures.md
---

A **Capital Measure** is a figure for how much capital an insurer has, how much it needs, or how the two compare, on a stated basis of valuation and risk. The amount it has is its [[Capital Available|**available capital**]]. The amount it needs is its [[Capital Required|**required capital**]].

The two are compared by a ratio and by a margin:

> $$\text{Capital ratio} = \frac{\text{Available capital}}{\text{Required capital}} \qquad \text{Capital margin} = \text{Available capital} - \text{Required capital}$$

The ratio compares insurers of different sizes. The margin is the amount of loss the insurer can absorb before it reaches the requirement, if the requirement itself doesn't change.

## Available capital

Available capital starts from assets less liabilities. Items that may be worth little when the insurer is in trouble are taken out, commonly goodwill, other intangible assets and deferred tax assets that may not be realised. Capital instruments that can absorb losses are then added, and most regimes sort the total into two or three tiers:

| Tier | Typical items | Limit |
| :--- | :--- | :--- |
| Tier 1 | Common equity and retained profits | None |
| Tier 2 or lower | Subordinated debt | Counted only up to a limit |

> [!example]- What are this insurer's available capital and capital ratio? {Example}
> An insurer has equity of $\$640$ million, including goodwill of $\$45$ million and deferred tax assets of $\$30$ million that can't be realised. It has also issued $\$180$ million of subordinated debt. Required capital is $\$300$ million. Its regime deducts goodwill and unrealisable deferred tax assets, and counts Tier 2 capital up to 50% of required capital.
>
> > [!answer]-
> > - Tier 1 capital is $640 - 45 - 30 = \$565$ million.
> > - The Tier 2 limit is $0.50 \times 300 = \$150$ million, so $\$30$ million of the debt doesn't count.
> > - Available capital is $565 + 150 = \$715$ million.
> > - The capital ratio is $715/300 = 238\%$, and the margin is $715 - 300 = \$415$ million.

## Required capital

A factor-based requirement multiplies an exposure amount for each risk or line of business by a factor. The charges are then combined, and the total is

> $$C = \sqrt{\sum_i \sum_j \rho_{ij}\, C_i\, C_j}$$

- $C_i$ is the charge for risk or line $i$, the exposure amount times its factor.
- $\rho_{ij}$ is the assumed correlation between $i$ and $j$, equal to 1 when $i = j$.

If every correlation is 1, the total is the plain sum. Anything lower gives a [[Diversification Credit|diversification credit]].

> [!example]- What is this insurer's required capital, and what is its capital ratio? {Example}
> Available capital is $\$400$ million, and the correlation between the two lines is 25%.
>
> | Line | Unexpired risk | Factor | Outstanding claims | Factor |
> | :--- | ---: | ---: | ---: | ---: |
> | Motor | 500 | 12% | 800 | 15% |
> | Liability | 200 | 20% | 500 | 25% |
>
> > [!answer]-
> > - The motor charge is $500(0.12) + 800(0.15) = 60 + 120 = 180$.
> > - The liability charge is $200(0.20) + 500(0.25) = 40 + 125 = 165$.
> > - Required capital is $\sqrt{180^2 + 165^2 + 2(0.25)(180)(165)} = \sqrt{74{,}475} = \$272.9$ million.
> > - The capital ratio is $400/272.9 = 147\%$. Without the diversification credit, it would be $400/345 = 116\%$.

A correlation matrix is a blunt tool. Correlations measured in ordinary years can understate how far losses move together in a crisis.

## VaR and TVaR

A requirement set from a distribution of losses needs a [[Risk Measure|risk measure]]. **Value-at-risk (VaR)** is a percentile of the distribution, and **tail value-at-risk (TVaR)** is the average of the losses beyond that percentile. A 99.5% VaR says nothing about how bad the worst 0.5% of years are, and a TVaR does.

> [!example]- Which measure shows that Insurer B is riskier than Insurer A? {Example}
> The two insurers have these losses in the worst 2% of years, in $\$$ millions:
>
> | Percentile of loss | Insurer A | Insurer B |
> | :--- | ---: | ---: |
> | 98.0 to 99.2 | 70 | 70 |
> | 99.2 to 99.7 | 90 | 90 |
> | 99.7 to 100 | 150 | 400 |
>
> > [!answer]-
> > - The 99.5% VaR is $\$90$ million for both insurers.
> > - The 99% TVaR averages the worst 1% of years. For Insurer A it is $0.2(70) + 0.5(90) + 0.3(150) = \$104$ million.
> > - For Insurer B it is $0.2(70) + 0.5(90) + 0.3(400) = \$179$ million.
> > - Only the TVaR shows the difference, because Insurer B's extra loss is beyond the 99.5th percentile.

## Regulatory, target and economic capital

An insurer works with more than one requirement at a time:

- **Minimum capital** is the level at which the supervisor takes its strongest action.
- **Target capital** is a higher level that a sound insurer is expected to hold.
- **[[Economic Capital|Economic capital]]** is the amount the insurer itself judges it needs for the risks it runs.

Regulatory amounts follow a [[Solvency Standard|solvency standard]] that applies to every insurer. Economic capital can use the insurer's own model, confidence level and view of diversification, and can include risks the standard leaves out.

> [!trap] Comparing ratios from different regimes
> A 150% ratio in one country isn't stronger than a 140% ratio in another. The two differ in what counts as available capital, how liabilities are valued, and which requirement is the denominator.
