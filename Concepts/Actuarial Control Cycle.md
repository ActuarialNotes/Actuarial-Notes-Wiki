---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:02e36e6e531039aaa3efc90ffe1b762aec3a5c3a22d1be4de82dffb4bec2d5d5
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Actuarial Control Cycle.md
---

The **Actuarial Control Cycle** is a framework for solving actuarial problems in three stages, in which what is learned in the last stage leads back to the first. The stages are

1. **Define the problem.** The actuary identifies the real problem, who it affects and the risks behind it.
2. **Design the solution.** The actuary chooses the data, [[Actuarial Assumptions|assumptions]] and model, and sets the price, reserve or funding they lead to.
3. **Monitor the results.** The actuary compares what happened with what the solution expected, a stage of its own described in [[Monitoring Results]].

When the results differ from what was expected, the actuary returns to an earlier stage. The assumptions may need to change, or the problem itself may no longer be the one first defined.

Two things surround all three stages. [[Professional Responsibilities of the Actuary|Professionalism]] applies to every stage. External forces, such as new laws, inflation and competition, affect the problem and its solution, and a change in them often first appears while the results are monitored.

> [!example]- How does the control cycle describe setting and reviewing personal auto rates? {Example}
> - **Define the problem:** premiums must cover the claims and expenses of policies not yet written, and the main risk is that future claims cost more than expected.
> - **Design the solution:** the actuary adjusts past premiums and claims for rate changes, development and [[Trend|trend]], and calculates an [[Overall Rate Level Indication|indicated rate change]].
> - **Monitor the results:** each quarter the actuary compares claim frequency and severity with the values assumed in the rates.
> - If severity rises faster than the assumed trend, the actuary returns to the design stage and changes the trend in the next rate review.

## Where a finding leads

The stage the actuary returns to depends on why the results differ.

| Cause of the difference | Next step |
| --- | --- |
| Random fluctuation | Keep the solution and continue monitoring |
| An assumption or model that no longer fits | Return to **design the solution** |
| A change in the products, the business or the law | Return to **define the problem** |

> [!example]- Which stage should the actuary return to? {Example}
> A pricing model for homeowners insurance assumed that wind losses would stay near their long-term average. After two years, actual losses are far above expected in one coastal state. A new law there requires insurers to pay for matching undamaged siding when part of a wall is replaced.
>
> > [!answer]-
> > - The difference is confined to one state and has a known cause, so it is not treated as random fluctuation.
> > - The law changes what the policy covers, so the insurer is no longer pricing the same product.
> > - The actuary returns to **define the problem**, asking whether the coverage, the deductible or the rates should change in that state.
> > - The new solution then needs its own assumption for the cost of matching.

> [!trap] Treating the third stage as the end
> An answer that stops at comparing actual with expected describes a report. The cycle also needs the decision that follows, including the decision to change nothing.
