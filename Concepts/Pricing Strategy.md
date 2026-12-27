---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c3b
  content_hash: sha256:b76fed2f62b1ddebbcea163c4072836af2d96edbc12598a31cc72f49a66dac3a
  sources:
    - "Business Development Bank of Canada, The 5 most common pricing strategies, sha256:7d0192a4798c8238c778bf13b9727502d04782745205eebd81b7b232f788f170 — https://www.bdc.ca/en/articles-tools/marketing-sales-export/marketing/pricing-5-common-strategies"
    - "International Competition Network, Unilateral Conduct Workbook, ch. 6 Tying and Bundling, paras 17-19, 58, 92-93, sha256:d16dab9e88d30476ede0e8897909e1ec098f6b23619708a98da13b5aefce6aeb — https://www.internationalcompetitionnetwork.org/wp-content/uploads/2018/07/UCWG_UCW-Ch6.pdf"
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 11: Monopoly I, sha256:27d1d5b4b66c8524687e7e2d62261c4ca05427b1e1832e86ae2fc4c0d3cd02bf — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec11.pdf"
    - "CORE Econ, The Economy 2.0: Microeconomics, s. 7.6, sha256:b440e4654eae443963727011e0ca6ebca2bc6199636602421b265e949c0f624e — https://books.core-econ.org/the-economy/microeconomics/07-firm-and-customers-06-maximize-profit.html"
    - "Business Development Bank of Canada, Break-even point, definition and formula, sha256:620f5d1bd06cff9e39d5fac3de13b3bb85a4d94a26f71fca940c99798f72c842 — https://www.bdc.ca/en/articles-tools/entrepreneur-toolkit/templates-business-guides/glossary/break-even-point"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pricing Strategy.md
---

A **Pricing Strategy** is the plan a firm follows to set the price of a product, given its costs, its customers' willingness to pay and its competitors. It matters only to a firm with some control over its price. In a [[Perfect Competition|perfectly competitive]] market the firm takes the price as given.

| Strategy | How the price is set | Suits |
| :--- | :--- | :--- |
| Cost-plus | Unit cost plus a mark-up | Firms that know their costs better than their demand |
| Break-even | The price at which expected sales just cover [total costs](https://www.bdc.ca/en/articles-tools/entrepreneur-toolkit/templates-business-guides/glossary/break-even-point) | Finding the price below which the plan loses money |
| Skimming | High at launch, lowered over time | A new product with few rivals and keen early buyers |
| Penetration | Low at launch, to win customers quickly | Price-sensitive markets where cost falls with volume |
| Price discrimination | Different prices to different buyers | Groups that differ in elasticity and can't resell |
| Bundling | One price for several products together | Customers who value the items differently |
| Captive product | A low price for the main product, a high one for what it needs | Printers and ink |
| Competitive | At, above or below rivals' prices | Markets with few sellers and similar products |

> [!idea] The idea
> Cost sets the lowest price a firm can accept for long, the customer's valuation sets the highest, and the strategy picks a point between them.

## Mark-up pricing

A firm that knows its demand maximizes profit where marginal revenue equals marginal cost. This gives the price

> $$P = MC \times \frac{|E|}{|E| - 1}$$

- $MC$ is the marginal cost.
- $E$ is the price [[Elasticity|elasticity]] of demand, with $|E| > 1$.

The mark-up is larger when demand is less elastic.

> [!example]- What prices should a firm charge in two markets with elasticities of $-4$ and $-2.5$? {Example}
> Marginal cost is $\$30$ in both markets, and buyers in one can't resell in the other.
>
> - In the first market the price is $30 \times 4/3 = \$40$.
> - In the second it is $30 \times 2.5/1.5 = \$50$.
> - Charging the less elastic group more is price discrimination. If resale were possible, buyers would purchase in the first market and the $\$50$ price would fail.

## Bundling

Bundling raises revenue when customers disagree about which item is worth more. Their valuations of the whole bundle are then closer together than their valuations of each part.

> [!example]- Should these two programs be sold separately or together? {Example}
> The marginal cost of a copy is zero. One customer of each type is in the market.
>
> | Customer | Word processor | Spreadsheet |
> | :--- | ---: | ---: |
> | A | $\$100$ | $\$40$ |
> | B | $\$50$ | $\$90$ |
>
> > [!answer]-
> > - The best separate price for the word processor is $\$50$ to both or $\$100$ to A, and either gives $\$100$.
> > - The best for the spreadsheet is $\$90$ to B, against $\$80$ from selling to both at $\$40$.
> > - Selling separately gives $\$190$.
> > - Each customer values the pair at $\$140$, so a bundle at $\$140$ sells to both and gives $\$280$.

## Pricing for the long term

A price that maximizes this month's profit can be wrong over several years. A low launch price may build a customer base that a rival finds hard to take, and a high one may attract rivals. Law and regulation also limit prices. Agreements between competitors to fix prices are illegal, and insurance rates in many jurisdictions need approval ([[Pricing]]).

> [!trap] Adding a mark-up to average cost and ignoring demand
> A price raised to recover fixed cost over fewer units can drive away still more customers. The price that maximizes profit depends on marginal cost and elasticity, and fixed cost decides only whether the product is worth offering.
