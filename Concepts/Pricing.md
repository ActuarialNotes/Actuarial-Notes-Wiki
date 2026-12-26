---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:193f74c043eb09a4b27d8c4890cf92e3c5def614e9a014836e6e9caccb8547f9
  sources:
    - "SOA ILA 101 curated past exam solutions, PDF pp. 4, 7, 46, 243-244, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
    - "CIA educational note IFRS 17 Estimates of Future Cash Flows for Life and Health Insurance Contracts, sections 3.2 to 3.4, sha256:9af25558fd2726ad60a7bb8b974296bab1e5b00e2eb7c2e878e167b189ee949b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36059&fid=16611"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pricing.md
---

**Pricing** is the setting of the price at which a product is sold. An insurer sets a premium before it knows what the policy will cost, so its price rests on assumptions about the claims, expenses, persistency and investment income to come, with a margin for risk and profit.

For [[Life Insurance|life insurance]] and annuities, the price is judged over the whole life of a policy. A level gross premium that covers benefits and expenses and leaves a profit of $m$ per dollar of premium is

> $$G = \frac{\text{EPV}(B) + \text{EPV}(E)}{\ddot{a} - \sum_{t} (c_t + \tau + m)\,v^{t}\,{}_{t}p}$$

- $\text{EPV}(B)$ is the expected present value of the benefits.
- $\text{EPV}(E)$ is the expected present value of the expenses that don't depend on the premium.
- $\ddot{a}$ is the expected present value of a premium of 1 a year while the policy is in force.
- $c_t$ is the commission rate on the premium paid at time $t$.
- $\tau$ is the [[Premium Tax|premium tax]] rate.
- $v$ is the discount factor for one year.
- ${}_{t}p$ is the probability that the policy is still in force at time $t$, after deaths and [[Lapse|lapses]].

> [!example]- What level annual premium does this three-year term policy need? {Example}
> The sum insured is $\$100{,}000$, paid at the end of the year of death. Interest is 5%, premium tax is 2% and the target profit is 8% of premium. Expenses are $\$200$ at issue and $\$40$ at each renewal.
>
> | Policy year | 1 | 2 | 3 |
> |---|---|---|---|
> | Probability of death | 0.0010 | 0.0012 | 0.0014 |
> | Probability of lapse at year end | 0.10 | 0.05 | 0 |
> | Commission | 50% | 5% | 5% |
>
> > [!answer]-
> > - The probabilities of being in force at times 0, 1 and 2 are 1, 0.8990 and 0.8530.
> > - The expected present value of a premium of 1 a year is 2.6299.
> > - The benefits are worth $\$296.24$ and the fixed expenses $\$265.19$.
> > - Commission, premium tax and profit together take 0.8445 of each dollar of annual premium.
> > - The premium is $G = (296.24 + 265.19)/(2.6299 - 0.8445) = \$314.46$.

## Pricing assumptions

| Assumption | What it is based on | Who in the company knows most about it |
|---|---|---|
| [[Mortality]] and [[Morbidity|morbidity]] | Own [[Experience Study|experience studies]], industry tables, reinsurers' data | Actuarial, underwriting |
| Lapse and [[Premium Persistency|premium persistency]] | Own studies by channel and product, industry studies | Actuarial, distribution |
| Investment income | Current yields and the planned [[Investment Strategy|investment strategy]] | Investments |
| [[Expenses]] | Expense study, split into fixed, variable and marginal | Finance, operations |
| Commission and sales | The distribution agreement and the sales plan | Marketing |
| Income and premium tax | Tax law in each province where the product is sold | Tax |

Assumptions depend on each other. A price that is high for healthy lives raises their lapse rate and leaves worse mortality behind, so mortality and lapse are set together.

## Information used for pricing

- **Internal data** covers the insurer's own policies, claims, expenses and applications. It matches the insurer's market and underwriting, but may be thin for a new product.
- **Industry data** covers intercompany studies and published mortality and lapse tables. It has more [[Credibility|credibility]], and needs adjusting for differences in underwriting, market and period.
- **Reinsurers** see the experience of many companies and quote a price for the risk.
- **Economic and market data** cover yields, inflation, competitors' prices and the size of the market.

## Profit measures

The premium is tested by projecting the policy's cash flows, reserves and capital, and comparing the result with the insurer's targets. Common measures are the [[Internal Rate of Return|internal rate of return]], the [[Profit Margin|profit margin]], the [[Return on Assets|return on assets]] and the [[Embedded Value|embedded value]] of new business. Each measure can rank two designs differently, so an insurer usually looks at more than one.

The price can also be set from the total profit of the whole block at each possible price, which is [[Macro Pricing|macro pricing]].

> [!trap] Loading expenses that are a percentage of premium
> Commission and premium tax depend on the premium being solved for. They belong in the denominator, and adding them to the benefits as if they were dollar amounts gives the wrong premium.
