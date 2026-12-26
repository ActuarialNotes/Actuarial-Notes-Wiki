---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:9c1199346fef2b6b95eff094d62783611e4b877e15b5cdf9bc52356b44382846
  sources:
    - "SOA ILA 101 curated past exam solutions, PDF pp. 7, 196, 244, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Return on Assets.md
---

A **Return on Assets** (ROA) is profit as a percentage of the assets used to earn it. It measures how much an insurer, or one product, earns on each dollar invested, and it is used most for products that gather large assets, such as annuities and whole life insurance.

For one year, it is

> $$\text{ROA} = \frac{\text{After-tax profit}}{\text{Assets}}$$

- Assets are the average or year-end assets backing the business, and the same basis is used every time.

> [!example]- Which of these two products has the higher return on assets? {Example}
> | | Payout annuity | Term insurance |
> |---|---|---|
> | After-tax profit ($ million) | 4.5 | 1.8 |
> | Assets ($ million) | 600 | 40 |
>
> > [!answer]-
> > - The annuity earns $4.5/600 = 0.75\%$.
> > - The term product earns $1.8/40 = 4.50\%$.
> > - The term product's ROA is six times as high, mainly because it holds few assets. The annuity still earns more dollars.

## Return on assets in pricing

A product earns different profits on different assets each year. Its pricing ROA is a level margin on assets worth the same as those profits, and is

> $$\text{ROA} = \frac{\sum_{t} v^{t}\,\text{Profit}_t}{\sum_{t} v^{t}\,\text{Assets}_t}$$

- $v$ is the discount factor at the insurer's risk discount rate.

It reads directly as part of the interest spread. A product with a 1.5% spread and an ROA of 0.75% spends half of the spread on expenses, tax and guarantees.

> [!example]- What pricing ROA does this deferred annuity earn at a 5% discount rate? {Example}
> | Year | 1 | 2 | 3 |
> |---|---|---|---|
> | Profit ($ million) | 1.2 | 1.5 | 1.7 |
> | Assets ($ million) | 100 | 130 | 160 |
>
> > [!answer]-
> > - The present value of profits is $1.1429 + 1.3605 + 1.4685 = \$3.972$ million.
> > - The present value of assets is $95.238 + 117.914 + 138.214 = \$351.366$ million.
> > - The ROA is $3.972/351.366 = 1.13\%$.

## Return on assets and return on equity

The [[Return on Equity|return on equity]] is the ROA multiplied by leverage, so

> $$\text{ROE} = \text{ROA} \times \frac{\text{Assets}}{\text{Equity}}$$

A small ROA can be a good ROE for a business that needs little capital for its assets. An ROA of 0.75% with assets 20 times equity is an ROE of 15%.

## Strengths and weaknesses

- ROA is simple, and it links to the spread that investment and product managers work with.
- It suits comparisons between products with similar assets per dollar of premium.
- It ignores the capital a product needs and the risk of its assets. A riskier portfolio can lift ROA and make the product worse.
- It is a poor measure for term insurance, whose assets are small and can even be negative in early years.

A [[Risk-Adjusted Performance|risk-adjusted]] version takes expected losses and a charge for risk out of the profit first.

> [!trap] Ranking unlike products by ROA
> A higher ROA doesn't mean that a product adds more value when its assets are small. Compare it with a measure based on capital or present value.
