---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c3b
  content_hash: sha256:9a3758d770594b980c6471dd20054111a60d293a0c57ef9f4be183c09eff1f99
  sources:
    - "Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary, CAS, chapters 8 and 9, and Part VI, PDF pages 40-41, 53-57 and 303-306, sha256:eee4cf26c25cc24d4802029ecc44bbc9b419f2bfa9d1859e6e808884a0ec04e6 — https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf"
    - "The CPA Journal, Examining the Recognition and Measurement of Financial Assets and Financial Liabilities under ASU 2016-01, June 2022, saved copy of the page, sha256:6dff16c8a9dc2d2c9ee34c7a561aecc3192ec2559b877e93a67f8933167ddfb5 — https://www.cpajournal.com/2022/06/08/examining-the-recognition-and-measurement-of-financial-assets-and-financial-liabilities-under-asu-2016-01/"
    - "Commission Regulation (EU) 2023/1803, consolidated 30 July 2025, IAS 1, and IFRS 17 paras 80 to 87, sha256:2d3008c8d478ce28ab66694063abbaa3db0a7ef80162449a564e08ffad267670 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02023R1803-20250730"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Income Statement.md
---

The **Income Statement** reports an insurer's profit for a period. The statutory version, page 4 of the [[NAIC Annual Statement]], builds net income from three blocks, underwriting, investment and other income, then deducts policyholder dividends and federal income tax. The lower half of the same page is the [[Capital and Surplus]] account.

**Underwriting income** ([[Underwriting Profit]]) is [[Earned Premium|premiums earned]] less losses, LAE and other underwriting expenses incurred, all net of reinsurance:

> $$\text{UW income} = \text{EP} - \text{Losses} - \text{LAE} - \text{UW expenses}$$

- $\text{EP}$ is premiums earned.
- $\text{Losses}$ and $\text{LAE}$ are losses and loss adjustment expenses incurred.
- $\text{UW expenses}$ is other underwriting expenses incurred.

Losses and LAE incurred are **calendar-year** amounts. They include the change during the year in the estimated ultimate losses of earlier years, so an increase in old reserves reduces this year's income.

> [!example]- An insurer earned $\$1{,}000$M and incurred $\$620$M of losses, $\$580$M of them for the current accident year. What are its calendar-year and accident-year loss ratios? {Example}
> - Prior-year development is $620 - 580 = \$40$M of adverse development.
> - The calendar-year loss ratio is $620/1{,}000 = 62.0\%$.
> - The current-accident-year loss ratio is $580/1{,}000 = 58.0\%$.
> - Four points of the reported loss ratio are about business written in earlier years. The income statement alone cannot show that, and [[Schedule P]] Part 2's development by accident year can.

## Net income

Statutory net income is

> $$\begin{aligned} \text{Net income} = {} & \text{UW income} + \text{Net investment gain} \\ & + \text{Other income} - \text{PH dividends} \\ & - \text{Federal income tax} \end{aligned}$$

- $\text{PH dividends}$ is dividends to policyholders.

**Net investment gain** is net investment income earned plus net realised capital gains, the latter shown **net of capital gains tax**. The change in unrealised gains and losses is left out of net income and recorded directly in surplus.

**Other income** includes service charges on payment plans, agents' balances charged off, and write-ins such as a gain on retroactive reinsurance.

**Federal income tax** on the statement is the **current** tax for the year. The change in net deferred tax goes directly to surplus.

> [!example]- What is this insurer's statutory net income, and where does the unrealised gain go? {Example}
> For the year, in $\$$ millions:
>
> | Item | Amount |
> | :--- | ---: |
> | Premiums earned | 1,000 |
> | Losses incurred | 620 |
> | LAE incurred | 110 |
> | Other underwriting expenses | 290 |
> | Net investment income | 90 |
> | Realised capital gains | 19 |
> | Capital gains tax on them | 4 |
> | Finance and service charges | 2 |
> | Policyholder dividends | 7 |
> | Current federal income tax | 12 |
>
> Common stocks also appreciated by $25$ after tax, unrealised.
>
> > [!answer]-
> > - Underwriting income is $1{,}000 - 620 - 110 - 290 = -20$.
> > - Net investment gain is $90 + (19 - 4) = 105$.
> > - Income before dividends and tax is $-20 + 105 + 2 = 87$.
> > - Net income is $87 - 7 - 12 = \$68$M. A $102\%$ combined ratio on earned premium was rescued by investment income.
> > - The $\$25$M unrealised gain bypasses the income statement and is credited directly to surplus in the capital and surplus account.

The [[Loss Ratio|loss]], [[Expense Ratio|expense]] and [[Combined Ratio|combined ratios]] are built from the underwriting lines. The [[Insurance Expense Exhibit]] shows results by line of business.

## Statements of a simple company

A company that is not an insurer reports sales less its costs. The statement, also called the statement of profit or loss or of financial performance, works down in steps:

1. **Gross profit** is sales less the cost of the goods sold.
2. **Operating profit** is gross profit less wages, rent, depreciation and other running costs.
3. **Profit before tax** is operating profit less interest.
4. **Net income** is profit before tax less income tax.

Income and expenses are recorded when they are earned or incurred, not when cash moves ([[Accrual Accounting]]). The three statements then fit together. Net income less dividends goes into retained earnings on the [[Balance Sheet#An ordinary company's balance sheet|statement of financial position]], and the change in cash on the [[Cash Flow Statement|cash flow statement]] explains the movement in the cash balance.

> [!example]- What do the three statements show after this company's first year? {Example}
> In $\$$ thousands, the company:
>
> - issues shares for 100 and borrows 60, both in cash
> - pays 80 for equipment that will last eight years, depreciated evenly
> - buys goods for 90 on credit and pays suppliers 70
> - sells goods that cost 75 for 130, and collects 115
> - pays wages of 25 and interest of 3
> - owes income tax of 5 at year-end and pays a dividend of 4
>
> > [!answer]-
> > - Gross profit is $130 - 75 = 55$, and operating profit is $55 - 25 - 80/8 = 20$.
> > - Profit before tax is $20 - 3 = 17$ and net income is $17 - 5 = 12$.
> > - Cash from operations is $115 - 70 - 25 - 3 = 17$, from investing $-80$ and from financing $100 + 60 - 4 = 156$. Cash ends at 93.
> > - Assets are cash 93, receivables 15, goods in stock 15 and equipment 70, a total of 193.
> > - Liabilities are suppliers 20, tax 5 and the loan 60, a total of 85.
> > - Equity is shares 100 plus retained earnings $12 - 4 = 8$, a total of 108. Liabilities and equity also add to 193.
> > - Net income is 12 and cash rose by 93. The difference is mostly money raised from owners and the lender, which is not income.

## The income statement under GAAP and IFRS

U.S. [[GAAP]] defers the direct cost of acquiring a policy as an asset (DAC) and expenses it as the premium is earned. Statutory accounting expenses it at once. Under GAAP, changes in the fair value of most equity securities go through net income, and those on available-for-sale bonds go through other comprehensive income.

[[IFRS]] 17 reports insurance revenue, which measures the services provided in the period. It shows the insurance service result separately from insurance finance income or expenses.

> [!trap] Putting unrealised gains in statutory net income
> Statutory net income includes realised capital gains, net of capital gains tax, and nothing unrealised. An unrealised gain on common stocks is credited directly to surplus. Under GAAP the same change in fair value is part of net income.

## Sources

- Odomirok et al., [*Financial Reporting Through the Lens of a Property/Casualty Actuary*](https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf), CAS, chapters 8 and 9 for the statutory statement, and Part VI for GAAP.
- *The CPA Journal*, [Examining the Recognition and Measurement of Financial Assets and Financial Liabilities under ASU 2016-01](https://www.cpajournal.com/2022/06/08/examining-the-recognition-and-measurement-of-financial-assets-and-financial-liabilities-under-asu-2016-01/), for equity securities under GAAP.
- IAS 1 and IFRS 17, paragraphs 80 to 87, as adopted in [Commission Regulation (EU) 2023/1803](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02023R1803-20250730).
