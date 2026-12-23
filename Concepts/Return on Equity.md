---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f27a100cf5460a3cb78441bca9bb67ba62e52860d4d1437f58e95902e1528be8
  sources:
    - "SOA, ILA 101 curated past exam solutions, PDF pp. 209–210, 231–232 and 287–288, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Return on Equity.md
---

**Return on Equity (ROE)** is a company's after-tax earnings for a year divided by the equity its shareholders have invested:

> $$\text{ROE}_t = \frac{\text{Earnings}_t}{\text{Equity base}_t}$$

- $\text{Earnings}_t$ is after-tax earnings to stockholders in year $t$, on the basis reported to them.
- $\text{Equity base}_t$ is stockholder equity at the start of the year, or the average of the start and the end.

In life insurance pricing it is calculated for one product, year by year, and compared with a target such as the company's [[Cost of Capital|cost of capital]].

> [!example]- What is the return on equity on each equity base? {Example}
> A product earns $\$21$ million after tax. Its equity is $\$140$ million at the start of the year and $\$160$ million at the end.
>
> - On starting equity, ROE is $21/140 = 15.0\%$.
> - On average equity, ROE is $21/150 = 14.0\%$.
> - The same base must be used when products are compared.

## Earnings and equity for a life product

For a U.S. stock insurer's product, pre-tax stockholder earnings use the GAAP benefit reserve and [[Deferred Acquisition Cost|deferred acquisition cost]] (DAC), and they include the income on [[Regulatory Capital|required capital]]:

> $$E_t = \text{CF}_t - \Delta B_t - \text{Am}_t + I_t + I_t^{\text{RC}}$$

- $E_t$ is pre-tax stockholder earnings.
- $\text{CF}_t$ is product cash flow: premiums less benefits and expenses.
- $\Delta B_t$ is the increase in the benefit reserve.
- $\text{Am}_t$ is DAC amortisation, the fall in DAC over the year. In the first year it is negative, because costs are capitalised.
- $I_t$ is investment income on the product's own assets, and $I_t^{\text{RC}}$ is the income on required capital.

After-tax earnings deduct current tax and any addition to the deferred tax liability. Stockholder equity at the end of the year is

> $$Q_t = (V_t + \text{RC}_t + \text{DAC}_t) - (B_t + \text{DTL}_t)$$

- $V_t$ is the statutory (solvency) reserve, and $\text{RC}_t$ is required capital. Together they are the assets held for the product.
- $B_t$ is the benefit reserve.
- $\text{DTL}_t$ is the deferred tax liability.

> [!example]- What is this product's return on equity in year 4? {Example}
> Amounts are in $\$$ millions. Product cash flow is $30$, investment income is $14$, and income on required capital is $3$. Tax, including the deferred part, is $5.67$.
>
> | | End of year 3 | End of year 4 |
> | --- | ---: | ---: |
> | Statutory reserve | 220 | 236 |
> | Required capital | 60 | 64 |
> | DAC | 50 | 42 |
> | Benefit reserve | 180 | 192 |
> | Deferred tax liability | 10 | 9 |
>
> > [!answer]-
> > - The benefit reserve rises by $12$ and DAC falls by $8$.
> > - Pre-tax earnings are $30 - 12 - 8 + 14 + 3 = 27$, and after tax they are $21.33$.
> > - Equity is $220 + 60 + 50 - 180 - 10 = 140$ at the start and $236 + 64 + 42 - 192 - 9 = 141$ at the end.
> > - On average equity, ROE is $21.33/140.5 = 15.2\%$.

A change in the reserve basis changes ROE in each year, because it changes both earnings and equity. It moves the timing of profit, so two bases can give the same total cash flow and different ROEs.

## ROE and the capital held

Holding more capital than a product or company needs lowers ROE, because the extra capital earns only an investment return.

> $$\text{ROE}' = \frac{\text{Earnings} + r\,X}{\text{Equity base} + X}$$

- $X$ is the extra capital.
- $r$ is its after-tax investment return.

> [!example]- What does holding extra capital do to this company's ROE? {Example}
> A company earns $\$45$ million on equity of $\$300$ million. It holds a further $\$100$ million invested at $3\%$ after tax.
>
> - Without the extra capital, ROE is $45/300 = 15.0\%$.
> - With it, ROE is $(45 + 3)/400 = 12.0\%$.
> - The business hasn't changed. Paying out the $\$100$ million would restore the $15\%$, but the company would have less protection against a loss.

## Comparison with other profit measures

| | ROE | [[Internal Rate of Return]] | [[Embedded Value]] |
| --- | --- | --- | --- |
| Based on | Reported earnings and equity | Distributable cash flows | Value of future distributable profit, plus net assets |
| Result | A rate for each year | One rate for the whole life | A dollar amount |
| Strength | Investors know it, and it can be compared with published results | Allows for timing | Shows the value of business already sold |
| Weakness | Depends on the accounting basis and changes from year to year | Can have no solution or several | Depends on long-term assumptions |

Some companies price on a single **lifetime ROE**, based on [[Present Value|present values]] over the product's whole life, in place of one for each year.

> [!example]- Which measure should this insurer rely on? {Example}
> A listed insurer has promised investors an ROE of $13\%$. A new product has a lifetime internal rate of return of $14\%$ and an ROE of $4\%$ in its first two years.
>
> - The internal rate of return shows that the product adds value over its life.
> - The ROE pattern shows that heavy early sales would pull the company below its promise for two years.
> - It should use both: the first to approve the product, and the second to plan sales and explain the results.

> [!trap] Leaving out part of the balance sheet
> DAC is an asset and the deferred tax liability is a liability. Omitting either gives the wrong equity. The increase in required capital isn't an expense, so it doesn't reduce earnings.
