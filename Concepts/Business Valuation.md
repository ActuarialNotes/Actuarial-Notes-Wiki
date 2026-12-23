---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9dd10ef7bbf97b27f5e93a427dc59af99f3505deb62667b2dc1ac61f1442e921
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Business Valuation.md
---

A **Business Valuation** is an estimate of what a business, or the owners' share of it, is worth at a given date. Most methods project the cash the business will generate and discount it at a rate that reflects its risk. Others compare the business with similar firms or start from what it already owns.

| Method | What is discounted | Rate | Result |
| --- | --- | --- | --- |
| Enterprise discounted cash flow | Free cash flow, before payments to lenders | Weighted average cost of capital | Enterprise value |
| Adjusted present value | Free cash flow, then the tax savings from debt separately | Unlevered cost of equity for the cash flow | Enterprise value |
| Equity cash flow | Cash flow left for shareholders | Levered cost of equity | Equity value |
| Multiples | Nothing: a peer ratio is applied to the firm's own figure | None | Usually equity value |

## Free cash flow and invested capital

Free cash flow is what operations produce for all investors, lenders and shareholders alike. It starts from net operating profit after taxes, which adds the after-tax cost of interest back to net income:

> $$\text{NOPAT} = \text{NI} + \text{Interest} \times (1 - t)$$

- $\text{NI}$ is net income.
- $t$ is the tax rate.

Free cash flow is then

> $$\text{FCF} = \text{NOPAT} - \text{Increase in invested capital}$$

- **Invested capital** is the equity plus the debt that finance the operations.

The return on invested capital is

> $$\text{ROIC} = \frac{\text{NOPAT}}{\text{Invested capital}}$$

> [!example]- What are this insurer's NOPAT, ROIC and free cash flow? {Example}
> Net income is $\$38$ million, interest is $\$15$ million and the tax rate is $20\%$. Equity is $\$300$ million and debt $\$100$ million. Invested capital grows by $\$20$ million in the year.
>
> > [!answer]-
> > - NOPAT is $38 + 15(1 - 0.20) = \$50$ million.
> > - ROIC is $50/(300 + 100) = 12.5\%$.
> > - Free cash flow is $50 - 20 = \$30$ million.

## Weighted average cost of capital

The rate for free cash flow blends what lenders and shareholders require, because the cash flow belongs to both. The weighted average [[Cost of Capital|cost of capital]] is

> $$\text{WACC} = \frac{D}{D+E}\, r_D (1 - t) + \frac{E}{D+E}\, r_E$$

- $D$ and $E$ are the target amounts of debt and equity.
- $r_D$ and $r_E$ are the costs of debt and equity.

## Enterprise value and continuing value

Cash flows are forecast year by year for a few years. A single **continuing value** then stands for everything after the last forecast year $n$. If profit grows at a constant rate from then on, it is

> $$\text{CV}_n = \frac{\text{NOPAT}_{n+1}\left(1 - \dfrac{g}{\text{RONIC}}\right)}{\text{WACC} - g}$$

- $g$ is the long-run growth rate.
- $\text{RONIC}$ is the return on new invested capital.

The factor $1 - g/\text{RONIC}$ is the share of profit left after paying for the growth, so the numerator is the first year's free cash flow after the forecast. The two values are

> $$\text{Enterprise value} = \sum_{t=1}^{n} \frac{\text{FCF}_t}{(1+\text{WACC})^t} + \frac{\text{CV}_n}{(1+\text{WACC})^n}$$

> $$\text{Equity value} = \text{Enterprise value} - \text{Debt}$$

> [!example]- What are the enterprise value and equity value of this business? {Example}
> Debt is $25\%$ of the target capital and costs $5\%$. Equity costs $12\%$ and the tax rate is $20\%$. Free cash flow is forecast at $\$40$, $\$46$ and $\$52$ million for years 1 to 3, and NOPAT in year 3 is $\$72$ million. After that, profit grows at $3\%$ a year with a RONIC of $12\%$. Debt outstanding is $\$150$ million.
>
> > [!answer]-
> > - $\text{WACC} = 0.25(0.05)(0.80) + 0.75(0.12) = 10\%$.
> > - $\text{NOPAT}_4 = 72(1.03) = \$74.16$ million.
> > - $\text{CV}_3 = 74.16(1 - 0.03/0.12)/(0.10 - 0.03) = \$794.57$ million.
> > - The forecast years are worth $40/1.1 + 46/1.1^2 + 52/1.1^3 = \$113.45$ million.
> > - The continuing value is worth $794.57/1.1^3 = \$596.97$ million today, which is $84\%$ of the total.
> > - The enterprise value is $113.45 + 596.97 = \$710.42$ million.
> > - The equity value is $710.42 - 150 = \$560.42$ million.

> [!trap] Comparing the enterprise value with the price of the shares
> The discounted free cash flow also pays the lenders. Subtract the debt before comparing the result with a price for the equity.

## Adjusted present value and equity cash flow

**Adjusted present value** values the operations as if they were financed entirely by equity, then adds the value of the tax shields from debt. It suits a firm whose [[Capital Structure|capital structure]] will change, since a WACC assumes a stable mix. Its difficulty is that the unlevered cost of equity usually can't be observed.

The **equity cash flow** method discounts the cash flows to shareholders at the levered cost of equity. It is harder to apply well, because the financing mix is embedded in the cash flows and has to be kept consistent with the rate.

## Multiples and the control premium

A price-to-book multiple values a firm at

> $$\text{Equity value} = \text{Book equity} \times \text{Price-to-book ratio of similar firms}$$

A firm can deserve a higher multiple than its peers when it grows faster, holds better quality assets or pays a lower tax rate. The **control premium** compares the firm's value when optimally managed with its value as it is run now:

> $$\text{Control premium} = \frac{\text{Optimal value}}{\text{Status quo value}} - 1$$

> [!example]- What are this insurer's value on a multiple and its implied control premium? {Example}
> Book equity is $\$80$ million and similar insurers trade at $1.2$ times book. The buyer adds $25\%$ to the multiple for faster growth. It believes the insurer would be worth $\$150$ million under better management.
>
> > [!answer]-
> > - The value as currently run is $80 \times 1.2 \times 1.25 = \$120$ million.
> > - The control premium is $150/120 - 1 = 25\%$.
> > - Only a buyer who can change how the insurer is managed can realize the $\$30$ million.

A life insurer is often valued from the profits of its in-force business instead, through its [[Embedded Value|embedded value]].

## Acquisitions and divestitures

An acquisition creates value for the buyer when the improvements it makes are worth more than the premium it pays. The improvements can come from better performance, access to a market, or skills and technology acquired sooner than they could be built. [[Mergers and Acquisitions]] sets out how the gain is shared. A divestiture turns the comparison round, and the owner should sell when the price exceeds the value of keeping the business.

> [!example]- Should the insurer pay a $\$30$ million premium for a target? {Example}
> The target would save $\$11$ million a year after tax for three years, at each year end. The discount rate is $10\%$.
>
> > [!answer]-
> > - The savings are worth $11/1.1 + 11/1.1^2 + 11/1.1^3 = \$27.36$ million.
> > - This is less than the $\$30$ million premium, so the purchase would lose about $\$2.64$ million of value.

## Using a valuation in a decision

A project is accepted when its [[Net Present Value|net present value]] at the hurdle rate is positive. The hurdle rate is often the WACC, raised or lowered for a project whose risk differs from the firm's. An [[Internal Rate of Return|internal rate of return]] favours short projects, so projects competing for the same capital are better ranked by net present value. [[Capital Budgeting]] covers the choice under a fixed budget.

The people making the forecast can bias it. Three slips and their remedies are:

| Bias | What happens | Remedy |
| --- | --- | --- |
| Expert | One expert's opinion outweighs other evidence | Ask more experts and use other sources |
| Narrow framing | One metric, such as sales, stands for the whole project | Judge it on several metrics |
| Optimism | Success elsewhere is assumed to repeat | Test a range of outcomes and track past forecasts |
