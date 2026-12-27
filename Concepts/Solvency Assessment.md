---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ec013fff8cce7f40d94692c52eea1db2773783aa5c8258a155086857954a1124
  sources:
    - "IAA, A Global Framework for Insurer Solvency Assessment (2004), ¶3.7, 3.22-3.24, 4.13-4.17, 6.12-6.18, 7.1-7.7, sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://www.casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf"
    - "Geneva Association, Modernising Insurance Solvency Regimes: Key Features of Selected Markets (2016), key findings, Table 1, sha256:c51dcf571b8c608a6cbf08f8c04e188192f3bfd59d88a83c2caa0a1d32ad3e51 — https://www.casact.org/sites/default/files/2021-05/6I_Geneva.pdf"
    - "Skadden, The Prudential Solvency Regime of China (Sept 2025), C-ROSS II section, sha256:02a50feedd4587f5ac316910fac68eb9faa79a0da1817a3ecf5f0592e66b06b7 — https://www.skadden.com/insights/publications/2025/09/chapter-7-the-prudential-solvency-regime-of-china"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Solvency Assessment.md
---

A **Solvency Assessment** is a judgement of whether an insurer can meet its obligations to policyholders, with a high probability and over a stated period, given its risks, its [[Capital Measures|capital]] and the way it is managed. A supervisor makes one for each insurer it licenses, and an insurer makes its own in an [[ORSA]].

The International Actuarial Association's framework (*A Global Framework for Insurer Solvency Assessment*, 2004) has three pillars, taken from Basel II for banks:

1. **Capital** (Pillar I) covers the minimum financial requirements: how required capital is calculated and which capital counts towards it.
2. **Supervision** (Pillar II) covers the supervisor's review of the insurer, including its governance, its risk management and the risks that are hard to quantify.
3. **Market disclosure** (Pillar III) covers what the insurer must publish, so that investors, policyholders and rating agencies can judge it for themselves.

## Total balance sheet approach

Accounting rules differ between countries, and a cautious reserve hides capital that a weak reserve doesn't have. The IAA report therefore sets the requirement on liabilities and capital together, which makes it largely independent of the accounting system. The capital requirement is

> $$\text{Capital requirement} = \text{TBS} - L$$

- $\text{TBS}$ is the total balance sheet requirement, the assets needed to meet all obligations at the chosen confidence level.
- $L$ is the liability on the accounting basis in use.

A standardised way to set it is $\text{TBS} = \mu + k\sigma$, where $\mu$ and $\sigma$ are the mean and standard deviation of the funds needed to pay the obligations and $k$ depends on the confidence level and the shape of the distribution. For a normal distribution, $k$ is 2.33 at 99%.

> [!example]- How much capital does each insurer need, and how much is spare? {Example}
> Two insurers have the same obligations. The funds needed have a normal distribution with a mean of $\$400$ million and a standard deviation of $\$45$ million. Each holds assets of $\$540$ million, and the standard is 99%. Insurer A books a liability of $\$400$ million, and Insurer B books $\$430$ million.
>
> > [!answer]-
> > - The total balance sheet requirement is $400 + 2.33(45) = \$504.85$ million for both.
> > - Insurer A needs $504.85 - 400 = \$104.85$ million of capital, and Insurer B needs $504.85 - 430 = \$74.85$ million.
> > - Insurer A has $540 - 400 = \$140$ million of capital, and Insurer B has $540 - 430 = \$110$ million.
> > - Both have $540 - 504.85 = \$35.15$ million to spare. Insurer B's extra $\$30$ million of reserve is hidden capital, and the approach counts it once.

## Confidence level and time horizon

No amount of capital makes insolvency impossible, so a confidence level is always below 100%. Asking for too much capital raises the price of insurance or keeps insurers out of the market.

The IAA report suggests a horizon of about one year. Capital should be enough, with a confidence such as 99%, to meet the year's obligations and still hold the present value of the remaining obligations at the end of it, valued with moderate confidence such as 75%. The one-year horizon is when the test is applied. The assessment still has to allow for the full term of the assets and liabilities.

## Standardised and advanced approaches

A **standardised approach** applies the supervisor's factors to each insurer's exposure amounts. It is simple and uses data that can be verified, and the same factors apply to every insurer, so they are set conservatively and don't reflect one insurer's own risks. An **advanced approach** uses the insurer's [[Economic Capital Model|internal model]] in place of some or all of the factors. It fits the insurer better, but the supervisor has to approve the model and needs the skills to review it.

A factor can also reward the wrong behaviour. A charge on gross premium rises when an insurer adds profit margin to its rates, and a charge on booked reserves rises when it reserves more cautiously.

## Total company requirement

The total isn't the sum of the requirements for each risk. Concentration can make it larger, and diversification makes it smaller when losses don't all happen together. [[Capital Measures#Required capital|Capital Measures]] shows the calculation.

## Regimes compared

The Geneva Association's 2016 survey found that most regimes had become risk-based and used the three pillars. It described them at that date as follows:

| Regime | Calibration of the capital requirement | Risk measure |
| :--- | :--- | :--- |
| EU ([[Solvency II]]) | 99.5% over one year | VaR |
| Switzerland (Swiss Solvency Test) | 99% over one year | TVaR |
| Canada | 99% over one year | TVaR |
| China (C-ROSS) | 99.5% over one year | VaR |
| Singapore (RBC 2, then proposed) | 99.5% over one year | VaR |
| Australia (LAGIC) | 99.5% over one year | VaR |
| Japan | A level for each risk category | VaR |
| U.S. (RBC) | No overall confidence level | Various |

Strategic and reputational risk are generally left out of the capital calculation and handled under Pillar II. Several of these regimes have been revised since 2016, so check the current rules before quoting a row.

A requirement from one regime can't be compared with another's from the confidence level alone, because the regimes also value liabilities differently and count different capital.

> [!trap] Comparing required capital without the reserves
> In the example, Insurer B needs $\$30$ million less capital than Insurer A and isn't any stronger. Compare liabilities and required capital together.
