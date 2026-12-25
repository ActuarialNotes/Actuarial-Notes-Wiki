---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c3b
  content_hash: sha256:445a1d8aab90ac4abf56e755c571958b5ebef20a9ef642cd30ad57028cfa6043
  sources:
    - "Statistics Canada, The Daily, 30 November 2026, Table 1, sha256:4747b2f38488ef3881a76edd06149f14f06bfba273cab33c03b619d3b9b30c59 — https://www150.statcan.gc.ca/n1/daily-quotidien/261130/t001a-eng.htm"
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 3.2, sha256:dc07576c8a52bff882d83ae4f9999f7eb971eed1b130e6f9fa3b779b8b480de9 — https://books.core-econ.org/the-economy/macroeconomics/03-aggregate-demand-02-gross-domestic-product.html"
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 3.3, sha256:3fea42567f8d6b05b1e4594854c20e1ab309860c4a8209c1444523b7bfdff53c — https://books.core-econ.org/the-economy/macroeconomics/03-aggregate-demand-03-components-of-gdp.html"
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 3.4, sha256:b31ff6ac9eb70ffa01e4711309420a4037d857f0059d3fffcb4b3d78682a5f9e — https://books.core-econ.org/the-economy/macroeconomics/03-aggregate-demand-04-interpreting-gdp.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Gross Domestic Product.md
---

**Gross Domestic Product** (GDP) is the market value of all final goods and services produced in a country during a period, usually a year or a quarter. It is the most used measure of the size of an economy. Added up from what is bought, it is

> $$\text{GDP} = C + I + G + (X - M)$$

- $C$ is household consumption.
- $I$ is investment in structures, equipment, intellectual property and inventories.
- $G$ is government purchases of goods and services, leaving out transfers such as pensions.
- $X$ and $M$ are exports and imports.

Only **final** goods count, so the flour in a loaf of bread is not counted twice. The same total comes from adding up the income earned in production, mainly pay, profit and taxes on production.

> [!example]- What was Canada's GDP in the third quarter of 2026, measured by income? {Example}
> Statistics Canada reported these amounts, seasonally adjusted at annual rates, in $\$$ billions:
>
> | Item | Amount |
> | :--- | ---: |
> | Compensation of employees | 1,727.7 |
> | Gross operating surplus | 1,000.4 |
> | Gross mixed income | 419.5 |
> | Taxes less subsidies on production | 126.8 |
> | Taxes less subsidies on products and imports | 191.1 |
> | Statistical discrepancy | 1.8 |
>
> - The total is $\$3{,}467.3$ billion.
> - Pay was $1{,}727.7/3{,}467.3 = 49.8\%$ of it.

## Nominal and real GDP

**Nominal** GDP uses the prices of the period. **Real** GDP uses the prices of a base year, so it changes only when output changes. The ratio is the **GDP deflator**, a price index for everything produced:

> $$\text{Deflator} = \frac{\text{Nominal GDP}}{\text{Real GDP}} \times 100$$

> [!example]- What part of this economy's growth is higher output? {Example}
> Nominal GDP rises from $\$2{,}000$ billion to $\$2{,}120$ billion while the deflator rises from 110 to 113.3.
>
> - Nominal growth is 6.0% and the deflator rises 3.0%.
> - Real GDP goes from $2{,}000/1.10 = \$1{,}818.2$ billion to $2{,}120/1.133 = \$1{,}871.1$ billion.
> - Output grew by 2.9%, and the rest of the rise is prices.

## Comparing countries

| Measure | What it compares |
| :--- | :--- |
| GDP | The size of the economies |
| GDP per person | Average income |
| GDP at purchasing power parity | Output valued at common prices, so cheap local services are not undervalued |
| Real growth rate | How fast output is rising |
| [[Price Inflation\|Inflation rate]] | The stability of prices |
| [[Unemployment\|Unemployment rate]] | How far the labour force is used |
| Government debt to GDP | The burden of [[Public Finance\|public debt]] |
| Current account balance to GDP | Lending to or borrowing from other countries ([[Balance of Payments]]) |

> [!example]- Which of these countries is better off, on average? {Example}
> Country A has GDP of 2,400 billion of its own currency and 40 million people. Country B has GDP of 900 billion and 10 million people. One unit of A's currency buys 1.5 units of B's on the market. A basket costing 100 in A costs 120 in B.
>
> > [!answer]-
> > - GDP per person is 60,000 in A and 90,000 in B, in each country's own currency.
> > - At the market rate, B's is $90{,}000/1.5 = 60{,}000$ of A's currency, the same as A's.
> > - At purchasing power parity, B's is $90{,}000/1.2 = 75{,}000$, so a person in B can buy 25% more on average.

GDP leaves out unpaid work, leisure, the wear on natural resources and how income is shared. A country can have a high GDP per person and many poor people.

## Economic growth

Over long periods output grows because there are more hours of work or because each hour produces more. Approximately,

> $$\text{Growth of real GDP} \approx \text{Growth of hours worked} + \text{Growth of labour productivity}$$

Hours depend on population, its age and the share of people who work. **Productivity** depends on equipment and buildings, on education and skills, on technology, and on institutions such as reliable courts and stable policy. Investment pays for much of this, which links growth to [[Savings and Consumption|saving]].

In the short run output moves around this trend with total spending. A **recession** is a marked fall in output across the economy.

> [!example]- How does an ageing population change this country's growth? {Example}
> Hours worked grew by 1.2% a year and productivity by 1.0%. As workers retire, growth in hours falls to 0.3%.
>
> - Growth falls from about 2.2% to about 1.3% a year.
> - After 20 years output is $1.022^{20} = 1.55$ times its starting level at the first rate and $1.013^{20} = 1.29$ times at the second.
> - Growth in productivity of 1.9% would be needed to keep the first rate.

> [!trap] Reading growth in nominal GDP as growth in output
> Nominal GDP rises with prices even when nothing more is produced. Use real GDP to compare periods, and real GDP per person to compare living standards.
