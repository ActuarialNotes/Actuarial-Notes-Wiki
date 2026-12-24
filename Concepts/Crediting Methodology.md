---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:eb51fefd62cb0887b2b9967c819ec8edebc6e2225cbb203c04c51381fae7b85b
  sources:
    - "SOA ILA 101 curated past exam solutions, PDF pp. 103, 147-149, 247, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
    - "CIA educational note Dividend Determination for Participating Policies, pp. 3, 9, 14 and 15, sha256:3bee131c8acccc19a62ed118b5ce48bfa906ba3e06044ad041b68d722cef8a34 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=37827&fid=33961"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Crediting Methodology.md
---

A **Crediting Methodology** is the rule by which an insurer decides how much investment return to pass to each policy. It applies to products whose return isn't fixed at issue, such as [[Universal Life Insurance|universal life]], deferred annuities and participating policies, where it sets the interest factor of the [[Policyholder Dividend|dividend]].

The rate credited to a policy is

> $$\text{Credited rate} = \text{Net earned rate} - \text{Pricing spread}$$

- The net earned rate is the return on the assets assigned to the policy, after investment expenses and expected defaults.
- The pricing spread covers the insurer's expenses, cost of capital and profit.

The credited rate can't fall below any rate that the policy guarantees.

## Portfolio average and new money methods

The two main methods differ in which assets are assigned to a policy.

| | Portfolio average | New money (investment year or investment generation) |
|---|---|---|
| Assets used | All the assets backing the block | The assets bought when the policy's premiums were received |
| Rate credited | The same for every policy | Different for each year of premium |
| When market rates change | Moves slowly | Moves at once for new premiums |
| When rates rise | New policies get less than the market offers, so sales suffer and new premiums are discouraged | New policies are competitive, and old ones see the gap |
| When rates fall | New policies share the older, higher yields | New policies get low rates, and old ones keep theirs |
| Fairness | Generations subsidize each other | Each generation gets what its money earned |
| Administration | Simple | Records needed by premium year |

> [!example]- What rate does each method credit to these three groups of premium? {Example}
> A block's assets were bought in three periods. The pricing spread is 1.5%.
>
> | Period of premium | Old | Middle | Recent |
> |---|---|---|---|
> | Assets | $\$40$ million | $\$30$ million | $\$30$ million |
> | Net earned rate | 3.0% | 3.5% | 5.5% |
>
> > [!answer]-
> > - The portfolio earns $0.40(3.0\%) + 0.30(3.5\%) + 0.30(5.5\%) = 3.9\%$, so every policy is credited 2.4%.
> > - Under the new money method the groups are credited 1.5%, 2.0% and 4.0%.
> > - A new customer is offered 4.0% under new money and 2.4% under the portfolio method, so sales favour new money while rates are rising.

## Effect on policyholders and risk

A stable credited rate supports [[Lapse|persistency]] in ordinary times. The danger to the portfolio method is a fast rise in market rates. Policyholders can then earn more elsewhere, and if they surrender, the insurer sells bonds that have fallen in value.

The new money method keeps new policies competitive, but its rates are less stable and harder to explain, and an owner of an older policy may replace it with a new one. For a participating product meant to give smooth dividends, the portfolio method is the natural choice, and smoothing can be added to either.

The method is part of the product's design. It must match the investment strategy and be applied consistently, since policyholders form expectations from how the insurer has acted.

> [!trap] Crediting a rate that the assets don't earn
> A new money rate is supportable only if the premiums really buy new assets for that generation. Crediting it from a pooled portfolio of older bonds takes the difference from other policies or from the insurer's profit.
