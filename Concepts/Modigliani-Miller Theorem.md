---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:7f9376e4997ccd470c67b4af320eae25de9128d8faa493c9ed5f396c899bd0f3
  sources:
    - "Nobel Prize, economic sciences 1990, press release, https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Modigliani-Miller Theorem.md
---

A **Modigliani-Miller Theorem** is a result that says what borrowing does to a company's value and cost of capital in a market with no frictions. The first one, **proposition I**, is that the split between debt and equity doesn't change the value of the company:

> $$V_L = V_U$$

- $V_L$ is the total value of the company with debt, $V_L = D + E$.
- $D$ and $E$ are the market values of its debt and its equity.
- $V_U$ is the value of the same company with no debt.

> [!idea] The idea
> Debt divides the company's cash flow between lenders and shareholders, but it doesn't change the cash flow itself.

> [!example]- What is the value of the shares after a company with no debt and a value of $\$800$ million borrows $\$300$ million to buy back shares? {Example}
> - The company is still worth $\$800$ million, as there are no taxes or other frictions.
> - The equity is worth $800 - 300 = \$500$ million.
> - Shareholders also received $\$300$ million in cash, so their total is unchanged.

## Assumptions

- There are no taxes, issue costs or trading costs.
- Bankruptcy costs nothing.
- Individuals and companies borrow at the same rate.
- Everyone has the same information.
- Financing doesn't affect which projects the company takes or how managers run it.

If two companies with the same cash flows had different values, an investor could buy the cheaper one and borrow or lend personally to copy the other's debt. That arbitrage brings the values together.

## Borrowing and the cost of equity

**Proposition II** says that shareholders ask for more as debt rises, because the lenders are paid first. The cost of equity is

> $$k_E = k_U + \frac{D}{E}\,(k_U - k_D)$$

- $k_U$ is the cost of capital of the company with no debt.
- $k_D$ is the cost of debt.

The cheaper debt and the dearer equity cancel out, so the weighted average cost of capital stays at $k_U$ at every level of debt.

> [!example]- What are the cost of equity and the weighted average cost of capital after the buy-back above? {Example}
> The company had a cost of capital of $10\%$, and the debt costs $5\%$.
>
> - The cost of equity is $10\% + (300/500)(10\% - 5\%) = 13\%$.
> - The weighted average is $(300/800)(5\%) + (500/800)(13\%) = 10\%$, the same as before.

## Borrowing and the equity beta

The same reasoning applies to risk. If the debt has a beta of zero, the beta of the shares is

> $$\beta_E = \beta_U\left(1 + \frac{D}{E}\right)$$

- $\beta_U$ is the beta of the company's assets, or of its shares if it had no debt.

Together with the [[Capital Asset Pricing Model]] this gives the cost of equity. It also lets an analyst take a beta from a listed company, remove the effect of that company's debt and put in another's.

> [!example]- What beta suits a project whose listed rival has an equity beta of $1.5$ and a debt-to-equity ratio of $0.5$? {Example}
> The project will be financed with $D/E = 0.25$. Ignore tax, and treat the debt as free of risk.
>
> > [!answer]-
> > - The asset beta of the business is $1.5/(1 + 0.5) = 1.0$.
> > - The equity beta for the project is $1.0(1 + 0.25) = 1.25$.

## With corporate tax

Interest can be deducted from taxable profit and dividends can't. A company with permanent debt saves tax of $\tau k_D D$ every year. The value of the company is then

> $$V_L = V_U + \tau D$$

- $\tau$ is the corporate tax rate.

The cost of equity and the equity beta become

> $$k_E = k_U + \frac{D}{E}(1 - \tau)(k_U - k_D) \qquad \beta_E = \beta_U\left(1 + (1 - \tau)\frac{D}{E}\right)$$

The weighted average cost of capital, with the after-tax cost of debt, now falls as debt rises.

> [!example]- How does tax at $26.5\%$ change the value, the cost of equity and the weighted average cost of capital in the example above? {Example}
> The company would be worth $\$800$ million with no debt, after tax. It has $\$300$ million of permanent debt at $5\%$, and $k_U = 10\%$.
>
> > [!answer]-
> > - The tax saving is worth $0.265 \times 300 = \$79.5$ million, so the company is worth $\$879.5$ million.
> > - The equity is worth $879.5 - 300 = \$579.5$ million.
> > - The cost of equity is $10\% + (300/579.5)(0.735)(5\%) = 11.9\%$.
> > - The after-tax cost of debt is $0.735(5\%) = 3.675\%$.
> > - The weighted average is $(300/879.5)(3.675\%) + (579.5/879.5)(11.9\%) = 9.1\%$, down from $10\%$.

Taken literally, the result with tax says that a company should borrow as much as it can. Real companies don't, because of the costs of [[Financial Distress|financial distress]] and other frictions.

> [!trap] Holding the cost of equity fixed when debt rises
> Debt is cheaper than equity, but adding it makes the equity riskier. A calculation that replaces 10% equity with 5% debt and leaves the cost of equity at 10% finds a saving that doesn't exist.
