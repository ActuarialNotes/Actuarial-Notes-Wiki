---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e696fdb4571570a0a4e2a1e69619929a14baec9ff73f7f08210a23dc6ab11b71
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Income Tax Accounting.md
---

**Income Tax Accounting** is the recognition in the [[Financial Statements|financial statements]] of both the tax a firm owes for the current year and the future tax effects of what it has already reported. The two differ because tax law and accounting standards recognize income and expenses at different times. The tax expense for a period is

> $$\text{Tax expense} = \text{Tax payable} + \Delta\text{DTL} - \Delta\text{DTA}$$

- $\text{DTL}$ is the deferred tax liability, the extra tax due later.
- $\text{DTA}$ is the deferred tax asset, the tax to be saved later.
- $\Delta$ is the change over the period.

## Temporary differences

A **temporary difference** is a gap between an item's carrying amount in the accounts and its **tax base**, the amount tax law attributes to it. It reverses over time. For an asset, the deferred tax is

> $$\text{Deferred tax} = t \times (\text{Carrying amount} - \text{Tax base})$$

- $t$ is the tax rate expected to apply when the difference reverses.

| Asset's position | Result | Reason |
| --- | --- | --- |
| Carrying amount above tax base | Deferred tax liability | More was deducted for tax so far, so less is left to deduct |
| Carrying amount below tax base | Deferred tax asset | Less was deducted for tax so far, so more is left to deduct |

Deferred tax balances aren't discounted under US [[GAAP]] or [[IFRS]].

> [!example]- What are the deferred tax and the tax expense in the first two years of this asset's life? {Example}
> An asset costs $\$1{,}200{,}000$. It is depreciated straight line to zero over 10 years in the accounts and over 6 years for tax. The tax rate is $25\%$. Income before tax is $\$500{,}000$ in year 1.
>
> > [!answer]-
> > - Depreciation is $\$120{,}000$ a year in the accounts and $\$200{,}000$ for tax, a gap of $\$80{,}000$ a year.
> > - After year 1 the carrying amount is $\$1{,}080{,}000$ and the tax base $\$1{,}000{,}000$. The DTL is $0.25 \times 80{,}000 = \$20{,}000$.
> > - After year 2 the gap is $\$160{,}000$ and the DTL $\$40{,}000$.
> > - Year 1 taxable income is $500{,}000 - 80{,}000 = \$420{,}000$, so tax payable is $\$105{,}000$.
> > - Year 1 tax expense is $105{,}000 + 20{,}000 = \$125{,}000$, exactly $25\%$ of the income reported.

> [!idea] The idea
> Deferred tax makes the tax expense follow the income in the accounts. The timing of the cash payment changes, but the expense does not.

## Permanent differences and the effective rate

A **permanent difference** never reverses, because one system recognizes the item and the other never does. A goodwill write-down that tax law doesn't recognize is one example. It creates no deferred tax. The effective tax rate is

> $$\text{Effective tax rate} = \frac{\text{Tax expense}}{\text{Income before tax}}$$

Only permanent differences and changes in the tax rate move it away from the statutory rate.

> [!example]- What does a goodwill write-down do to the effective tax rate? {Example}
> The firm above also wrote down $\$40{,}000$ of goodwill in year 1, not deductible for tax. Its income before tax is still $\$500{,}000$ after the write-down.
>
> > [!answer]-
> > - Taxable income is $500{,}000 + 40{,}000 - 80{,}000 = \$460{,}000$, so tax payable is $\$115{,}000$.
> > - The DTL still rises by $\$20{,}000$, because the write-down creates no deferred tax.
> > - Tax expense is $\$135{,}000$ and the effective rate $135{,}000/500{,}000 = 27\%$.

> [!trap] Expecting faster tax depreciation to lower the effective tax rate
> It lowers the tax paid this year. The deferred tax liability adds the same amount back to the expense, so the effective rate stays the same.

## A change in the tax rate

Deferred tax balances are remeasured when the tax rate changes, and the change goes through tax expense. A higher rate raises both assets and liabilities. A firm with a net deferred tax asset therefore reports a gain, and a firm with a net deferred tax liability reports a loss. No cash moves at that point.

> [!example]- What happens if the rate rises to $30\%$ at the end of year 2? {Example}
> - The gap between carrying amount and tax base is $\$160{,}000$.
> - The DTL rises from $0.25 \times 160{,}000 = \$40{,}000$ to $0.30 \times 160{,}000 = \$48{,}000$.
> - Tax expense rises by $\$8{,}000$ in that year, with no change in the tax paid for it.

## Whether a deferred tax asset can be used

A deferred tax asset is worth something only if the firm will have enough taxable profit to use it. Unused tax losses carried forward create one too.

| | US GAAP | IFRS |
| --- | --- | --- |
| Recognition | In full, less a valuation allowance | Only to the extent that use is probable |
| Test | An allowance is needed if it is more likely than not that some of it won't be realized | Probable means more than $50\%$ |
| If prospects improve | The allowance is reduced | The reduction is reversed |

Setting up an allowance raises tax expense. It rests on management's forecast of profit, so it affects [[Earnings Quality|earnings quality]].

## Reading the effect of an event

| Event | Effect on deferred tax |
| --- | --- |
| Asset revalued through profit, taxed only on sale | Temporary difference: deferred tax on the change |
| Longer life in the accounts than for tax | Deferred tax liability |
| Longer life for tax than in the accounts | Deferred tax asset |
| Goodwill written down, with no tax deduction | None: permanent difference |
| Taxable profit now unlikely | Deferred tax asset reduced |

An insurer's reserves work the same way. When tax law allows a smaller reserve than the accounts hold, taxable income is higher than accounting income and a deferred tax asset follows. The Canadian form of this is the [[Future Income Tax Asset|future income tax asset]].

## In an income and cash flow analysis

The tax burden ratio used in return on equity analysis is

> $$\text{Tax burden} = \frac{\text{Net income}}{\text{Income before tax}}$$

It equals one minus the effective tax rate. Cash tax can move the other way from tax expense. A cession to a subsidiary in a lower-tax country, for example, can lower the statutory rate and still raise the cash tax paid if less of the reserve is deductible there. A valuation based on cash flows should use the cash tax.
