---
aliases: ["Scenario Testing"]
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:72737abceb3df7437a92819992cece3a538e7789da5b659807a75b72310e2f53
  sources:
    - "IAA, Stress Testing and Scenario Analysis (2013), pp. 4-24 — https://actuaries.org/app/uploads/2025/04/StressTestingPaper.pdf (sha256 3444752f60c5d8086490b13e9754b47dba51ae84dff8fb99eecf873309935d4c)"
    - "IAA Risk Book, Appropriate Applications of Stress and Scenario Testing (2020), pp. 2-3 — https://actuaries.org/app/uploads/2025/08/IAA_Risk_Book-_Appropriate_Applications_of_Stress_and_Scenario_Testing_2020-02.pdf (sha256 bf119704de88711337d6228c32d13978fe3cc1553a8faf71984ec975751012e4)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Scenario Analysis.md
---

A **Scenario Analysis** is the evaluation of an insurer's financial position under a described future environment, with every risk factor the environment affects moved together. A scenario is a possible future environment, either at a point in time or over a period of time. A sensitivity test makes a relatively small change to one risk factor or a few related ones, and a [[Stress Testing|stress test]] usually takes a severe event. A scenario analysis may also cover likely futures.

A scenario analysis is built in five steps:

1. **Narrative**: a page or two describing the event, its causes and how it unfolds.
2. **Risk factors**: the narrative is turned into numbers for interest rates, equity prices, mortality and policyholder behaviour, period by period.
3. **Financial effect**: the model reruns the balance sheet, income and capital on those numbers.
4. **Discussion**: the result is compared with the insurer's risk appetite.
5. **Management actions**: the actions available in that environment are chosen, and the scenario is rerun with them.

The scenario prepares the insurer and does not predict. It needs people from several disciplines, because an event in one area, such as a pandemic, reaches claims, sales, staffing and investments together.

## Types of scenario

| Scenario | Built from | Main weakness |
| :--- | :--- | :--- |
| Historical | A past event, adjusted for changes since in population, medicine or inflation | The next event may be unlike the last |
| Synthetic | A hypothetical event that hasn't happened | It rests on more assumptions |

A company-specific scenario is tailored to the insurer's own mix of exposures. A scenario may hold one event or several, and its effects may be local or global. In [[Reverse Stress Testing|reverse stress testing]], the outcome is fixed first and the scenario that causes it is found. A stochastic model runs many generated scenarios ([[Economic Scenario Generator]]), and one of them can be picked out and studied on its own.

## Extreme asset-liability events

Scenario analysis suits extreme events in [[Asset-Liability Management|asset-liability management]], because correlations measured in normal markets say little about how rates, equities and lapses move together in a crisis.

> [!example]- What does the scenario do to this insurer's surplus, before and after a management action? {Example}
> An insurer has $\$800$ million of bonds of duration 6, $\$200$ million of equities and liabilities of $\$900$ million of duration 9. The scenario is a recession in which rates fall 1% and equities fall 30%. The proposed action, taken in advance, moves $\$100$ million from equities to bonds and lengthens all the bonds to duration 8. Use duration alone and ignore tax.
>
> > [!answer]-
> > - Surplus starts at $1{,}000 - 900 = \$100$ million.
> > - Bonds gain $800 \times 6 \times 0.01 = \$48$ million and equities lose $\$60$ million.
> > - Liabilities rise by $900 \times 9 \times 0.01 = \$81$ million.
> > - Surplus becomes $100 + 48 - 60 - 81 = \$7$ million.
> > - With the action, bonds gain $900 \times 8 \times 0.01 = \$72$ million and equities lose $\$30$ million.
> > - Surplus becomes $100 + 72 - 30 - 81 = \$61$ million.

## Use beside a capital model

A capital model gives a probability distribution, and a scenario gives one explained path with no probability attached. Scenarios check the model: if experts think a $\$200$ million loss is a 1-in-100 event and the model puts it at 1 in 10,000, the model may not allow enough for such losses. They also cover risks that are hard to quantify, such as reputation risk and [[Operational Risk|operational risk]].

An action that works for one insurer may fail if the whole industry takes it at once, such as selling the same bonds, so the scenario states whether the event is the insurer's alone or the market's.

> [!trap] Changing one factor and leaving the rest
> Moving equity prices alone tests the sensitivity to one factor. A recession scenario also moves interest rates, lapses, sales and credit losses, and the combined effect can be far from the effect of equities alone.
