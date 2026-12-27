---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:88ba813515e199d587f5799214a1c2a94517d1aa8c210d36b73b2f6d4237fb8c
  sources:
    - "OpenStax: 6-1-ratios-condensing-information-into-smaller-pieces, whole page — https://openstax.org/books/principles-finance/pages/6-1-ratios-condensing-information-into-smaller-pieces (sha256 dd2b7f60822d1e54e7023515e88977723e14795db6ada11f0a621e833b9d44a8)"
    - "OpenStax: 6-2-operating-efficiency-ratios, whole page — https://openstax.org/books/principles-finance/pages/6-2-operating-efficiency-ratios (sha256 ac0d07b056e9e5a0900ab484794c7687b646f324bb9a9e2134c095cefb327834)"
    - "OpenStax: 6-3-liquidity-ratios, whole page — https://openstax.org/books/principles-finance/pages/6-3-liquidity-ratios (sha256 b8be76f654fbfe43c892b98bfbe16ff6ffb63a5ba86a729d0b39e3950a5afb32)"
    - "OpenStax: 6-4-solvency-ratios, whole page — https://openstax.org/books/principles-finance/pages/6-4-solvency-ratios (sha256 b9daceee644b98c2d83f586c372d0131a55e07e4fc01db158809f3be56a60b09)"
    - "OpenStax: 6-5-market-value-ratios, whole page — https://openstax.org/books/principles-finance/pages/6-5-market-value-ratios (sha256 5932da00d0ec5d083524deeece0e27eb2dfbaba24e863cdd86e78b4616b297c3)"
    - "OpenStax: 6-6-profitability-ratios-and-the-dupont-method, whole page — https://openstax.org/books/principles-finance/pages/6-6-profitability-ratios-and-the-dupont-method (sha256 71b3c6b6c0a6ef43c783a5f2f3dc1708b0a4a222f82f2ba56e1fc66524cf939f)"
    - "Thompson, Financial Management (Thompson Rivers University), Module 7, 7.4 — https://financialmanagement.pressbooks.tru.ca/chapter/module-7-business-valuation/ (sha256 dca99574ece2c0774e4598287c19d111bbbeaaacce6dcbfcea9c1176bd63c723)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Financial Ratio.md
---

A **Financial Ratio** is one figure from a company's financial statements divided by another, used to compare performance and strength over time or between companies of different sizes. Each group answers one question:

| Group | Question | Ratios |
| :--- | :--- | :--- |
| Liquidity | Can it pay its bills this year? | Current, quick |
| Solvency | Can it carry its debt? | Debt to equity, interest cover |
| Efficiency | How hard do its assets work? | Asset turnover, receivables turnover |
| Profitability | How much does it earn? | Profit margin, return on assets, [[Return on Equity\|return on equity]] |
| Market value | What do investors pay for it? | Earnings per share, price to earnings |

Insurers have their own measures, listed under [[Basic Insurance Ratios]].

The examples below all use this company, with amounts in millions:

| Item | Amount | Item | Amount |
| :--- | ---: | :--- | ---: |
| Sales | $\$900$ | Cash | $\$60$ |
| Operating profit | $\$120$ | Receivables | $\$90$ |
| Interest | $\$30$ | Inventory | $\$120$ |
| Net income | $\$67.5$ | Total assets | $\$800$ |
| Shares | 50 | Current liabilities | $\$180$ |
| Share price | $\$18$ | Long-term debt | $\$300$ |

Equity is $800 - 180 - 300 = \$320$ million. Year-end balances are used throughout; averages of the opening and closing balances are better where both are known.

## Liquidity and solvency

> $$\text{Current ratio} = \frac{\text{Current assets}}{\text{Current liabilities}} \qquad \text{Quick ratio} = \frac{\text{Cash} + \text{Receivables}}{\text{Current liabilities}}$$

The quick ratio leaves out inventory, which must be sold before it brings in cash. Short-term investments count with cash. For debt,

> $$\text{Debt to equity} = \frac{\text{Total liabilities}}{\text{Equity}} \qquad \text{Interest cover} = \frac{\text{Operating profit}}{\text{Interest}}$$

> [!example]- Is this company able to meet its obligations? {Example}
> - The current ratio is $270/180 = 1.5$ and the quick ratio is $150/180 = 0.83$.
> - Bills due within a year exceed cash and receivables, so payment depends on selling some inventory.
> - Debt to equity is $480/320 = 1.5$, so lenders and suppliers provide $\$1.50$ for each dollar of equity.
> - Interest cover is $120/30 = 4.0$. Operating profit could fall by 75% before it failed to cover interest.

## Efficiency and profitability

Return on equity splits into three parts, known as the DuPont identity:

> $$\text{ROE} = \frac{\text{Net income}}{\text{Sales}} \times \frac{\text{Sales}}{\text{Assets}} \times \frac{\text{Assets}}{\text{Equity}}$$

The parts are the profit margin, the asset turnover and the leverage.

> [!example]- Where does this company's return on equity come from? {Example}
> - The profit margin is $67.5/900 = 7.5\%$.
> - The asset turnover is $900/800 = 1.125$ times.
> - The leverage is $800/320 = 2.5$ times.
> - ROE is $0.075 \times 1.125 \times 2.5 = 21.1\%$, against a return on assets of $8.4\%$.
> - Much of the return comes from leverage, which also raises risk.

## Market value

> $$\text{EPS} = \frac{\text{Net income} - \text{Preferred dividends}}{\text{Common shares}} \qquad \text{P/E} = \frac{\text{Share price}}{\text{EPS}}$$

Here earnings per share are $67.5/50 = \$1.35$ and the price is $18/1.35 = 13.3$ times earnings. Other things equal, faster expected growth raises the multiple and higher risk lowers it. EPS can also rise because the company bought back shares.

## Interpreting ratios

A ratio means little alone. It is compared with the company's own past, with its industry and with other ratios. A high current ratio beside slow receivables turnover may show unsold goods and unpaid invoices, for example. Accounting policies and one-off items also move ratios without any change in the underlying business ([[Earnings Quality]]).

> [!trap] Reading a high ratio as always good
> A very high current ratio can mean idle cash or slow stock, and a high ROE can come from heavy debt.
