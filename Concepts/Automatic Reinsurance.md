---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:2f0b53b801766b5fdafb363dcc2cc6e86dd3c419aba545269e27d235943e92f4
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Automatic Reinsurance.md
---

**Automatic Reinsurance** is life [[Reinsurance|reinsurance]] in which the reinsurer must accept every policy that meets conditions agreed in the [[Life Reinsurance Treaty|treaty]]. The insurer that cedes the policy, the cedant, underwrites it and issues it without asking the reinsurer first. Cover begins when the policy does.

A policy usually qualifies when:

1. Its plan is listed in the treaty.
2. The insured's age, residence and rating are within the treaty's limits.
3. The cedant issued it under its normal underwriting guidelines.
4. The cedant keeps its full retention, the most it holds on one life.
5. The amount ceded is within the **automatic binding limit**.
6. All the insurance on that life, with every insurer, is within the **jumbo limit**.

> [!example]- Which of these policies are reinsured automatically? {Example}
> A treaty covers the excess over a retention of $500{,}000$. The automatic binding limit is $2{,}500{,}000$ ceded and the jumbo limit is $10{,}000{,}000$. Each policy meets the other conditions.
>
> | Policy | Face amount | Other insurance on the life |
> | :--- | ---: | ---: |
> | A | 2,000,000 | 0 |
> | B | 4,000,000 | 0 |
> | C | 2,000,000 | 9,000,000 |
>
> > [!answer]-
> > - Policy A cedes $1{,}500{,}000$, and the insurance on the life is $2{,}000{,}000$. Both are within the limits, so it is reinsured automatically.
> > - Policy B cedes $3{,}500{,}000$, which is over the binding limit.
> > - Policy C cedes only $1{,}500{,}000$, but the insurance on the life is $11{,}000{,}000$, which is over the jumbo limit.
> > - The cedant must submit B and C to a reinsurer as [[Facultative Reinsurance|facultative]] cases.

## Automatic and facultative reinsurance

| | Automatic | Facultative |
| --- | --- | --- |
| Can the reinsurer decline a policy? | No, if it meets the conditions | Yes |
| Who underwrites? | The cedant | The cedant and the reinsurer |
| Administration | Low cost for each policy | Higher cost, and slower |
| Best suited to | Large numbers of ordinary policies | Large, impaired or unusual risks |

The reinsurer relies on the cedant's underwriting, so before it agrees to a treaty it reviews the cedant's guidelines and experience. An insurer often uses both forms, with facultative cover for the policies its automatic treaty doesn't take.

## Pools

An insurer can share its automatic business among several reinsurers, each taking a fixed percentage. A pool reduces the cedant's exposure to the failure of any one reinsurer.

> [!example]- What is the average reinsurance rate of a pool that cedes $70\%$ at 5 per 1,000 and $30\%$ at 9 per 1,000? {Example}
> - The average rate is weighted by the share ceded to each reinsurer.
> - It is $0.7(5) + 0.3(9) = 6.2$ per $1{,}000$.

> [!trap] Ceding a policy the treaty doesn't cover
> A policy issued outside the treaty's conditions isn't covered, even if the cedant has paid the reinsurance premium. An error found at the time of a claim can leave the cedant with the whole loss.
