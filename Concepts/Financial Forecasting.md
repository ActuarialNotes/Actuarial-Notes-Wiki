---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b82847cf283b915a199ee3afaecaef84341673f3bccf77424b8cb60d246f14d8
  sources:
    - "OpenStax, Principles of Finance, section 18.1, sha256:b9a8a3c390256282e3881dc7cd1b91a1280986c066aa31f7161df4b584e6af46 — https://openstax.org/books/principles-finance/pages/18-1-the-importance-of-forecasting"
    - "OpenStax, Principles of Finance, section 18.2, sha256:303aef07339f27acbaa16fcf1b19f26f605b5fedd4da5876000ba938908c5c12 — https://openstax.org/books/principles-finance/pages/18-2-forecasting-sales"
    - "OpenStax, Principles of Finance, section 18.3, sha256:1c980c0cea0f0479d436a486c2a984692ad85efa86c224c004b982bbda6b7f4d — https://openstax.org/books/principles-finance/pages/18-3-pro-forma-financials"
    - "OpenStax, Principles of Finance, section 18.4, sha256:394dcf3eaa0f8b5e530f969761f9e589dd841562b137b587c56ee528e522a07e — https://openstax.org/books/principles-finance/pages/18-4-generating-the-complete-forecast"
    - "OpenStax, Principles of Finance, section 18.5, sha256:528f8d004f9c3f6dcdd7ead878959375d1797e4c9f16dffce35bb321e4275a57 — https://openstax.org/books/principles-finance/pages/18-5-forecasting-cash-flow-and-assessing-the-value-of-growth"
    - "IBM, What is a rolling forecast?, sha256:dba01910a6190b5f874103315f55e2f05f3e07ab9bc092d19241d266e0c8719d — https://www.ibm.com/think/topics/rolling-forecast"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Financial Forecasting.md
---

**Financial Forecasting** is the projection of a firm's income, [[Balance Sheet|balance sheet]] and cash flows over a future period, given its plans and its past results. A budget says what the firm intends to spend and earn. A forecast says what it now expects to happen.

A forecast is built in this order:

1. **Sales.** Start from recent history and its trend, and adjust for seasons and for known changes. Most other lines follow from sales.
2. **Costs.** Project **variable costs** as a percentage of sales. Project **fixed costs** on their own, since they don't move with sales.
3. **Income.** Subtract the costs and tax from sales.
4. **Balance sheet.** Set receivables and payables from the firm's credit terms, and add retained earnings to equity.
5. **Cash.** Add the cash received to the opening balance and subtract the cash paid.
6. **Financing.** Compare the closing cash with the minimum the firm wants to hold. The shortfall is what it must raise.

The projected statements are called **pro forma** statements.

> [!example]- How much does net income grow if sales grow 8%? {Example}
> Last year a firm had sales of $\$500$ million, variable costs of $\$300$ million and fixed costs of $\$120$ million. It pays tax at $25\%$.
>
> > [!answer]-
> > - Last year's net income was $(500 - 300 - 120)(0.75) = \$60$ million.
> > - Forecast sales are $500(1.08) = \$540$ million.
> > - Variable costs stay at $60\%$ of sales, which is $\$324$ million.
> > - Fixed costs stay at $\$120$ million.
> > - Forecast net income is $(540 - 324 - 120)(0.75) = \$72$ million, so it grows $20\%$.

## Forecasting the financing a plan needs

A profitable plan can run out of cash. Fast growth pays for tomorrow's sales before today's customers have paid, so the cash forecast is made separately from the income forecast.

> [!example]- How much must this growing firm borrow, although every quarter is profitable? {Example}
> Sales were $\$100$ million last quarter and are forecast at $\$140$ million and $\$196$ million in the next two. Costs are $90\%$ of sales and are paid in the quarter. Customers pay one quarter late. The firm has $\$50$ million of cash and wants to hold at least $\$20$ million.
>
> > [!answer]-
> > - The profits are $\$14$ million and $\$19.6$ million.
> > - In the first quarter it receives $\$100$ million and pays $\$126$ million, so cash falls to $\$24$ million.
> > - In the second it receives $\$140$ million and pays $\$176.4$ million, so cash falls to $-\$12.4$ million.
> > - It must borrow $20 + 12.4 = \$32.4$ million by the end of the second quarter.
> > - Seeing this now, it can arrange the loan, shorten its credit terms or slow its growth.

## Choosing the horizon

A one-year forecast, month by month, supports day-to-day decisions. A **rolling forecast** adds a new month as each one ends, so it always looks the same distance ahead. Forecasts become less accurate the further ahead they look. A forecast beyond a year supports strategic choices, such as [[Capital Budgeting|which projects to fund]].

One set of numbers hides the uncertainty. **Sensitivity analysis** changes one assumption at a time, and [[Scenario Analysis|scenario analysis]] changes several together to describe a consistent future.

## Forecasts, value and progress

A forecast shows whether a strategic plan can be funded and whether it earns more than the [[Cost of Capital|cost of capital]]. It is also the yardstick for [[Strategic Budgeting#Tracking progress|tracking progress]]. When actual results differ from it, management decides whether the plan is being carried out badly or its assumptions were wrong.

> [!trap] Growing every cost in line with sales
> Only variable costs move in proportion to sales. Scaling fixed costs too would understate the profit from growth, and understate the loss when sales fall.
