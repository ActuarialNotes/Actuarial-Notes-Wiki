---
aliases:
  - Risk-Based Pricing
  - Actuarially Fair Premium
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:65baeb7f77cbe9b0f87de7f016dee7ed7de3b24bc576d4e908b55b59b02a9832
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Risk-Based Premium.md
---

A **Risk-Based Premium** is a premium set for each property from its own [[Expected Loss|expected loss]], so that a riskier property pays more. It is the insured loss the property is expected to have in a year, its [[Pure Premium|pure premium]], plus a loading for the insurer's other costs:

> $$\text{Premium} = \text{AAIL} \times (1 + \ell)$$

- $\text{AAIL}$ is the property's average annual insured loss, its [[Expected Annual Damage|expected annual damage]] after the [[Deductible|deductible]] and [[Policy Limit|limit]].
- $\ell$ is the loading, as a share of the AAIL.

In [[Designing Flood Insurance to Maximize Public Benefits in High-Risk Areas (Bourdeau-Brien et al. - 2026)|Bourdeau-Brien et al. (2026)]], the loading is 80% of the AAIL, for sales commissions, administration, reinsurance, profit and additional living expenses. A loading for bearing the risk itself is a [[Risk Loads|risk load]].

> [!example]- A home's average annual insured flood loss is $\$400$. What is its premium with an 80% loading? {Example}
> - The loading is $0.80 \times 400 = \$320$.
> - The premium is $400 + 320 = \$720$, or $400 \times 1.8$.

[[The State of the Flood Insurance Market in Canada (IBC - 2026)|IBC (2026)]] says risk-based pricing aligns premiums with expected losses, and that insurers could price overland flood this way once they could assess flood risk at the property level. In 2023, approximately 88% of policyholders with [[Overland Flood Coverage|overland flood coverage]] paid $\$300$ or less a year for it.

## Risk-based and flat premiums

A flat premium charges every property the same amount, the average expected loss of the pool. Bourdeau-Brien et al. call schemes with flat or minimally risk-adjusted premiums, supported by government subsidy, "solidarity" models. For flood in Canada a flat premium would be about $\$260$ for every property owner, more than the actuarially fair premium for 90% of homeowners.

> [!example]- A pool has 900 low-risk homes with an expected loss of $\$100$ and 100 high-risk homes with $\$2{,}000$. What are the flat and risk-based premiums? {Example}
> - The risk-based pure premiums are $\$100$ and $\$2{,}000$.
> - The flat pure premium is $(900 \times 100 + 100 \times 2{,}000)/1{,}000 = \$290$.
> - Under the flat premium the low-risk homes pay $\$190$ more than their expected loss, and the high-risk homes $\$1{,}710$ less.

Under a flat premium the low-risk owners pay more than their risk, and many choose not to buy, which is [[Adverse Selection|adverse selection]]. Under a risk-based premium every owner pays their own risk, and the premium also signals that risk.

> [!trap] A fair premium is not an affordable one
> A risk-based premium is fair to the risk, but where flood losses are concentrated it can be far beyond what the household can pay. In Bourdeau-Brien et al.'s baseline, the mean premium for high and very-high risk properties was 5.4% of after-tax income, against a 1.8% threshold for [[Insurance Affordability|affordability]].
