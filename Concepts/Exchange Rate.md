---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:aa87db7f00fc10a9b87cb7f6df88c8719c5225e90e918d393e873d46c9abd50c
  sources:
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 5.14, sha256:4290aed79331c1a754bfd27c6b271ea21016b6d43581316b6d7aed417a325c23 — https://books.core-econ.org/the-economy/macroeconomics/05-macroeconomic-policy-14-exchange-rate.html"
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 7.2, sha256:640fe9eb68839cadeb74c389c8833cfc43b848d1db9aa75f59bf7de9d99c3c6f — https://books.core-econ.org/the-economy/macroeconomics/07-macroeconomic-policy-global-economy-02-exchange-rate-regimes-monetary-policy-inflation.html"
    - "Reserve Bank of Australia, Explainer: Drivers of the Australian Dollar Exchange Rate, sha256:c95bd17ec7b6a87e4319c67e48aad9bbc0bea0c0bd8fca4014dfcbb5c891be24 — https://www.rba.gov.au/education/resources/explainers/drivers-of-the-aud-exchange-rate.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Exchange Rate.md
---

An **Exchange Rate** is the price of one country's currency in units of another's. Here $S$ is the number of domestic units paid for one unit of foreign currency, so a fall in $S$ means that the domestic currency has **appreciated**, and a rise means that it has **depreciated**. How currencies are quoted and traded, and the parity relations between spot and forward rates, are in [[Foreign Exchange Market]].

The **real exchange rate** compares the price of the same goods in the two countries. It is

> $$q = \frac{S \times P_f}{P}$$

- $P_f$ and $P$ are the foreign and domestic price levels.

A higher $q$ makes domestic goods cheaper relative to foreign ones, which helps exporters.

> [!example]- Did this country's exports become more competitive? {Example}
> The rate goes from 1.30 to 1.35 domestic units per foreign unit over a year. Prices rise 5% at home and 2% abroad.
>
> - The price of foreign currency rose by $1.35/1.30 - 1 = 3.8\%$.
> - The real rate changed by $\dfrac{1.35 \times 1.02}{1.30 \times 1.05} - 1 = 0.9\%$, so exports became slightly more competitive.
> - Higher inflation at home cancelled most of the gain.

## What moves the rate

A floating rate is set by [[Supply and Demand|supply and demand]] for the currency.

| Change at home, relative to other countries | Usual effect on the domestic currency |
| :--- | :--- |
| Higher interest rates | Rises, as investors move money in |
| Higher inflation | Falls over time, by [[Foreign Exchange Market#Purchasing power parity\|purchasing power parity]] |
| Stronger demand for its exports, or higher prices for them | Rises |
| Faster growth | Either way: imports rise, but so does investment from abroad |
| Political risk or doubt about public debt | Falls |
| An expected fall | Falls now, as holders sell first |

Expectations make the rate move quickly and often away from its long-run value.

> [!example]- What happens to the Canadian dollar in each case? {Example}
> 1. The Bank of Canada raises its rate by more than markets expected.
> 2. The price of oil, a major Canadian export, falls sharply.
> 3. Inflation stays 2 points a year above U.S. inflation for ten years.
>
> > [!answer]-
> > - It tends to rise in the first case, because Canadian deposits and bonds now pay more.
> > - It tends to fall in the second, because foreign buyers need fewer Canadian dollars.
> > - It tends to fall in the third, by about 2% a year over the long run, which keeps relative prices level.

## Floating and fixed rates

| Regime | How it works | Advantage | Cost |
| :--- | :--- | :--- | :--- |
| Floating | The market sets the rate | The country can use [[Monetary Policy\|monetary policy]] for its own economy, and the rate absorbs shocks | Uncertainty for trade and investment |
| Fixed | The central bank buys and sells reserves to hold a rate | Certainty for trade, and a check on inflation | Interest rates must follow the other country's, and reserves can run out |
| Common currency | Several countries share one | No exchange cost or risk inside the area | No separate interest rate or exchange rate |

Canada's dollar floats.

## Effect on the economy and on firms

A depreciation makes exports cheaper abroad and imports dearer at home. Output and employment tend to rise, and so does [[Price Inflation|inflation]]. It also raises the burden of debt owed in foreign currency.

> [!example]- How much of its profit does this exporter lose when the currency appreciates? {Example}
> A Canadian firm sells for 10 million U.S. dollars a year and has costs of $\$11.0$ million Canadian. The rate falls from 1.35 to 1.30 Canadian dollars per U.S. dollar.
>
> - Revenue falls from $\$13.5$ million to $\$13.0$ million.
> - Profit falls from $\$2.5$ million to $\$2.0$ million, a drop of 20% from a move of 3.7%.
> - The firm can hedge with a [[Currency Derivative|currency derivative]], move some costs into U.S. dollars or raise its price.

> [!trap] Reading a higher quote as a stronger currency
> A move from 1.30 to 1.35 Canadian dollars per U.S. dollar means the Canadian dollar has weakened. Check which currency is being priced.
