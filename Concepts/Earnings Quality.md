---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:1f466b8a90fc2ca4139f1ab847c7351dc9ad9a32623a4e6c60cc4b3b04e2ff8d
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Earnings Quality.md
---

**Earnings Quality** is the degree to which a firm's reported earnings come from activities it can sustain and give an adequate return on its investment. High-quality earnings are a sound basis for forecasts. Low-quality earnings may come from one-off gains, or from accounting choices that move profit from one period to another.

## Reporting quality and earnings quality

Reporting quality concerns the information disclosed. Earnings quality concerns the results themselves. Reporting quality comes first, because earnings can't be assessed from [[Financial Statements|financial statements]] that don't describe them faithfully. A report can be judged on a spectrum, from best to worst:

| Level | Reporting | Earnings |
| --- | --- | --- |
| 1 | Follows [[GAAP\|GAAP]] and is useful for decisions | Sustainable, with an adequate return |
| 2 | Follows GAAP and is useful for decisions | Not sustainable, or an inadequate return |
| 3 | Within GAAP, but the choices are biased | Hard to assess |
| 4 | Biased or incomplete to the point that it departs from GAAP | Can't be relied on |
| 5 | Fabricated | Can't be relied on |

**Aggressive** choices raise the profit or financial position reported now. **Conservative** choices lower it. Both are biases, and both make the results harder to assess. Conservatism has some advantages: it protects parties with less information, lowers the risk of litigation and may defer tax.

## Motives and conditions

Managers may issue low-quality reports to:

1. Meet market expectations or their own forecasts.
2. Raise their pay or protect their careers.
3. Avoid breaching a debt covenant.
4. Mask poor performance.
5. Raise the firm's value before it is sold.

A motive leads to misreporting more easily when there is also an opportunity, such as weak internal controls or an ineffective board, and when managers can rationalize the choice to themselves.

## Techniques

| Technique | Example |
| --- | --- |
| Recognize revenue early | Shipping more to distributors than they need (channel stuffing), or billing for goods still held (bill-and-hold) |
| Defer expenses | Lengthening an asset's useful life |
| Misclassify items | Including the sale of a business line in revenue |
| Overproduce | Spreading fixed overhead over more units, so more of it sits in inventory |
| Present non-GAAP figures | Leaving out recurring costs in an adjusted profit |

The non-GAAP adjustments are chosen by each firm, so they can't be compared across firms or years.

## Depreciation and inventory choices

A permitted method can still move profit between years. **Straight-line depreciation** charges

> $$\text{Annual charge} = \frac{\text{Cost} - \text{Residual value}}{\text{Useful life}}$$

The **double declining balance** method charges twice the straight-line rate on the opening book value, so its charges are high early and low later.

> [!example]- How much does the depreciation method change first-year profit? {Example}
> A machine costs $\$200{,}000$, has a residual value of $\$20{,}000$ and lasts 10 years.
>
> > [!answer]-
> > - The straight-line charge is $(200{,}000 - 20{,}000)/10 = \$18{,}000$.
> > - The double declining balance charge in year 1 is $2 \times 10\% \times 200{,}000 = \$40{,}000$.
> > - Straight-line depreciation reports $\$22{,}000$ more pre-tax profit in year 1.
> > - The total charged over the life is $\$180{,}000$ either way, so the difference reverses later.

When prices are rising, first-in first-out inventory accounting puts the older, lower costs in the cost of goods sold. It therefore reports higher profit than a weighted average cost does.

## Warning signs in the ratios

Earnings that aren't turning into cash are the main sign. One measure is

> $$\text{Cash conversion} = \frac{\text{Cash flow from operations}}{\text{Net income}}$$

A falling ratio suggests profit is being recognized before the cash arrives. For receivables, the measure is

> $$\text{Days sales outstanding} = \frac{\text{Accounts receivable}}{\text{Revenue}/365}$$

A rising figure can mean channel stuffing or fictitious sales. Inventory that grows faster than sales can mean obsolete stock or overproduction.

> [!example]- What do these two years of figures suggest about the firm's earnings? {Example}
> The figures are in $\$$ millions.
>
> | | Year 1 | Year 2 |
> | --- | ---: | ---: |
> | Revenue | 480 | 600 |
> | Accounts receivable | 60 | 100 |
> | Net income | 50 | 60 |
> | Cash flow from operations | 54 | 33 |
>
> > [!answer]-
> > - Days sales outstanding rises from $60/(480/365) = 45.6$ to $100/(600/365) = 60.8$.
> > - Cash conversion falls from $54/50 = 1.08$ to $33/60 = 0.55$.
> > - Revenue grew $25\%$, but customers are paying more slowly and little of the profit has become cash.
> > - The analyst should ask about credit terms, discounts near year end and bill-and-hold sales before relying on the growth.

## Screening models

Altman's **Z-score** screens for bankruptcy:

> $$Z = 1.2\,\frac{\text{NWC}}{\text{TA}} + 1.4\,\frac{\text{RE}}{\text{TA}} + 3.3\,\frac{\text{EBIT}}{\text{TA}} + 0.6\,\frac{\text{MVE}}{\text{BVL}} + 1.0\,\frac{\text{Sales}}{\text{TA}}$$

- $\text{TA}$ is total assets, $\text{NWC}$ net working capital and $\text{RE}$ retained earnings.
- $\text{MVE}$ is the market value of equity and $\text{BVL}$ the book value of liabilities.

A score below $1.81$ signals an elevated probability of bankruptcy.

> [!example]- Does this firm's Z-score signal distress? {Example}
> Total assets are $\$800$ million. Net working capital is $\$60$ million, retained earnings $\$100$ million, EBIT $\$48$ million and sales $\$640$ million. Equity has a market value of $\$200$ million and liabilities a book value of $\$500$ million.
>
> > [!answer]-
> > - The five terms are $0.090$, $0.175$, $0.198$, $0.240$ and $0.800$.
> > - $Z = 1.503$, below $1.81$, so the probability of bankruptcy is elevated.

The **Beneish M-score** screens for earnings manipulation by combining several year-on-year indices. Two of them are

> $$\text{GMI} = \frac{\text{Gross margin}_{t-1}}{\text{Gross margin}_t}$$

> $$\text{SGI} = \frac{\text{Sales}_t}{\text{Sales}_{t-1}}$$

A gross margin index above 1 means margins are shrinking, which gives a motive to manipulate. Fast sales growth adds pressure to keep up appearances. The score is read as a standard [[Normal Distribution|normal]] value, so the probability of manipulation is $\Phi(M)$. Beneish's cut-off is $2.9\%$.

> [!example]- What does an M-score of $-1.60$ say? {Example}
> - The probability of manipulation is $\Phi(-1.60) = 5.5\%$.
> - It is above the $2.9\%$ cut-off, so the firm is flagged for a closer look.

> [!trap] Treating a flag as proof
> A screening model picks out firms to investigate. An honest firm that is growing fast can be flagged, and the disclosures have to be read before concluding that its earnings were manipulated.
