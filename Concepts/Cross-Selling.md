---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1dfdb41001a87a5878c62f8c7460ca4c22e3c3af2e9b76c9fa291d4304497cbb
  sources:
    - "Kaishev, Nielsen and Thuring, Optimal customer selection for cross-selling of financial services products (2013), accepted version, sections 2 and 5, pp. 5, 12, 14, https://openaccess.city.ac.uk/id/eprint/15206/1/Kaishev%20et%20al.%20%282012%29%20ESWA.pdf, sha256:5b36eb89201aa9871e61a90eb3db7c890f186d14d2a8d636cc72a128a554afd8"
    - "Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 256-260, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c"
    - "AIRB, Filing Guidelines for Change in Rates & Rating Programs, effective January 1, 2027, pp. 1-5, https://www.airbfordrivers.ca/wp-content/uploads/2026/12/Filing-Guidelines-Effective-January-1-2027-Final.pdf, sha256:885b931f1abace7b866b7decd9c3688ba89371f4caf442c5c5ef57e969a54fa9"
    - "Automobile Insurance Rate Stabilization Act, 2003, S.O. 2003, c. 9 (consolidation from June 8, 2019), s. 3, https://www.ontario.ca/laws/docs/03a09_e.doc, sha256:f9c40ed26298a8101f08dee4a270520a13036904d364aebb6b76f5f0730dcc01"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Cross-Selling.md
---

**Cross-Selling** is the sale of an additional product to an existing customer, such as home insurance to a customer who already has an auto policy. The insurer pays the cost of approaching every customer it chooses, and earns a margin only from those who buy. If buying is independent of the cost of claims, the expected profit from approaching one customer is

> $$\text{Expected Profit} = p\,(\Pi - S) - \omega$$

- $p$ is the probability that the customer buys.
- $\Pi$ is the premium for the additional product.
- $S$ is the customer's expected claims and other costs on that product.
- $\omega$ is the cost of approaching the customer.

> [!example]- Which of these auto customers should the insurer approach with a home policy? {Example}
> The home premium is $\$1{,}200$ and approaching a customer costs $\$8$.
>
> | Customer | Probability of buying | Expected costs |
> | :--- | ---: | ---: |
> | A | 10% | \$1,180 |
> | B | 6% | \$1,000 |
> | C | 4% | \$950 |
>
> > [!answer]-
> > - For A, the expected profit is $0.10 \times 20 - 8 = -\$6.00$.
> > - For B, it is $0.06 \times 200 - 8 = \$4.00$.
> > - For C, it is $0.04 \times 250 - 8 = \$2.00$.
> > - The insurer approaches B and C. A is the most likely to buy and is not worth approaching.

## Choosing customers by profit or by probability

A common practice is to approach the customers with the highest probability of buying. Kaishev, Nielsen and Thuring tested it on a Swedish insurer's campaign that offered car insurance to 4,463 household policyholders, of whom 177 bought. The table shows the observed profit from all of them, and from the customers each rule would have chosen:

| Customers chosen | Number | Profit |
| :--- | ---: | ---: |
| All | 4,463 | \$7,917 |
| Highest probability of buying | 2,647 | \$7,060 |
| Positive expected profit | 2,647 | \$16,424 |

Choosing on expected profit would have more than doubled the profit of the campaign.

## Estimating the inputs

1. **Probability of buying.** A [[Logistic Regression|logistic regression]] on an earlier campaign, using characteristics such as age, location and household type.
2. **Expected claims.** The usual rating model for the new product. The insurer has no claims history for the customer on this product, but it has the customer's claims on the existing one. Credibility methods use that history to adjust the estimate when the two are correlated.
3. **Cost of the approach.** Calls, mail and staff time, including for customers who do not buy.

## Practical considerations

- **Time horizon.** A sale can be worth more than its first year of profit. [[Lifetime Value]] adds the profit expected in later years, given the chance of renewal.
- **Variability.** The profit from one customer depends on claims that are not yet known, so a small campaign can lose money even when its expected profit is positive. In the campaign above, three customers alone had six claims costing $\$12{,}150$.
- **Price.** The probability of buying falls as the premium rises ([[Elasticity|elasticity]]), so $p$ is estimated at the price that will be offered.
- **Regulation.** Where rates need approval, as for automobile insurance in Ontario and Alberta, the premium still comes from the approved rating plan. The expected profit helps choose whom to approach, and it is not a rating variable.

> [!trap] Assuming the most likely buyer is the best prospect
> Customers for whom the premium is too low for their risk have a good reason to buy. Selecting on probability alone can concentrate the campaign on them.
