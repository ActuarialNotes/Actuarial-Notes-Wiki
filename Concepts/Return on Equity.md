---
aliases: ["ROE"]
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:8ef6af61f2f0701eb7dee5490ca8bae66a7c9e7d7a635ad66059651e26699b1d
  sources:
    - "Smith, pricing in a return-on-equity environment, SOA monograph (1999), pp. 82-88, sha256:41440ace2fac8d5cd2dfbce729ed92a70de189d59a479f4fcb3fe521e7cae87a — https://www.soa.org/globalassets/assets/library/monographs/50th-anniversary/product-development-section/1999/january/m-as99-3-04.pdf"
    - "Smith, ROE monograph, SOA 50th anniversary (1999), Tables 2, 3 and 5, pp. 82-88 — https://www.soa.org/globalassets/assets/library/monographs/50th-anniversary/product-development-section/1999/january/m-as99-3-04.pdf (sha256 41440ace2fac8d5cd2dfbce729ed92a70de189d59a479f4fcb3fe521e7cae87a)"
    - "KPMG handbook, Long-duration contracts (2026), PDF pp. 12 and 160, ASC 944-30-35-3A — https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/long-duration-contracts-targeted-improvements-handbook.pdf (sha256 82d8f0c5557bd580d5b007ad4ccba1355f692b20ddb2953bcc4500dc336b7f6d)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Return on Equity.md
---

The **Return on Equity** (ROE) is the income an insurer reports for a period as a percentage of the shareholders' equity it started the period with. It is an accounting measure of the whole company, or of a line given a share of the equity. On the U.S. [[GAAP]] basis, the ROE for year $t$ is

> $$\text{ROE}_t = \frac{I_t}{E_{t-1}}$$

- $I_t$ is GAAP income in year $t$, stated before or after tax.
- $E_{t-1}$ is GAAP equity at the end of the previous year.

> [!example]- What is this insurer's return on equity? {Example}
> - GAAP equity was $\$1{,}200$ million at the end of last year, and GAAP income this year is $\$150$ million.
> - The ROE is $150/1{,}200 = 12.5\%$.

## Return on equity and the pricing return

Products are often priced to a return on investment (ROI), the [[Internal Rate of Return|internal rate of return]] on the statutory surplus a block uses. Shareholders see ROE. The two differ, because GAAP spreads income over the life of the business in its own way. If the [[Deferred Acquisition Cost|deferred acquisition cost]] (DAC) asset stands for every difference between the two bases, GAAP income is

> $$I_t = S_t - \text{DAC}_{t-1} + \text{DAC}_t$$

- $S_t$ is statutory income in year $t$.
- $\text{DAC}_t$ is the DAC balance at the end of year $t$.

Statutory accounting expenses acquisition costs at once, and GAAP spreads them through the DAC.

The example below comes from a 1999 paper and follows the GAAP of that time, when the DAC balance earned interest. Under ASU 2018-12, DAC on long-duration insurance contracts is amortised on a constant level basis and no interest is accrued on it, so a block reported today shows a different pattern.

> [!example]- What ROE does a block priced to a 15% return show in years 1 and 10? {Example}
> An insurer spends $\$10{,}000$ thousand to acquire a block and capitalises all of it as DAC. Statutory income is then level at $\$1{,}992.52$ thousand a year for 10 years, a 15% internal rate of return before tax. DAC is amortised with 10% interest in level amounts. All statutory income is paid out as dividends, so GAAP equity equals the DAC.
>
> > [!answer]-
> > - The level amortisation payment is $10{,}000/a_{\overline{10}|10\%} = 1{,}627.45$.
> > - DAC after one year is $10{,}000 \times 1.10 - 1{,}627.45 = 9{,}372.55$.
> > - Year 1 income is $1{,}992.52 - 10{,}000 + 9{,}372.55 = 1{,}365.07$, so ROE is $1{,}365.07/10{,}000 = 13.65\%$.
> > - DAC at the end of year 9 is $1{,}479.50$, and it is zero at the end of year 10.
> > - Year 10 income is $1{,}992.52 - 1{,}479.50 = 513.02$, so ROE is $513.02/1{,}479.50 = 34.67\%$.

Three things move ROE away from the pricing return:

1. **The DAC amortisation basis.** If the DAC above were amortised at 15%, the pricing return, the ROE would be 15% in every year.
2. **Dividends and reinvestment.** If the insurer above kept its income and earned 10% on it, equity would grow and ROE would fall from 13.65% to 11.28% by year 10.
3. **The age and growth of the business.** A company's ROE blends blocks of every age, so a fast-growing insurer's ROE follows its new blocks.

## Return on equity and return on capital

[[Return on Capital]] is an expected return on the capital a pricing model assigns to a risk. ROE is reported after the fact on accounting equity. An insurer can raise ROE by earning more on the same equity or by returning equity it doesn't need ([[Capital Management]]).

## Other measures of profitability

Four other ratios use the same income figure with another base.

| Measure | Formula | Suits |
| :--- | :--- | :--- |
| Percent of premium | $\text{Income}/\text{premium}$ | Group health and dental, which hold little capital and few assets |
| Percent of assets | $\text{Income}/\text{average assets}$ | Business with large reserves, such as long-term disability |
| Earnings per share | $\dfrac{\text{Income} - \text{preferred dividends}}{\text{average common shares}}$ | Shareholders comparing a company over time |
| [[Return on Capital]] | $\text{Income}/\text{required capital}$ | Comparing products with different risks |

> [!example]- What do these ratios show for one insurer? {Example}
> An insurer's income after tax is $\$18$ million. Premiums are $\$400$ million, average assets $\$600$ million and equity at the start of the year $\$150$ million. Preferred dividends are $\$3$ million, and there are 10 million common shares.
>
> > [!answer]-
> > - Percent of premium is $18/400 = 4.5\%$, and percent of assets is $18/600 = 3.0\%$.
> > - Earnings per share are $(18 - 3)/10 = \$1.50$.
> > - Return on equity is $18/150 = 12\%$, or $(18 - 3)/150 = 10\%$ if all the equity is common.

## Benchmarking

**Benchmarking** compares an insurer's ratios with a target, its own past or other insurers. The comparison is fair only if the two sides match.

- **Same business.** A fee-based insurer has almost no premium for its administrative services only plans, so its percent of premium looks high. Compare by product.
- **Same accounting.** Check the accounting standard, before or after tax, and how capital is allocated to lines.
- **Same year.** One year's disability claims or interest rates can move every insurer together.
- **More than one ratio.** A line can earn a small share of premium and a high return on capital.

> [!example]- Which of these two group lines performs better? {Example}
> Dental earns 2% of its $\$200$ million of premium after tax and holds $\$20$ million of capital. Long-term disability earns 6% of $\$100$ million and holds $\$60$ million.
>
> > [!answer]-
> > - Dental earns $\$4$ million and disability earns $\$6$ million.
> > - By premium, disability is three times as profitable.
> > - By capital, dental returns $4/20 = 20\%$ and disability $6/60 = 10\%$.
> > - If the insurer's hurdle rate is 12%, dental creates value and disability doesn't.

> [!trap] Pricing to the corporate ROE target
> A block priced to a 15% internal rate of return shows an ROE below 15% in its early years here. The pricing target and the reported ROE are reconciled by projecting the block on the GAAP basis.
