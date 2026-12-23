---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a60f0a21e76ac85fae0a4b284bd3cbce58ddbfd61a792329eba14e3234421a98
  sources:
    - "Damodaran, Economic Value Added (EVA), lecture notes, NYU Stern, sha256:04ff5cdaaac6ad336c96bef49f967365154e5f2e74868a093e0046d8e4603e95 — https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/eva.html"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 8-9 (changes in EVA) and 21 (weaknesses of equity cash flow) of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
    - "SOA, CP 311 Model Solutions, March 2026, pp. 5-9 (equity value of a bank), sha256:687b168b053bf1777866dad46547775b1c15b94f7efee954a9bc17ac2b478fdd — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp311-solution.pdf"
    - "SOA, CP 311 Model Solutions, November 2025, pp. 9-13 (multiples), sha256:9d2fcea85d73fc588c17151893b1ed2d0563be9c192b51681d7d4709814a512a — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp311-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Value Measure.md
---

A **Value Measure** is a figure used to judge what an organization, or part of it, is worth or how much value it is adding. The right one depends on the decision, on whether the business is financed mainly by debt or equity, and on what information is available.

| Measure | What it shows | Watch for |
| --- | --- | --- |
| **ROIC**, the [[Return on Capital|return on invested capital]] | How well the business uses its capital | Compare it with the industry, over a full business cycle |
| [[Economic Value#Economic value added|Economic value added]] | Value added in one year, in dollars | One year only, so it can rise at the expense of later years |
| [[Business Valuation#Free cash flow and invested capital|Discounted free cash flow]] | Value of the operations | Sensitive to the growth rate and the [[Cost of Capital|cost of capital]] |
| Equity cash flow | Value of a bank's or insurer's equity | Mixes operations with financing |
| [[Business Valuation#Multiples and the control premium|Multiples]] | What the market pays for similar firms | The firms must be comparable |

Growth in sales, market share or accounting profit isn't a value measure on its own, because it can be bought with capital that earns too little.

## Measuring value added in a year

Economic value added charges the business for all the capital it uses:

> $$\text{EVA} = (\text{ROIC} - \text{WACC}) \times \text{Invested capital}$$

- $\text{ROIC}$ is after-tax operating profit divided by average invested capital.
- $\text{WACC}$ is the [[Business Valuation#Weighted average cost of capital|weighted average cost of capital]].

| Change | Effect on EVA |
| --- | --- |
| Lower operating costs | Rises, because ROIC rises |
| Lower tax rate | ROIC rises, but the after-tax cost of debt rises too. The net effect is usually a rise |
| Moderately more debt | Rises if the WACC falls |
| Capital withdrawn from a use earning less than the WACC | Rises, although profit falls |

A rise in one year's EVA can still be bad news. The market value falls if the rise is smaller than investors expected, or if it came at the expense of later years.

## Valuing the equity of a bank or insurer

For a bank, deposits and other debt are part of the business rather than only a way to fund it. Free cash flow and the WACC are then hard to define, so the equity is valued directly from the cash that can be paid to shareholders. With steady growth, the value is

> $$V = \frac{\text{NI}\left(1 - \dfrac{g}{\text{RONE}}\right)}{k_e - g}$$

- $\text{NI}$ is next year's net income.
- $\text{RONE}$ is the return on new equity.
- $k_e$ is the cost of equity.
- $g$ is the growth rate, which must be less than $k_e$.

The share $g/\text{RONE}$ of net income has to be retained as the capital that growth requires.

> [!example]- Is this bank worth more than its book value? {Example}
> A bank has $\$500$ million of equity and will earn $\$60$ million next year. New equity will earn the same return as existing equity. Earnings grow $4\%$ a year, and the cost of equity is $10\%$.
>
> > [!answer]-
> > - The return on equity is $60/500 = 12\%$, so $\text{RONE} = 12\%$.
> > - The cash paid to shareholders is $60(1 - 0.04/0.12) = \$40$ million.
> > - The equity is worth $40/(0.10 - 0.04) = \$667$ million.
> > - The market-to-book ratio is $667/500 = 1.33$.
> > - It exceeds 1 because the return on equity exceeds the cost of equity. With a return of $8\%$ the ratio would be $0.67$.

The method has three weaknesses:

1. It doesn't show which activity creates the value, such as lending, deposits or a mismatch between them.
2. Higher leverage raises the return on equity and the cost of equity together, and it is easy to adjust only the first.
3. Interest is tax-deductible and dividends aren't, so funding with equity carries a tax cost, which the total hides.

For one business line, the **economic spread** answers the first weakness. It is the return on equity less the cost of equity, multiplied by the equity the line uses.

## Comparing firms by multiples

The price-to-earnings ratio depends on how a firm is financed as well as on how it operates. Enterprise value to after-tax operating profit doesn't, because both parts belong to lenders and shareholders together.

> [!example]- Why do these two identical businesses have different price-to-earnings ratios? {Example}
> Each business earns $\$100$ million of operating profit and has an enterprise value of $\$1{,}000$ million. One has no debt. The other owes $\$400$ million at $6\%$. Ignore tax.
>
> > [!answer]-
> > - Enterprise value to operating profit is $1{,}000/100 = 10$ for both.
> > - Without debt, the price-to-earnings ratio is also $10$.
> > - With debt, equity is worth $1{,}000 - 400 = \$600$ million and earnings are $100 - 24 = \$76$ million.
> > - Its ratio is $600/76 = 7.9$, although the business is no cheaper.

Price-to-book ratios differ between banks for good reasons too, such as growth, asset quality and tax rates.

> [!trap] Reading a low price-to-earnings ratio as cheap
> A low ratio can come from high debt, low growth or high risk. Compare enterprise value multiples among firms with similar growth, return on capital and risk.
