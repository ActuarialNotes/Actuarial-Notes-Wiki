---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f4471eade8f8b1f3dc5ba0437480f39f7a9886d55b82db3d95617716ee8f632c
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Adverse Experience.md
---

**Adverse Experience** is actual experience that is worse for the provider than the experience assumed. Higher claims, lower investment returns and higher expenses are adverse for most insurers.

The financial effect is measured against what was expected:

> $$\text{Loss from claims} = \text{Actual claims} - \text{Expected claims}$$

> [!example]- Expected claims were $\$8.0$ million and actual claims $\$9.2$ million. How adverse was the experience? {Example}
> - The loss from claims is $9.2 - 8.0 = \$1.2$ million.
> - The actual-to-expected ratio is $9.2/8.0 = 115\%$.

Whether experience is adverse depends on the product. Deaths above the assumption are adverse for life insurance and favourable for life annuities, where payments stop at death. Higher lapses may help or hurt, depending on the policy's reserve and surrender value.

## Possible solutions

The response depends on the [[Source of Error|source of the deviation]] and on what the contract and the law allow:

| Response | What it does | Limits |
| :--- | :--- | :--- |
| Raise prices | Restores the margin on new or renewing business | Needs time, may need approval, and healthier members may leave |
| Change the product or benefits | Lowers future claims | Often applies only to new business |
| Tighten [[Underwriting\|underwriting]] or claims management | Changes who is insured, or what claims cost | Works slowly |
| Strengthen reserves | Recognizes the liability | Doesn't reduce the claims |
| Reduce dividends or other non-guaranteed elements | Shares the cost with policyholders | Only on policies that allow it |
| Buy [[Reinsurance\|reinsurance]] | Limits further losses | Costs more once experience is poor |

> [!example]- How large a rate increase would restore this group plan's target loss ratio? {Example}
> Premium was $\$10$ million and claims $\$9.2$ million. The target loss ratio is 80%, and the actuary judges that all the excess will continue.
>
> > [!answer]-
> > - The premium needed is $9.2/0.80 = \$11.5$ million.
> > - The increase is $11.5/10 - 1 = 15\%$, before claims trend.
> > - If the excess had been one large claim that won't recur, a smaller increase or none would do.

## When a price increase makes it worse

A price increase can drive away the members who expect the fewest claims. The average cost of those who stay rises, and the plan needs another increase. This is [[Adverse Selection|adverse selection]], and it is one reason to compare several responses before choosing.

> [!trap] Strengthening reserves as the whole answer
> A higher reserve reports past and future losses correctly. It does nothing about the price or the product that produced them.
