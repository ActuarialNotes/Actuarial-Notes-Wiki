---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c3b
  content_hash: sha256:fa73bdf20f8ac1b6aef33d911f11293a2163e769003a5992e96043c87b00b1e9
  sources:
    - "Canada Revenue Agency, Current income tax rates, 2026 federal and Ontario brackets (modified 2026-06-25), read by WebFetch — https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"
    - "Canada Revenue Agency, T4127 Payroll Deductions Formulas, 122nd edition, effective 1 January 2026, basic personal amount, read by WebFetch — https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jan-122nd-edition-effective-january-1-2026/t4127-jan-payroll-deductions-formulas-computer-programs.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Personal Income Tax.md
---

**Personal Income Tax** is a tax on what an individual earns in a year, after the deductions the law allows. Canada taxes individuals federally and by province, and both use progressive rates, so each slice of income is taxed at the rate of its own bracket. The tax is

> $$\text{Tax} = \sum_k \tau_k \times (\text{Income in bracket } k) - \text{Tax credits}$$

- $\tau_k$ is the rate for bracket $k$.

> [!idea] The idea
> Moving into a higher bracket raises the rate on the next dollar only, and the dollars below it are taxed as before.

The federal brackets for 2026 are:

| Taxable income | Federal rate |
| :--- | ---: |
| First $\$58{,}523$ | 14% |
| $\$58{,}523$ to $\$117{,}045$ | 20.5% |
| $\$117{,}045$ to $\$181{,}440$ | 26% |
| $\$181{,}440$ to $\$258{,}482$ | 29% |
| Over $\$258{,}482$ | 33% |

Provincial tax is added on top. Ontario's lowest rates for 2026 are 5.05% up to $\$53{,}891$ and 9.15% from there to $\$107{,}785$.

## Marginal and average rates

The **marginal rate** is the tax on one more dollar of income. The **average rate** is the total tax divided by income. The marginal rate decides whether a deduction or an extra dollar of pay is worthwhile, and the average rate shows the overall burden.

> [!example]- What federal tax does a person with taxable income of $\$100{,}000$ pay for 2026? {Example}
> The only credit claimed is for the basic personal amount, at 14%. For 2026 the amount is $\$16{,}452$ for a person with net income of $\$181{,}440$ or less. It falls as income rises above that, to $\$14{,}829$ from $\$258{,}482$.
>
> - The first bracket gives $0.14 \times 58{,}523 = \$8{,}193$.
> - The second gives $0.205 \times (100{,}000 - 58{,}523) = \$8{,}503$.
> - The credit is $0.14 \times 16{,}452 = \$2{,}303$.
> - The tax is $8{,}193 + 8{,}503 - 2{,}303 = \$14{,}393$.
> - The average federal rate is 14.4% and the marginal federal rate is 20.5%.

## Deductions and credits

A **deduction** lowers taxable income, so it saves tax at the marginal rate. Contributions to a registered pension plan or a registered retirement savings plan are deductions. A **non-refundable credit** lowers the tax itself, by a fixed rate times the credit amount, and can't take the tax below zero. The federal rate for most of these credits is the lowest bracket's rate, 14% in 2026.

> [!example]- How much federal tax does a $\$5{,}000$ deduction save, and how much a $\$5{,}000$ credit amount? {Example}
> The person's taxable income is $\$100{,}000$ before the deduction.
>
> - The deduction saves $0.205 \times 5{,}000 = \$1{,}025$.
> - The credit saves $0.14 \times 5{,}000 = \$700$.
> - At an income well inside the top bracket the deduction would save $\$1{,}650$ and the credit would still save $\$700$.

## Income from investments

| Income | How an individual is taxed in Canada |
| :--- | :--- |
| Interest | In full, at the marginal rate |
| Capital gains | On half of the gain, when the asset is sold |
| Dividends from Canadian companies | On a grossed-up amount, with a credit for tax the company has already paid |

The dividend credit reduces the [[Corporate Taxation#Double taxation|double taxation]] of company profit. A [[Tax-Free Savings Account]] removes the tax on all three.

> [!trap] Applying the top bracket's rate to all the income
> A person whose income reaches the 20.5% bracket pays 14% on the first $\$58{,}523$. Only the part above it is taxed at 20.5%.
