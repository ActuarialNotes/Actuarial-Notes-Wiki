---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6ffd1497eed71adb2b836658f659ffb447a5def7debfee728db48fe22596447e
  sources:
    - "Damodaran, Fundamental Determinants of Growth, NYU Stern, sha256:0051c394b436340308dc4d6448eed023589f3eda34c7439742ecb9dc1a4fb839 — https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/growth.htm"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Sustainable Growth Rate.md
---

The **Sustainable Growth Rate** is the fastest rate at which a firm's earnings can grow without issuing new shares and without changing its [[Return on Equity|return on equity]], payout policy or leverage. Each year the firm keeps part of its earnings, and the equity they add earns the same return, so the rate is

> $$g = b \times \text{ROE}$$

- $b$ is the **retention ratio**, the share of earnings not paid out as dividends.
- $\text{ROE}$ is net income divided by equity at the start of the year.

> [!example]- How much new equity does the insurer need to grow 10% without raising its leverage? {Example}
> An insurer starts the year with equity of $\$800$ million. It earns $12.5\%$ on equity and pays out $40\%$ of its earnings.
>
> > [!answer]-
> > - The retention ratio is $b = 1 - 0.40 = 0.60$.
> > - The sustainable growth rate is $0.60 \times 0.125 = 7.5\%$.
> > - Growth of $10\%$ needs $0.10 \times 800 = \$80$ million more equity.
> > - Retained earnings supply $0.075 \times 800 = \$60$ million.
> > - The insurer must raise $80 - 60 = \$20$ million, or grow more slowly.

## Ways to raise the rate

The rate rises when the firm keeps more of its earnings or earns a higher return on equity. The return on equity depends on the business and on how much debt it carries:

> $$\text{ROE} = \text{ROC} + \frac{D}{E}\left[\text{ROC} - i(1 - t)\right]$$

- $\text{ROC}$ is the after-tax [[Return on Capital|return on capital]].
- $D/E$ is the ratio of debt to equity.
- $i$ is the interest rate on the debt.
- $t$ is the tax rate.

Debt raises the rate only while the return on capital exceeds the after-tax interest rate. It also makes the return riskier, so the [[Cost of Capital|cost of equity]] rises with it.

> [!example]- How much does the growth rate rise if the firm doubles its debt ratio? {Example}
> A firm earns $9\%$ after tax on its capital. It borrows at $6\%$, pays tax at $25\%$ and retains $60\%$ of its earnings. Its debt is half its equity, and it plans to raise debt until it equals equity.
>
> > [!answer]-
> > - After tax, the debt costs $0.06 \times 0.75 = 4.5\%$.
> > - Today, $\text{ROE} = 9\% + 0.5(4.5\%) = 11.25\%$ and $g = 6.75\%$.
> > - With equal debt and equity, $\text{ROE} = 9\% + 4.5\% = 13.5\%$ and $g = 8.1\%$.
> > - The extra growth comes from borrowing, not from a better business.

## Growth from operations

For the whole firm, lenders included, the same reasoning applies to operating income:

> $$g = \text{Reinvestment rate} \times \text{ROC}$$

The **reinvestment rate** is the share of after-tax operating income put back into the business. [[Business Valuation]] uses this form.

## Growth from efficiency

A firm can also grow by earning more on the equity it already has. In a year when the return on equity moves from $\text{ROE}_{t-1}$ to $\text{ROE}_t$, earnings grow by

> $$g_t = b \times \text{ROE}_t + \frac{\text{ROE}_t - \text{ROE}_{t-1}}{\text{ROE}_{t-1}}$$

The second term lasts only as long as the return keeps improving, so it can't be projected forever.

> [!example]- How fast do earnings grow when the return on equity rises from 10% to 12%? {Example}
> The firm retains $60\%$ of its earnings. The return improves this year on all of its equity and then stays at $12\%$.
>
> > [!answer]-
> > - Retained earnings add $0.60 \times 0.12 = 7.2\%$.
> > - The higher return adds $(0.12 - 0.10)/0.10 = 20\%$.
> > - Earnings grow $27.2\%$ this year.
> > - From next year they grow $7.2\%$, because the return has stopped improving.

> [!trap] Reading a high sustainable growth rate as a sign of value
> The rate says how fast the firm can grow, not whether it should. Growth adds value for shareholders only when the return on the new equity exceeds the cost of equity. See [[Value Creation#Growth and return|growth and return]].
