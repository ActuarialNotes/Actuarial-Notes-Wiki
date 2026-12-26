---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c3b
  content_hash: sha256:56e10078fc949c8d9848be02c1e9e9bba5ed07a090cb3e44f750792f3444b2b0
  sources:
    - "Statistics Canada, The Daily, 27 November 2026, Table 2 (seasonally adjusted), sha256:319660a2a3cfd933f4b2e77b9efbe8737e821359dcffaf89fd2a8a21d7f0bdba — https://www150.statcan.gc.ca/n1/daily-quotidien/261127/t002a-eng.htm"
    - "Reserve Bank of Australia, Explainer: The Balance of Payments, sha256:cae242b4fae6228d31695b7964f846e92c3a8a24345cf6637e6f2dce14699e5b — https://www.rba.gov.au/education/resources/explainers/the-balance-of-payments.html"
    - "Reserve Bank of Australia, Bulletin, March 2022, The Significant Shift in Australia's Balance of Payments, saving-investment identity, sha256:965aa893832319c83e539eaa5c197e7843f5d01da0199fdb2145c939d75870cf — https://www.rba.gov.au/publications/bulletin/2022/mar/the-significant-shift-in-australias-balance-of-payments.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Balance of Payments.md
---

The **Balance of Payments** is a record of all economic transactions between a country's residents and the rest of the world over a period. It has three accounts:

| Account | What it records |
| :--- | :--- |
| Current account | Trade in goods and services, pay and investment income, and current transfers such as money sent to relatives |
| Capital account | Capital transfers and trade in non-produced, non-financial assets, usually small |
| Financial account | Purchases and sales of financial assets: direct investment, shares, bonds, loans and deposits |

A country that spends more abroad than it earns must pay for the difference by borrowing or by selling assets. The accounts are therefore linked by

> $$\text{Current account} + \text{Capital account} = \text{Net lending to other countries}$$

In practice the two sides come from different data, and an item for errors and omissions closes the gap.

> [!example]- What made up Canada's current account in the third quarter of 2026? {Example}
> Statistics Canada reported, seasonally adjusted, exports and imports of goods of $\$232.3$ billion and $\$221.6$ billion, a services deficit of $\$1.0$ billion, an investment income deficit of $\$1.8$ billion and a current account surplus of $\$4.5$ billion.
>
> - The goods surplus was $232.3 - 221.6 = \$10.7$ billion.
> - The items given add to $10.7 - 1.0 - 1.8 = \$7.9$ billion.
> - The other items, pay earned across the border and current transfers, were therefore about $-\$3.4$ billion.
> - With a surplus, Canada was a net lender to the rest of the world, before the small capital account and errors.

## Link with saving and investment

A country that invests more than it saves must bring in the rest from abroad. The current account balance is

> $$CA = S - I$$

- $S$ is national saving, by households, firms and government.
- $I$ is investment at home.

A larger government deficit lowers national saving. Unless private saving rises or investment falls, the current account moves towards a deficit.

> [!example]- What happens to the current account when the government borrows more? {Example}
> National saving is 23% of GDP and investment is 24%. The government deficit rises by 2% of GDP. Private saving rises by 0.5% of GDP and investment falls by 0.7%.
>
> - The balance starts at $23 - 24 = -1\%$ of GDP.
> - Saving becomes $23 - 2 + 0.5 = 21.5\%$ and investment $23.3\%$.
> - The balance is now $-1.8\%$ of GDP, so 0.8 points of the new deficit are financed from abroad.

## Reading a deficit

A current account deficit is not always a problem. A growing country can borrow abroad to build mines or factories that later pay the interest. Borrowing for consumption adds no income to repay it. A long run of deficits raises what is owed to foreigners and the income paid to them, and lenders may stop suddenly.

With a floating [[Exchange Rate|exchange rate]], a deficit that investors won't finance pushes the currency down. Exports then become cheaper and imports dearer, and the deficit narrows. With a fixed rate the central bank has to spend reserves instead.

> [!trap] Treating a trade deficit as the whole current account
> A country can have a surplus on goods and services and still have a current account deficit, if it pays more investment income abroad than it receives.
