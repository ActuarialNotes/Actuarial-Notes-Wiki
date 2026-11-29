---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:5bb82e01abf385f6f8961e735dc3c45190b10019adf218384f9b0960c8420158
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Risk-Informed Decision Making (RIDM).md
---

**Risk-Informed Decision Making (RIDM)** is a process for choosing among decision alternatives in which a risk analysis of each alternative informs the choice but is not its only basis. The decision maker and the [[Stakeholder|stakeholders]] deliberate over the analysis, along with other considerations, before an alternative is selected. RIDM was set out by NASA, which pairs it with continuous risk management of the alternative once chosen.

RIDM has three parts:

1. **Identification of alternatives.** The objectives are broken down into performance objectives, each with a performance measure, such as cost or the probability of a failure. The alternatives are compiled around these objectives and any constraints.
2. **Risk analysis of alternatives.** Each alternative's performance measures are quantified, allowing for uncertainty. Every significant outcome is modelled with its probability, which gives a distribution of outcomes for each alternative.
3. **Risk-informed alternative selection.** The stakeholders and the decision maker deliberate over the results. The decision maker selects an alternative, narrows the list for further analysis, or asks for new alternatives.

The quantitative work of Part 2 is that of [[Decision Analysis|decision analysis]], which makes the probabilities and payoffs of each alternative explicit. RIDM differs from risk-based decision making, in which the analysis alone decides. In RIDM, human judgment weighs the analysis, because the technical information has gaps and a decision depends on values.

> [!example]- Which of these two committees is making a risk-informed decision? {Example}
> Two committees choose a new claims system. Committee A adopts whichever system has the lowest modelled probability of failure. Committee B reviews each system's modelled cost, schedule and failure probability, weighs them with what its claims staff and IT team need, and then chooses.
>
> > [!answer]-
> > - Committee A lets the analysis alone make the choice, so its decision is risk-based.
> > - Committee B uses the analysis to inform a deliberation that also weighs other considerations, so its decision is risk-informed.

## Risk as a set of triplets

RIDM defines risk as the potential for falling short of stated performance requirements. Each risk is described by three things:

1. **Scenario.** What could happen to degrade performance, such as a cost overrun or a schedule slip.
2. **Likelihood.** How likely the scenario is, stated qualitatively or quantitatively.
3. **Consequence.** How severe the shortfall would be if the scenario occurred.

Describing risk this way separates high-probability, low-consequence outcomes from low-probability, high-consequence ones.

## When RIDM is used

RIDM is used for key decisions. The need for it grows with these features of a decision:

1. **High stakes.** Large costs, safety impacts or important objectives depend on it.
2. **Complexity.** The effects of the alternatives are hard to understand without detailed analysis.
3. **Uncertainty.** Uncertain inputs make the outcomes of the alternatives uncertain.
4. **Multiple attributes.** More attributes call for more formal analysis.
5. **Diverse stakeholders.** Stakeholders with different values need their objectives made clear.

A decision does not need all five to call for RIDM.

## Performance commitments

A performance commitment is the value of a performance measure that an alternative achieves at a chosen risk tolerance, the probability of doing worse that the decision maker accepts. Setting one risk tolerance for each measure, the same for every alternative, lets the alternatives be compared at a common level of risk.

> [!example]- With a risk tolerance of $10\%$ on cost, which of these two systems has the lower cost commitment? {Example}
> System A's modelled cost has a $10\%$ chance of exceeding $\$12$ million. System B's has a $10\%$ chance of exceeding $\$10$ million.
>
> > [!answer]-
> > - At a $10\%$ risk tolerance, each system's commitment is the cost it exceeds with probability $10\%$.
> > - System A's commitment is $\$12$ million and System B's is $\$10$ million.
> > - System B has the lower cost commitment, compared at the same level of risk.

> [!trap] Treating the risk analysis as the decision
> A decision made without a risk analysis is not risk-informed, but having the analysis does not make a decision risk-informed either. The analysis has to be deliberated, with its uncertainties and the other considerations, before an alternative is chosen.
