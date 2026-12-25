---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:3ed95d01bef7d5bc2720ed53a362d8ca3a38f5f54d3acbefaebff106437f447f
  sources:
    - "Statistics Canada, The Daily, Labour Force Survey, November 2026, sha256:d0fc85981a421af136a9ea3855ed7204cfc898a04724e5d8cd052d0a0b8bca54 — https://www150.statcan.gc.ca/n1/daily-quotidien/261204/dq261204a-eng.htm"
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 1.3, sha256:2d7f2ce265929ddfc0e1345833eb12850f17168f78f237b3026f0d92ec8e715a — https://books.core-econ.org/the-economy/macroeconomics/01-supply-side-macroeconomy-03-output-employment-inactivity.html"
    - "Reserve Bank of Australia, Explainer: Unemployment: Its Measurement and Types, sha256:28513242fe5eea314478eea045dc1a1cb559c23133c8040e8cb032608690639a — https://www.rba.gov.au/education/resources/explainers/unemployment-its-measurement-and-types.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Unemployment.md
---

**Unemployment** is the state of people who have no job, are available for work and are looking for it. The **unemployment rate** is

> $$u = \frac{\text{Unemployed}}{\text{Labour force}}$$

- $\text{Labour force}$ is the employed plus the unemployed.

People who are not looking for work, such as most retired people, are outside the labour force. Two other ratios use the whole population aged 15 and over: the **participation rate** is the labour force divided by it, and the **employment rate** is the employed divided by it. Statistics Canada measures them each month in the Labour Force Survey. In November 2026 the unemployment rate was 6.4%.

> [!example]- Did this labour market improve? {Example}
> A country has 34.0 million people aged 15 and over. A year ago 21.0 million were employed and 1.60 million unemployed. Now 20.9 million are employed and 1.45 million unemployed.
>
> > [!answer]-
> > - The unemployment rate fell from $1.60/22.60 = 7.1\%$ to $1.45/22.35 = 6.5\%$.
> > - The participation rate fell from $22.60/34.0 = 66.5\%$ to $22.35/34.0 = 65.7\%$.
> > - There are 100,000 fewer jobs. The unemployment rate fell because people stopped looking, so the market did not improve.

## Types

| Type | Cause | What reduces it |
| :--- | :--- | :--- |
| Frictional | Time spent moving between jobs or finding a first one | Better information about vacancies |
| Structural | Skills or places that don't match the jobs, or wages held above the level that clears the market | Training, moving, changes to labour rules |
| Cyclical | Weak demand in a recession | Expansionary [[Fiscal Policy\|fiscal]] or [[Monetary Policy\|monetary policy]] |
| Seasonal | Work that stops for part of the year, such as fishing | Little; the published rate is usually adjusted for it |

The **natural rate** is the unemployment that remains when there is no cyclical unemployment. It is above zero in a healthy economy.

## What determines employment

Firms hire when the value of what a worker produces covers the wage. Employment therefore rises with demand for output and with productivity, and falls when wages or payroll taxes rise faster than productivity. Wages rarely fall, so when demand drops firms cut jobs and hours first.

Over the long run employment also depends on population, age, immigration, retirement ages, child care, and the generosity of benefits such as [[Employment Insurance|employment insurance]].

> [!example]- Which type of unemployment is each of these? {Example}
> 1. A paper mill closes because readers have moved online, and its workers live far from other employers.
> 2. A car plant lays off a shift because sales fell in a recession.
> 3. An accountant resigns and starts a new job five weeks later.
>
> > [!answer]-
> > - The mill workers are structurally unemployed. Stronger demand in the whole economy would not bring the mill back.
> > - The car workers are cyclically unemployed, and stronger demand would bring their jobs back.
> > - The accountant is frictionally unemployed.

## Link with inflation

In the short run low unemployment tends to come with rising wages and [[Price Inflation|inflation]], and high unemployment with falling inflation. The relation is called the **Phillips curve**. It shifts when expected inflation changes, so holding unemployment below the natural rate leads to inflation that keeps rising.

> [!trap] Dividing by the population
> The unemployment rate divides by the labour force. A person who gives up looking for work leaves the numerator and the denominator, and the rate falls although no one has found a job.
