---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b39ae8cc53495a38976fa494169585537a35b2375bdb91f7b5efdfd2d5a6ff40
  sources:
    - "IAA, Stress Testing and Scenario Analysis (July 2013), Definitions, printed pp.3-5; Uses of scenarios, pp.7-11; Types of scenarios, pp.14-16; Time frame, p.18; Secondary Consequences, p.27, sha256:3444752f60c5d8086490b13e9754b47dba51ae84dff8fb99eecf873309935d4c — https://actuaries.org/app/uploads/2025/04/StressTestingPaper.pdf"
    - "IAA Risk Book, Appropriate Applications of Stress and Scenario Testing (Feb 2020), Executive Summary, printed pp.2-3; Section 4, p.6; Sections 5.1-5.3, pp.8-10; Section 6.3, p.11, sha256:bf119704de88711337d6228c32d13978fe3cc1553a8faf71984ec975751012e4 — https://actuaries.org/app/uploads/2025/08/IAA_Risk_Book-_Appropriate_Applications_of_Stress_and_Scenario_Testing_2020-02.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Scenario Analysis.md
---

**Scenario Analysis** is the projection of a company's results under a possible future environment, in which several risk factors change together in a consistent way. The environment is the scenario, and it may describe one point in time or a period of years. A scenario with severe adverse consequences is a stress scenario, and projecting it is a [[Stress Testing|stress test]].

An analysis has four steps:

1. **Write the narrative.** A short story says what happens, why, and what follows from it.
2. **Set the risk factors.** The narrative is turned into values for interest rates, equity prices, claims, lapses and any other factor it affects.
3. **Project the results.** Assets, liabilities, capital and cash flows are calculated under those values.
4. **Use the results.** Management decides what to change, such as a limit, a hedge or the capital held.

> [!example]- What does a recession scenario do to this insurer's surplus? {Example}
> The scenario is a recession in which interest rates fall by 1% and equities fall by 30%. The insurer holds:
>
> | | Value ($ million) | Duration |
> | :--- | ---: | ---: |
> | Bonds | 900 | 5 |
> | Equities | 100 | none |
> | Liabilities | 900 | 8 |
>
> > [!answer]-
> > - Surplus before the scenario is $900 + 100 - 900 = 100$.
> > - Bonds rise by about $900 \times 5 \times 0.01 = 45$, using [[Duration|duration]].
> > - Equities fall by $100 \times 0.30 = 30$.
> > - Liabilities rise by about $900 \times 8 \times 0.01 = 72$.
> > - Surplus changes by $45 - 30 - 72 = -57$, to $\$43$ million.
> > - The fall in rates alone costs $27$ and the fall in equities alone costs $30$. A test of either one would miss about half of the loss.

## Types of scenarios

| Type | How it is built | Strength | Weakness |
| --- | --- | --- | --- |
| Historical | From a past event, such as the 2007–2009 financial crisis | Easily understood, because it happened | Must be adjusted to today's conditions |
| Synthetic | From hypothetical conditions not yet observed | Can be tailored to the situation of interest | Needs more assumptions, so it is harder to defend |
| Company-specific | From the firm's own mix of risks | Finds exposures that the industry does not share | Cannot be compared with other firms |
| [[Reverse Stress Testing]] | From a loss, back to the conditions that would cause it | Finds the events that could make the firm fail | The links between the factors are hard to determine |

A regulator may also prescribe a scenario. Its results can be compared across companies, but it may leave out the risks that matter most to one of them.

> [!example]- A life insurer uses only the 2007–2009 financial crisis as its scenario. What does this miss? {Example}
> - The crisis was a market event, so it does not test mortality, which is among a life insurer's main risks.
> - A historical scenario is no more severe than the event it copies, unless it is adjusted to be.
> - Markets and regulation have changed since, so the same event could have a different effect today.
> - The insurer should add a scenario built on its own exposures, such as a pandemic that raises claims while interest rates fall.

## Scenario analysis and sensitivity testing

A sensitivity test usually makes a relatively small change in one or more assumptions to see how much the result depends on them. It is quick, and it shows which assumptions matter. When it changes one factor alone, it leaves out the other factors that would move with it.

Scenario analysis includes those connections, so it explains more and takes more work. A severe scenario can run for several years, and the projection then includes the actions that management, regulators and markets would be expected to take.

> [!trap] Reading a scenario as a forecast
> A scenario shows what would happen if the conditions occurred. It does not say how likely they are. The probability of a severe scenario usually cannot be estimated reliably.
