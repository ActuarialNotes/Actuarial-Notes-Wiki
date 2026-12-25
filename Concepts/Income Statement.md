---
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:a8f9e6ca90163b373b72f5c2653a2f7c8944061c019dbcb17d28c7692dc221f9
  sources: []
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

Losses incurred are **calendar-year** amounts: the current accident year's losses *plus* development on prior years' reserves. A reserve strengthening therefore lands entirely in the year it is recognised.

> [!example]- An insurer earned $\$1{,}000$M and incurred $\$620$M of losses, $\$580$M of them for the current accident year. What are its calendar-year and accident-year loss ratios? {Example}
> - Prior-year development is $620 - 580 = \$40$M of adverse development.
> - The calendar-year loss ratio is $620/1{,}000 = 62.0\%$.
> - The current-accident-year loss ratio is $580/1{,}000 = 58.0\%$.
> - Four points of the reported loss ratio are about business written in earlier years. The income statement alone cannot show that, and [[Schedule P]] Part 2's development by accident year can.
> - A reader judging current pricing should use the accident-year figure, and one judging reserve adequacy should ask why the prior years moved.

## Net income

Statutory net income is

> $$\begin{aligned} \text{Net income} = {} & \text{UW income} + \text{Net investment gain} \\ & + \text{Other income} - \text{PH dividends} \\ & - \text{Federal income tax} \end{aligned}$$

- $\text{PH dividends}$ is dividends to policyholders.

**Net investment gain** is net investment income earned plus net realised capital gains, the latter shown **net of capital gains tax**. Unrealised gains and losses never pass through statutory income. They go straight to surplus.

**Other income** collects finance and service charges, agents' balances charged off, and write-ins such as a retroactive reinsurance gain.

**Federal income tax** on the statement is **current** tax only. The change in deferred tax is a direct entry to surplus.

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

The ratios built on the income statement, the [[Loss Ratio|loss]], [[Expense Ratio|expense]] and [[Combined Ratio|combined ratios]] and the operating ratio, are the core [[Key Financial Measures]]. The [[Insurance Expense Exhibit]] allocates the same income by line of business.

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

[[GAAP]] amortises acquisition costs through DAC instead of expensing them. It runs fair-value changes on equity securities through net income and unrealised gains on available-for-sale bonds through other comprehensive income, and it includes deferred tax in tax expense. [[IFRS]] 17 replaces premium with insurance revenue and separates the insurance service result from insurance finance income or expense.

> [!trap] Putting unrealised gains in statutory net income
> Statutory net income includes realised capital gains, net of capital gains tax, and nothing unrealised. An unrealised gain on common stocks is credited directly to surplus. Under GAAP the same fair-value change on equity securities does run through net income.
