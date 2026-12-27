---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:cec0322c030c7963e8ff41f6eab7d4c522de5c7aab58aa5caeb6688dd9115d1e
  sources:
    - "OpenStax, Principles of Economics 3e, section 5.1, https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply, sha256:b0bbd6454546f648400ac68eada50f2ce94956918be20593e4cf845760fe729a"
    - "OpenStax, Principles of Economics 3e, section 5.3, Table 5.3, https://openstax.org/books/principles-economics-3e/pages/5-3-elasticity-and-pricing, sha256:7f6bab0c9aa8c8100973f54380c702296193f55872d1c701382caa6455301e2a"
    - "Guven and McPhail, Beyond the Cost Model, CAS E-Forum, Spring 2013, pp. 1-23, 27, https://www.casact.org/pubs/forum/13spforum/Guven_McPhail.pdf, sha256:bad9c9dcb47c30c293a9633a94fbc4c3138f9a52e4ccf009217a5b4a8b0dc3b0"
    - "Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 258-260, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c"
    - "NAIC, Price Optimization White Paper (2015), paragraphs 46-49, PDF pp. 15-16, https://www.casact.org/sites/default/files/2021-03/6U_NAIC_Price.pdf, sha256:9c7db398166cedfbdf8f0e115b0923224db2a6d803fd22817d991612be5af636"
    - "AIRB, Filing Guidelines for Change in Rates & Rating Programs, effective January 1, 2027, pp. 1-5, https://www.airbfordrivers.ca/wp-content/uploads/2026/12/Filing-Guidelines-Effective-January-1-2027-Final.pdf, sha256:885b931f1abace7b866b7decd9c3688ba89371f4caf442c5c5ef57e969a54fa9"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Elasticity.md
---

**Elasticity**, or **price elasticity**, is the percentage change in the quantity of a product demanded or supplied, divided by the percentage change in price that caused it. When price moves from $P_0$ to $P_1$ and quantity from $Q_0$ to $Q_1$, the elasticity is

> $$E = \frac{(Q_1 - Q_0)/Q_0}{(P_1 - P_0)/P_0}$$

Demand falls as price rises, so the price elasticity of demand is negative. It is usually quoted without the sign. The elasticity of supply is positive.

> [!example]- An insurer renews 90% of policies with no rate change and 84% after a 10% increase. What is the price elasticity of demand? {Example}
> - The change in demand is $(0.84 - 0.90)/0.90 = -6.67\%$.
> - The elasticity is $-6.67\%/10\% = -0.67$, quoted as 0.67.
> - A 1% increase in price lowers renewals by about 0.67%.

## Elastic and inelastic demand

The size of the elasticity, without its sign, tells what a price increase does to revenue:

| Demand | Elasticity | Effect of a price increase on revenue |
| :--- | :--- | :--- |
| Inelastic | Less than 1 | Rises, because quantity falls by a smaller percentage |
| Unitary | Equal to 1 | Unchanged |
| Elastic | Greater than 1 | Falls, because quantity falls by a larger percentage |

The same three names apply to supply. The revenue rule works for small price changes. With an elasticity of 1, a 10% increase leaves revenue at $1.10 \times 0.90 = 99\%$ of its old level, so the effect of a large change is calculated directly.

> [!example]- What happens to renewal premium in the example above? {Example}
> - Renewal premium changes by the factor $1.10 \times 0.84/0.90 = 1.0267$.
> - Premium rises 2.67%, much less than the 10% rate increase.
> - Demand is inelastic, so the insurer loses policies and still collects more premium.

## Midpoint method

The formula above gives a different answer for a price increase and for its reversal, because the starting point changes. The **midpoint method** divides by the averages, so both directions give the same elasticity:

> $$E = \frac{(Q_1 - Q_0)\big/\tfrac{1}{2}(Q_0 + Q_1)}{(P_1 - P_0)\big/\tfrac{1}{2}(P_0 + P_1)}$$

> [!example]- Demand falls from 900 to 840 policies when the premium rises from $\$1{,}000$ to $\$1{,}100$. What is the elasticity by the midpoint method? {Example}
> - The change in quantity is $-60/870 = -6.90\%$.
> - The change in price is $100/1{,}050 = 9.52\%$.
> - The elasticity is $-6.90/9.52 = -0.72$.

## Measuring elasticity in insurance

An insurer cannot see one customer's elasticity, because each customer accepts or rejects a single offer. It fits a [[Logistic Regression|logistic regression]] to many offers and derives the elasticity from the fitted probabilities:

- A **conversion model** uses new business quotes, and whether each was accepted.
- A **retention model** uses renewal offers, and whether each was accepted.

The predictors include price factors, such as the rate change and the premium relative to competitors, and customer characteristics.

> [!example]- What elasticity does this retention model imply for a 10% increase? {Example}
> A retention model has the fitted log-odds of renewal $\eta = 2.2 - 5r$ for a customer, where $r$ is the rate change.
>
> > [!answer]-
> > - With no change, $\eta = 2.2$ and the renewal probability is $1/(1 + e^{-2.2}) = 0.900$.
> > - With $r = 0.10$, $\eta = 1.7$ and the probability is $1/(1 + e^{-1.7}) = 0.846$.
> > - The elasticity is $(0.8455/0.9002 - 1)/0.10 = -0.61$.

## Reasons to measure elasticity

Two rate changes with the same average can have different effects on volume and profit. An insurer combines its loss cost model with its demand models to project premium, claims and profit under each, and compares them over several renewals.

## Practical considerations

1. **Data.** The insurer must define a quote: whether several quotes to one applicant count once, and when an unanswered quote counts as rejected.
2. **Competitors' prices.** Customers respond to the price they could pay elsewhere, which is hard to obtain.
3. **Differences between customers.** Customers who have been insured longer tend to be less sensitive to an increase, and new business tends to be more sensitive than renewals.
4. **Change over time.** The model should be tested on a later period, because shopping habits change.
5. **Large decreases.** A large cut can lead customers to believe they were overcharged, and some of them leave.
6. **Regulation.** A filed rate needs support from expected costs. Charging two customers with the same expected cost different rates because one is less likely to leave is [[Unfair Discrimination|unfair discrimination]], according to a 2015 paper by the U.S. regulators' association, the NAIC ([[Price Optimization|price optimization]]). AIRB guidelines require a rating program to be reasonably predictive of risk.

> [!trap] Treating more premium as more profit
> Inelastic demand means premium rises after an increase. The effect on profit also depends on the claims and expenses of the customers who stay and of those who leave.
