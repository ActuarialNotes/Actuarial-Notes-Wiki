---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:5697692443429314b39a567eb9da95c2720be13eb51311e86f550e2455b41420
  sources:
    - "Statistics Canada, The Daily, Consumer Price Index, November 2026, sha256:bb9d2050b6394c1d5a6fe1b12976b15b1d88c560dd2b179871cc8cf7d26cb9d7 — https://www150.statcan.gc.ca/n1/daily-quotidien/261214/dq261214a-eng.htm"
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 4.2, sha256:a2dcd1f40f4428ac7e2b5dd712f616fa5e1175b95bf6483d7ec3f75e10db17dc — https://books.core-econ.org/the-economy/macroeconomics/04-inflation-and-employment-02-measuring-the-economy-inflation.html"
    - "Reserve Bank of Australia, Explainer: Causes of Inflation, sha256:8a7655bbb369bd8fa7f819b387c95a4239c41c86ac7e4430fe58569b71a10d9f — https://www.rba.gov.au/education/resources/explainers/causes-of-inflation.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Price Inflation.md
---

**Price Inflation** is a sustained rise in the general level of prices, so that a unit of money buys less. It is measured by the change in a price index, usually over 12 months:

> $$\pi = \frac{P_1}{P_0} - 1$$

- $P_0$ and $P_1$ are the index a year ago and now.

Canada's main index is the **Consumer Price Index** (CPI), the cost of a basket of goods and services that households buy, with each item weighted by its share of spending. The rise in an insurer's claim costs is a different measure ([[Inflation]]). A fall in the general price level is **deflation**.

> [!example]- What is the inflation rate, and what causes most of it? {Example}
> A basket has three parts. Over a year their prices change as follows:
>
> | Part | Weight | Change |
> | :--- | ---: | ---: |
> | Housing | 30% | 1.4% |
> | Transport | 17% | 5.5% |
> | Everything else | 53% | 2.0% |
>
> - Housing adds $0.30 \times 1.4 = 0.42$ points, transport $0.17 \times 5.5 = 0.94$ and the rest $0.53 \times 2.0 = 1.06$.
> - Inflation is $0.42 + 0.94 + 1.06 = 2.4\%$.
> - Transport is 17% of the basket and causes 39% of the rise.

In November 2026 the CPI was 2.4% higher than a year before, down from 3.1% in October. Without gasoline it was up 2.0%. Central banks also follow measures that leave out the most volatile prices, called **core** inflation, to see the trend.

## Causes

| Cause | How it works |
| :--- | :--- |
| Demand | Spending grows faster than output, from strong confidence, a budget deficit or low interest rates |
| Cost | The price of an input such as oil rises, wages rise faster than productivity, or a weaker currency makes imports dearer |
| Expectations | People who expect inflation ask for higher wages and set higher prices, and so bring it about |
| Money | Over long periods, [[Money\|money]] that grows faster than output raises prices |

> [!example]- Which cause is at work, and what can the central bank do? {Example}
> A country's inflation rises from 2% to 5% after its currency falls 20% and world oil prices double. Unemployment is rising.
>
> - The cause is cost, since demand is weak.
> - A higher interest rate supports the currency and holds down expectations, but it also raises unemployment.
> - If the rise in oil prices is a single jump, its direct effect drops out of the 12-month rate after a year, so the central bank may accept a period above target.

## Effects

- **Lenders and savers** with fixed interest lose from inflation that they didn't expect, and borrowers gain.
- **Fixed incomes**, such as a pension without indexation, buy less each year.
- **Taxes** rise in real terms when brackets are not indexed or when nominal interest and gains are taxed.
- **Decisions** become harder, because changes in relative prices are difficult to see. This is worse when inflation is high and varies.

Falling prices do harm as well. Buyers wait, and the real burden of debt grows. Many central banks therefore aim for low positive inflation, 2% in Canada ([[Monetary Policy]]).

> [!example]- How much does a pension of $\$30{,}000$ with no indexation lose over 20 years? {Example}
> - At 2% inflation its real value is $30{,}000/1.02^{20} = \$20{,}189$, a loss of 33%.
> - At 4% it is $30{,}000/1.04^{20} = \$13{,}692$, a loss of 54%.

> [!trap] Reading lower inflation as lower prices
> When inflation falls from 3.1% to 2.4% prices are still rising, only more slowly. Prices fall when the rate is negative.
