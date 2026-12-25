---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:7db59d6c47e710becb24318029f395bb60973272ab5741bc0e6668add979d575
  sources:
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 3.6, sha256:230abb9c11e3d9aeccc48cc9aaeea9badb99a02691ee2da61af719f8cd7ccc14 — https://books.core-econ.org/the-economy/macroeconomics/03-aggregate-demand-06-introducing-multiplier-model.html"
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 3.8, sha256:97064e74a736d908de4f8790306b427663bf36a55b5d1aac9b097cf40dae7a6e — https://books.core-econ.org/the-economy/macroeconomics/03-aggregate-demand-08-government-net-exports.html"
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 5.7, sha256:b5cbea0d71054a0e62ed7bbc82b87183cf53fbe041cbe9b3eb5f4e617cba8dc7 — https://books.core-econ.org/the-economy/macroeconomics/05-macroeconomic-policy-07-multiplier-and-fiscal-policy.html"
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 5.8, sha256:e1b37435a212f88dd884593f5305a74ef83fd8b2013a8e90324ab0efab4957d1 — https://books.core-econ.org/the-economy/macroeconomics/05-macroeconomic-policy-08-government-austerity.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Fiscal Policy.md
---

**Fiscal Policy** is the use of government spending and taxes to influence total demand, output and employment. It is **expansionary** when spending rises or taxes fall, and **contractionary** when spending falls or taxes rise. The government and legislature decide it, while the central bank decides [[Monetary Policy|monetary policy]].

A dollar of new spending becomes income for someone, who spends part of it again. The change in output is the first change in spending times the **multiplier**, which is

> $$\text{Multiplier} = \frac{1}{1 - c(1 - t) + m}$$

- $c$ is the share of an extra dollar of after-tax income that households spend.
- $t$ is the tax rate on extra income.
- $m$ is the share of an extra dollar of income that is spent on imports.

Saving, taxes and imports take money out at each round, so each of them lowers the multiplier.

> [!example]- How much does output rise if this government spends $\$6$ billion more, or cuts taxes by $\$6$ billion? {Example}
> Households spend 80% of extra after-tax income, the tax rate is 25% and 20% of extra income goes on imports. Prices and interest rates don't change.
>
> > [!answer]-
> > - The multiplier is $1/(1 - 0.8(0.75) + 0.2) = 1/0.6 = 1.67$.
> > - The spending raises output by $1.67 \times 6 = \$10$ billion.
> > - Households spend only 80% of a tax cut, so its first round is $\$4.8$ billion and output rises by $\$8$ billion.

## Automatic stabilizers

Some of the effect needs no decision. In a recession income tax receipts fall and [[Employment Insurance|employment insurance]] payments rise, which supports household spending. In a boom both reverse. A deficit therefore grows in a recession even when policy hasn't changed, and it has to be adjusted for the state of the economy before it is read as a policy choice.

## Limits

- **Crowding out:** government borrowing can raise interest rates and reduce private investment. Higher rates can also raise the [[Exchange Rate|value of the currency]] and reduce exports.
- **Lags:** it takes time to see a recession, pass a budget and spend the money. The effect can arrive after the recovery.
- **Capacity:** when the economy already produces all it can, extra demand raises prices and not output.
- **Debt:** repeated deficits add to [[Public Finance|public debt]] and its interest.
- **Expectations:** households may save a tax cut that they expect to be reversed.

## Effect on financial markets

A larger deficit means more government bonds to sell, which tends to lower their prices and raise yields. Shares can gain from stronger demand and lose from higher yields and taxes, so the overall effect depends on which is larger. Higher yields can draw in foreign investors and strengthen the currency. Doubts about repayment raise yields too, but the currency falls.

## How policy affects businesses

| Policy | Effects on a business |
| :--- | :--- |
| Higher government spending | Direct sales to government, stronger demand elsewhere, more competition for workers |
| Lower personal taxes | Higher consumer spending |
| Lower corporate tax or faster tax depreciation | A higher after-tax return, so more projects are worth doing |
| Higher interest rates | Dearer loans, weaker demand for homes, cars and equipment, a higher [[Cost of Capital\|cost of capital]] |
| A stronger currency after rates rise | Cheaper imported inputs, lower revenue for exporters |
| Tariffs and trade agreements | Protection at home, access or barriers abroad |

The effect varies by business. High interest rates hurt a builder more than a grocer, and a life insurer may gain from them, since it earns more on new investments.

> [!example]- How would these policies affect each business? {Example}
> The central bank raises rates by one percentage point and the government raises spending on roads. The businesses are a home builder, a road contractor and an exporter with its costs in Canadian dollars.
>
> > [!answer]-
> > - The home builder faces dearer mortgages for its buyers and dearer loans for its land, so sales and margins fall.
> > - The road contractor gains orders from the government. Its loans cost more, and it must compete for workers.
> > - The exporter loses if the higher rates strengthen the Canadian dollar, because its foreign sales convert into fewer Canadian dollars.

> [!trap] Counting transfers as government purchases
> A pension or benefit payment enters GDP only when the recipient spends it. Its multiplier is therefore smaller than that of the same amount of government purchases.
