---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:65e5a0533ca70a88410d02c332273570ed3b7471810c0c12c59a9f133bffa522
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Retiree Health Care.md
---

**Retiree Health Care** is medical, prescription drug, dental and vision cover that an employer provides to its former employees during retirement, and often to their spouses. It is the health part of a [[Retiree Group Benefits|retiree group benefit]] program, and its cost depends on future claims that rise with both price and age.

A valuation starts from the plan's recent claims, restated as a cost per person at one age. The per capita claims cost at age $x$ is

> $$c_x = \frac{C}{N} \times \frac{g_x}{\bar{g}} \times (1 + r)^{k} \times (1 + e)$$

- $C$ is the claims paid for the experience period and $N$ is the number of members covered in it.
- $g_x$ is the aging factor at age $x$, and $\bar{g}$ is the average aging factor of the members in the experience.
- $r$ is the annual [[Medical Cost Trend|health care cost trend]] from the experience period to the valuation year, $k$ years later.
- $e$ is the loading for administrative expenses.

> [!example]- What is this plan's per capita cost at age 65 for the valuation year? {Example}
> A plan paid $\$3.6$ million of claims last year for 600 retirees whose ages average 70. Costs rise 3% for each year of age. Trend to the valuation year is 6%, and administration adds 5%.
>
> > [!answer]-
> > - The average cost is $3{,}600{,}000/600 = \$6{,}000$ at age 70.
> > - Restated to age 65, it is $6{,}000/1.03^5 = \$5{,}175.65$.
> > - One year of trend gives $5{,}175.65 \times 1.06 = \$5{,}486.19$.
> > - With administration, the cost at 65 is $5{,}486.19 \times 1.05 = \$5{,}760$.

## Projecting the cost of one retiree

The expected claims $n$ years from now for a person aged $x$ use the cost at the age they will have reached, and the trend up to that year. Their cost is

> $$c_{x+n} \times \prod_{j=1}^{n}(1 + r_j) \times {}_{n}p_{x}$$

- $c_{x+n}$ is the valuation-year cost at age $x+n$.
- $r_j$ is the trend rate in year $j$, which usually grades down from today's level to a long-term rate tied to economic growth.
- ${}_{n}p_{x}$ is the probability that the person is still covered.

Aging and trend are separate assumptions. Trend is the rise in the cost of a person of the same age, from inflation, new technology and use of services. Adding aging to it would count the effect of age twice.

The discounted sum of these amounts over retirement is the expected obligation. How it is attributed to years of service is on [[Retiree Group Benefits#Attribution, service cost and interest cost|Retiree Group Benefits]].

> [!example]- What does the plan expect to pay for this retiree in five years? {Example}
> A retiree aged 65 costs $\$5{,}500$ this year. Costs rise 3% for each year of age. Trend for the next five years is 6%, 5.5%, 5%, 5% and 4.5%, and the probability of surviving five years is 0.94.
>
> > [!answer]-
> > - The valuation-year cost at age 70 is $5{,}500 \times 1.03^5 = \$6{,}376.01$.
> > - Five years of trend multiply it by $1.06 \times 1.055 \times 1.05 \times 1.05 \times 1.045 = 1.2884$.
> > - The cost at that time is $\$8{,}214.90$.
> > - Weighted by survival, the expected payment is $8{,}214.90 \times 0.94 = \$7{,}722$.

## Costs before and after Medicare

In the U.S., [[Medicare]] becomes the primary payer for most retirees at 65, so the plan's cost per person drops there. An actuary develops separate costs for Medicare-eligible members and others. The post-65 cost reflects how the plan [[Retiree Group Benefits#Integration with government plans|integrates with Medicare]].

Retirees too young for Medicare are often charged the premium of the active group. Their claims are higher than that premium, and the difference is an implicit subsidy. The valuation uses the full age-specific cost, including the subsidy.

In Canada, the provincial plans cover hospital and physician care, so a retiree plan pays mainly for drugs, dental and other supplementary services.

## Why employers offer it, and what makes it costly

Employers offer retiree health care to attract and keep experienced employees, to reward long service, to meet a union agreement, and because it extends the active plan. It is also a tax-effective way to provide financial security in retirement.

The cost has grown because retirees live longer and form a larger share of the plan, medical costs rise faster than wages, and accounting standards put the obligation on the balance sheet. Low interest rates raise its present value.

## Plan design and who bears the risk

The design decides how trend, longevity and use of services are shared between the employer and the retiree:

| Design | What the employer pays | Who bears future trend |
|---|---|---|
| Traditional plan | A share of claims for life | Mostly the employer |
| Capped plan | A share of claims up to a fixed yearly amount | The retiree, once the cap is reached |
| Account with a yearly credit | A fixed amount the retiree spends on premiums or care | The retiree |
| Access only | Nothing directly, though pooling with actives leaves an implicit subsidy | The retiree |

An account can be paired with a private exchange, where retirees choose between [[Medicare Supplement Insurance|Medicare Supplement]] and Medicare Advantage plans. A healthy retiree may do better with a low premium and some cost sharing. A retiree in poor health may do better with the higher premium of a richer plan. An average cost comparison can hide a large loss for the second group.

A health care spending account that stops at 65 also ends the employer's obligation earlier than lifetime life insurance or health cover would.

> [!example]- How does the cost of a fixed credit compare with a traditional plan after ten years? {Example}
> A traditional plan costs $\$8{,}000$ per retiree this year and will rise 5% a year. The employer may replace it with a fixed credit of $\$8{,}000$ a year.
>
> > [!answer]-
> > - After ten years the traditional plan costs $8{,}000 \times 1.05^{10} = \$13{,}031$ per retiree at the same age.
> > - The credit still costs $\$8{,}000$.
> > - The retiree pays the difference of $\$5{,}031$, so the credit has moved ten years of trend from the employer to the retiree.

> [!trap] Trending the cost to the retirement age
> A per capita cost expressed at age 65 is still a cost for the valuation year. Move it between ages with the aging factors only. Trend is applied later, for the years from the valuation date to each payment.
