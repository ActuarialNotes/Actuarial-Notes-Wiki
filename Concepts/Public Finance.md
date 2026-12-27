---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:749d09a4f841e49ae6222d9a1b83d49d022197544b4491169556201798851509
  sources:
    - "Department of Finance Canada, Annual Financial Report 2025-2026, revenue and expense tables, read by WebFetch — https://www.canada.ca/en/department-finance/services/publications/annual-financial-report/2026.html"
    - "Parliamentary Budget Office (Ireland), Debt Sustainability Analysis Calculator, Explainer Guide, 2022, sha256:c0206d17df8c6b8e6a9a062e2e2b5ee7c4309ee993656ccbd8922dc57fbe456b — https://data.oireachtas.ie/ie/oireachtas/parliamentaryBudgetOffice/2022/2022-08-22_pbo-debt-sustainability-analysis-calculator-explainer_en.pdf"
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 23: Taxation, sha256:8b2c9d385bbc4d69ab99da628ebffe529ad2702812895fd0e5846d42684333ab — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec23.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Public Finance.md
---

**Public Finance** is the revenue, spending and borrowing of government. Governments raise money mostly from taxes, spend it on services, on payments to people and on interest, and borrow the difference, which is

> $$\text{Deficit} = \text{Spending} - \text{Revenue}$$

A negative deficit is a **surplus**. The **public debt** is what has built up from past deficits. It is a stock at a date, and the deficit is a flow over a year.

## Revenue and spending

The accounts of industrialized countries have a similar shape:

| Revenue | Spending |
| :--- | :--- |
| Taxes on personal income | Transfers to people, such as public pensions and employment insurance |
| Taxes on company profit | Health care and education |
| Taxes on sales, such as Canada's GST | Defence, justice and administration |
| Payroll contributions | Transfers to lower levels of government |
| Property taxes, tariffs, fees | Interest on the debt |

Taxes are described by how the average rate changes with income. A **progressive** tax takes a larger share of a higher income, as [[Personal Income Tax|personal income tax]] does. A **regressive** tax takes a smaller share. A tax on necessities tends to be regressive.

> [!example]- What was the Government of Canada's deficit for 2025–26? {Example}
> The Annual Financial Report gives these amounts in $\$$ billions:
>
> | Revenue | | Expenses | |
> | :--- | ---: | :--- | ---: |
> | Personal income tax | 247.7 | Transfers to persons | 141.7 |
> | Corporate income tax | 104.2 | Transfers to other governments | 110.8 |
> | GST | 51.8 | Direct program expenses | 241.7 |
> | Employment insurance premiums | 32.5 | Pollution pricing proceeds returned | 4.3 |
> | Other | 90.2 | Public debt charges | 53.5 |
> | | | Net actuarial losses | 13.6 |
> | **Total** | **526.4** | **Total** | **565.7** |
>
> > [!answer]-
> > - The deficit was $565.7 - 526.4 = \$39.3$ billion.
> > - Personal income tax was 47% of revenue.
> > - Debt charges took $53.5/526.4 = 10.2\%$ of revenue.
> > - About a fifth of expenses went to other governments, which run services such as health care.

## Levels of government

In a federation the levels share the taxes and the services. In Canada the federal government pays Old Age Security, employment insurance and defence. Provinces run health care and education. Municipalities rely on property tax for local services. Federal transfers help to cover the gap between what a province raises and what it must provide.

## Deficit and debt

The **primary balance** is revenue less spending other than interest. The debt is judged against the size of the economy, because a larger economy can pay more tax. The ratio of debt to [[Gross Domestic Product|GDP]] at the end of a year is

> $$d_1 = d_0 \times \frac{1 + r}{1 + g} - p$$

- $d_0$ and $d_1$ are the debt ratios at the start and end of the year.
- $r$ is the average interest rate on the debt.
- $g$ is the growth rate of nominal GDP.
- $p$ is the primary surplus as a share of GDP, negative for a primary deficit.

> [!example]- Can this government run a deficit and still lower its debt ratio? {Example}
> Debt is 40% of GDP. The interest rate is 4.0%, nominal GDP grows by 5.0% and the primary surplus is 0.5% of GDP.
>
> > [!answer]-
> > - The new ratio is $0.40 \times 1.04/1.05 - 0.005 = 39.1\%$.
> > - Interest is $0.40 \times 0.04/1.05 = 1.52\%$ of the new GDP, so the overall deficit is $1.52 - 0.5 = 1.02\%$ of GDP.
> > - The debt grew in dollars, but GDP grew faster, so the ratio fell.

Governments borrow by selling treasury bills and bonds ([[Government Bond]]). Heavy borrowing can raise interest rates for everyone and leave less room to respond to a recession. An ageing population raises spending on pensions and health care and leaves fewer workers paying tax.

> [!trap] Confusing the deficit with the debt
> A smaller deficit still adds to the debt. In dollars the debt falls only when there is a surplus.
