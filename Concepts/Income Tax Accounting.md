---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8792f731033aead381bdd03ccef1219b41b2615c9f709d2b3eaf0ea967882397
  sources:
    - "IAS 12 Income Taxes (2026 issued standards), paras 5-24, 34, 38, 41, 46-47, 53, 58, 60, 86 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias12.html (sha256 190d69edc7b9f090e6c05fc28b34345d86f30543d7cac0eddfbdc7d2bdeeb19b)"
    - "Dechow and Schrand, Earnings Quality (CFA Institute Research Foundation, 2004), PDF p. 112 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2004/rf-v2004-n3-3927-pdf.pdf (sha256 82a3f208a6a3d556705e98b8b6fb09b3a17cabd8d3423b609586c072e3d61302)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Income Tax Accounting.md
---

**Income Tax Accounting** is the recording of a company's income taxes in its financial statements, including the future tax effects of items that the accounts and the tax return treat differently. The tax expense for a period is

> $$\text{Tax expense} = \text{Current tax} + \text{Deferred tax}$$

- **Current tax** is the tax payable on the taxable profit of the period under the tax law.
- **Deferred tax** is the change in the period in deferred tax assets and liabilities.

A deferred tax balance comes from a temporary difference, which is the gap between an asset's or liability's carrying amount in the accounts and its tax base. For an asset it is

> $$\text{Deferred tax liability} = \tau \times (\text{Carrying amount} - \text{Tax base})$$

- $\tau$ is the tax rate expected when the difference reverses, taken from law enacted or substantively enacted by the reporting date.
- The **tax base** of an asset is the amount still deductible for tax.

> [!example]- What are the current tax, deferred tax and tax expense? {Example}
> A company buys equipment for $\$1{,}200$. The accounts depreciate it by $\$300$ a year and the tax rules allow $\$600$ in the first year. Profit before tax is $\$1{,}000$ and the tax rate is 25%.
>
> > [!answer]-
> > - Taxable profit is $1{,}000 + 300 - 600 = \$700$, so current tax is $\$175$.
> > - The carrying amount is $\$900$ and the tax base is $\$600$.
> > - The deferred tax liability is $0.25 \times (900 - 600) = \$75$, all of it new this year.
> > - Tax expense is $175 + 75 = \$250$, which is 25% of profit before tax.
> > - Without deferred tax, the accounts would show a tax rate of 17.5% this year and higher rates later.

## Deferred tax assets

A deferred tax asset arises when the difference will lower future tax. Common sources are an expense booked now and deductible when paid, such as a pension liability, and tax losses carried forward. Under [[IFRS|IFRS]] (IAS 12) the asset is recognized only to the extent that future taxable profit to use it is probable. U.S. [[GAAP|GAAP]] records the asset and reduces it by a valuation allowance where needed. Under IAS 12, deferred tax balances are not discounted.

## Effective tax rate

The effective tax rate is tax expense divided by accounting profit before tax. Temporary differences do not move it, because the deferred tax offsets the current tax. It moves for:

- **Items never taxed or never deducted**, such as fines.
- **A change in the tax rate**, which remeasures existing deferred tax balances.
- **A changed view of whether a deferred tax asset will be used.**

> [!example]- What does a rise in the tax rate do to this year's earnings? {Example}
> The company above ends the year with its $\$300$ temporary difference, and a rate of 28% for later years is enacted just before year-end.
>
> - The deferred tax liability becomes $0.28 \times 300 = \$84$ instead of $\$75$.
> - The extra $\$9$ is charged to tax expense this year, which rises to $\$259$.
> - The effective tax rate is 25.9%, although no more tax is due for the year.

## Effect of accounting policies

A policy choice changes the carrying amount and leaves the tax base alone, so it changes deferred tax and not the tax paid. A longer useful life for equipment raises profit and the deferred tax liability together.

Tax on an item recorded outside profit or loss, in [[Comprehensive Income|other comprehensive income]] or equity, is recorded there too.

## Foreign exchange

If a company computes taxable profit in a currency other than its functional currency, exchange rate changes move the tax base of its non-monetary assets. IAS 12 records the resulting deferred tax in profit or loss, so a currency movement can change tax expense with no change in the tax paid. A parent also has a temporary difference on a foreign subsidiary when the investment's carrying amount moves away from its tax cost, for example through undistributed profits ([[Foreign Currency Translation]]). It records no deferred tax on that difference while it controls when the difference reverses and does not expect that to happen in the foreseeable future.

> [!trap] Treating a deferred tax liability as tax now owed
> The tax authority has no claim to it at the reporting date. It is an estimate of tax on differences expected to reverse, and it is remeasured when the rate changes.
