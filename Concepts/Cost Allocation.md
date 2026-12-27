---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2dc6c9484d2d6ca065c846b49bcd55322947d5d782dcd023b8364bfd6d026b4b
  sources:
    - "Lumen/SUNY Managerial Accounting: Allocation of service department costs, whole page — https://courses.lumenlearning.com/suny-managacct/chapter/allocation-of-service-department-costs/ (sha256 f58e3fa503203236e5f9e4d85425f5a81af6f0ca5c9fd998a900dd71479073e1)"
    - "OpenStax: 6-4-compare-and-contrast-traditional-and-activity-based-costing-systems, whole page — https://openstax.org/books/principles-managerial-accounting/pages/6-4-compare-and-contrast-traditional-and-activity-based-costing-systems (sha256 da62b933b742206bb076a68438c3ab2f3947ac956aa9e116f00a6e884c58d87b)"
    - "OpenStax: 10-4-evaluate-and-determine-whether-to-keep-or-discontinue-a-segment-or-product, whole page — https://openstax.org/books/principles-managerial-accounting/pages/10-4-evaluate-and-determine-whether-to-keep-or-discontinue-a-segment-or-product (sha256 c56208b0ef5c03907e73131489c4616b5095c760dbec7cd88613c025f5b6410d)"
    - "OpenStax: 9-4-describe-the-effects-of-various-decisions-on-performance-evaluation-of-responsibility-centers, whole page — https://openstax.org/books/principles-managerial-accounting/pages/9-4-describe-the-effects-of-various-decisions-on-performance-evaluation-of-responsibility-centers (sha256 1385996362227360547386d33874c7d3f0913d8805038b2f821f2fbb95be8733)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Cost Allocation.md
---

A **Cost Allocation** is an assignment of a shared cost to the departments, products or lines of business that use it. The share charged to unit $j$ is

> $$A_j = C \times \frac{b_j}{\sum_k b_k}$$

- $C$ is the shared cost.
- $b_j$ is the amount of the allocation base that unit $j$ uses, such as its employees, hours or claims.

> [!example]- What does each line of business bear for a shared claims system? {Example}
> The system costs $\$900{,}000$ a year. Auto handles 12,000 claims and home handles 6,000.
>
> - Allocated by claims, auto bears $900{,}000 \times 12{,}000/18{,}000 = \$600{,}000$.
> - Home bears $\$300{,}000$.

## Choosing the base

The base is chosen for the service provided, the benefit each user receives and fairness. Employees suit a human resources department and floor area suits occupancy costs. In an insurer, the number of claims would suit a claims department. A single base spread over unlike costs overcharges some units and undercharges others ([[Managerial Accounting#Distortion of perceived performance|distortion of perceived performance]]). Activity-based costing gives each activity its own base, which is more accurate and costs more to run.

## Allocating service departments

Service departments, such as information technology (IT) and human resources (HR), also serve each other. Three methods treat that differently:

| Method | Services between service departments | Accuracy and effort |
| :--- | :--- | :--- |
| Direct | Ignored; costs go straight to operating units | Simplest, least accurate |
| Step | Recognized one way; each department is allocated in turn, usually from the largest cost, and receives nothing back | In between |
| Reciprocal | Recognized both ways, by solving simultaneous equations | Most accurate, most complicated |

> [!example]- What does each method charge to auto and home? {Example}
> IT costs $\$600{,}000$ and HR costs $\$400{,}000$. Their services are used as follows:
>
> | Provider | IT | HR | Auto | Home |
> | :--- | ---: | ---: | ---: | ---: |
> | IT | | 20% | 50% | 30% |
> | HR | 10% | | 45% | 45% |
>
> > [!answer]-
> > - **Direct**: auto bears $600(50/80) + 400(45/90) = \$575$ thousand and home bears $\$425$ thousand.
> > - **Step**, IT first: HR's cost becomes $400 + 0.20(600) = \$520$ thousand. Auto bears $0.50(600) + 0.50(520) = \$560$ thousand and home $\$440$ thousand.
> > - **Reciprocal**: solving $IT = 600 + 0.10\,HR$ and $HR = 400 + 0.20\,IT$ gives $IT = 653.1$ and $HR = 530.6$. Auto bears $0.50(653.1) + 0.45(530.6) = \$565.3$ thousand and home $\$434.7$ thousand.
> > - Each method charges out $\$1{,}000$ thousand in total. Only the split changes.

## Effect on perceived performance

An allocation moves reported profit between units without changing the firm's profit. Two consequences follow:

- **A profitable unit can look unprofitable.** A line with a positive contribution can report a loss after a share of head office cost. Dropping it loses the contribution, and the head office cost remains.
- **A manager can be judged on costs outside the manager's control.** Allocated corporate cost is best shown separately from the costs the manager controls ([[Performance Evaluation]]).

> [!example]- Should the insurer drop the travel line? {Example}
> Travel earns $\$5.0$ million of premium, pays $\$4.4$ million of claims and expenses that would stop with the line, and is allocated $\$0.9$ million of head office cost. It reports a loss of $\$0.3$ million.
>
> - Its contribution is $5.0 - 4.4 = \$0.6$ million.
> - The head office cost would continue, so dropping the line lowers the insurer's profit by $\$0.6$ million.

> [!trap] Changing the base to fix a result
> A change of base that improves one unit's result worsens another's by the same amount. The base is judged by whether it follows the use of the resource.
