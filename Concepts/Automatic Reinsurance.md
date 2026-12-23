---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:80fc56082fa86241bcb8a1c9ae68e50fcebc70ce4635cd386c78e8f0abda6479
  sources:
    - "Reinsurance Agreement between John Hancock Life and Generali USA Life, filed with the SEC (2013), Article II (automatic and facultative requirements), liability article, Exhibit E-I (pool capacity), Exhibit E-III (jumbo limit) and the residency rules, sha256:83a616655555c998bf4469c3a7364510d194f014deccd97ddae4295ef6d1019e — https://www.sec.gov/Archives/edgar/data/801019/000119312513464749/d629605dex99g2.htm"
    - "SOA, Exam CP-341 November 2025 solutions, question 3, pp. 6-7, and question 9, p. 21 (conditions for automatic reinsurance), sha256:39e81c46185cb9c7b0721cb94a72f2f861b4f553a3c295e879ac134bbf0f7f89 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp341-solutions.pdf"
    - "SOA, Exam CP-341 July 2026 solutions, question 8, pp. 31-32 (automatic pool compared with facultative), sha256:acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf"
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
> > - The cedant can submit B and C to a reinsurer as [[Facultative Reinsurance|facultative]] cases, cede them under another treaty, or keep the whole amount.

## Automatic and facultative reinsurance

| | Automatic | Facultative |
| --- | --- | --- |
| Can the reinsurer decline a policy? | No, if it meets the conditions | Yes |
| Who underwrites? | The cedant | The cedant and the reinsurer |
| Administration | Low cost for each policy | Higher cost, and slower |
| Best suited to | Large numbers of ordinary policies | Large, impaired or unusual risks |

The reinsurer relies on the cedant's underwriting, because it doesn't review each policy. An insurer often uses both forms, with facultative cover for the policies its automatic treaty doesn't take.

## Pools

An insurer can share its automatic business among several reinsurers, each taking a fixed percentage. A pool reduces the cedant's exposure to the failure of any one reinsurer.

> [!example]- What is the average reinsurance rate of a pool that cedes $70\%$ at 5 per 1,000 and $30\%$ at 9 per 1,000? {Example}
> - The average rate is weighted by the share ceded to each reinsurer.
> - It is $0.7(5) + 0.3(9) = 6.2$ per $1{,}000$.

> [!trap] Ceding a policy the treaty doesn't cover
> Paying the reinsurance premium doesn't bring a policy within the treaty. If a claim shows that the policy never met the conditions, the reinsurer may deny all of its share or the part above a limit. Some treaties have an errors and omissions clause that restores cover after an honest mistake.
