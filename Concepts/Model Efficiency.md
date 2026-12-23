---
aliases: ["Model Efficiency Technique"]
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:aa91865b8b3f3bd0810a163ff74760f772ec11aa1bd6671269584e392153b66e
  sources:
    - "Ernst & Young for the SOA, Model Efficiency study (2011), pp. 4-15, 39-48 — https://www.soa.org/globalassets/assets/files/research/projects/research-2011-11-model-eff-report.pdf (sha256 2e750d09ec1e5e36825f3782b2344a4629692e8b047240aa92810c401987cca4)"
    - "NAIC Valuation Manual, 2026 edition, VM-20 section 2.G, pp. 20-4 to 20-5 — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_current_edition.pdf (sha256 6613dea507978eab74b2ca756f59ee2abe3c8142aa404bff27affd8aeee29d40)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Model Efficiency.md
---

**Model Efficiency** is the use of mathematical approaches that reduce the number of model points or scenarios needed to reach a given level of precision in a stochastic actuarial model. A model point is a policy or a group of similar policies projected as one.

The run time of a seriatim stochastic model, which projects every policy on every scenario, is

> $$T = N \times S \times t$$

- $N$ is the number of model points.
- $S$ is the number of scenarios.
- $t$ is the time to project one model point on one scenario.

Efficiency techniques cut $N$ or $S$. Faster hardware and parallel computing cut $t$, which leaves the answer unchanged.

## Techniques

A 2011 Society of Actuaries study compared six techniques.

| Technique | Reduces | Best suited to | Effort and run-time saving |
| :--- | :--- | :--- | :--- |
| Transfer scenario order | Scenarios | Tail measures only | Low effort, low saving |
| Representative scenarios | Scenarios | Means | Moderate |
| Importance sampling | Scenarios | Out-of-the-money options | Moderate |
| Curve fitting | Scenarios | Tail measures | High effort, saving unknown, with some bias |
| Cluster modelling | Model points | Means, with larger errors in the tail | High effort, high saving, with some bias |
| Replicating liabilities | Model points | Means and tails | High effort, high saving, with some bias |

[[Clustering]] groups policies that behave alike and keeps one policy, scaled up, for each group. A replicating liability is a small set of simple contracts fitted to reproduce the block's results, as a [[Replicating Portfolio|replicating portfolio]] does with assets.

## Transfer scenario order

A tail measure such as CTE70, the average of the worst 30% of results, uses only the worst scenarios. A small sample of policies is run on all the scenarios to rank them, and the full block is then run on the worst ones only.

> [!example]- How much run time does transfer scenario order save on this CTE70? {Example}
> A block has 50,000 policies, there are 1,000 scenarios, and one policy takes 0.01 seconds on one scenario. A 5% sample of the policies ranks the scenarios, and the full block is run on the worst 400.
>
> > [!answer]-
> > - The full run takes $50{,}000 \times 1{,}000 \times 0.01 = 500{,}000$ seconds, or 5.8 days.
> > - The sample run takes $2{,}500 \times 1{,}000 \times 0.01 = 25{,}000$ seconds, or 0.3 days.
> > - The second run takes $50{,}000 \times 400 \times 0.01 = 200{,}000$ seconds, or 2.3 days.
> > - The total is 225,000 seconds, or 2.6 days, a saving of 55%.
> > - The CTE70 is the average of the worst 300 of the 400 results. The extra 100 allow for scenarios the sample ranked slightly wrong.

If the sample misses a scenario that belongs in the tail, a less severe one takes its place, so an error in this technique can only understate the tail measure.

## Evaluating a technique

A technique is tested against the full model on the measure it will be used for, because one that reproduces the mean may miss the tail. An insurer that uses transfer scenario order also shows periodically that its extra scenarios are enough. In the U.S., the 2026 Valuation Manual (VM-20) lets a life insurer use simplifications, approximations and efficiency techniques in [[Principles-Based Reserving|principle-based reserves]] if they don't understate the reserve by a material amount and their expected value isn't below the reserve calculated without them. A comparison with the full calculation always satisfies the requirement.

> [!trap] Approving a technique on the mean alone
> A cluster model can match the average present value closely and still misstate a CTE. The comparison is made on the reserve or capital measure being reported.
