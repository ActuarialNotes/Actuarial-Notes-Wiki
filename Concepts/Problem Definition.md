---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6872d9d20e2e29b5dca8b6b30ad7a54fdc2b5248d513a8e686f6e75e5b23cd4a
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Problem Definition.md
---

**Problem Definition** is the stage of an actuarial project in which the actuary finds out what the real problem is, what risks it carries and what a solution must achieve. *Define the problem* is the first of the three stages of the [[Actuarial Control Cycle|actuarial control cycle]], before *design the solution* and *monitor the results*.

A complete definition covers:

1. **The real problem.** What is wrong or needed, separated from its symptoms.
2. **The risks.** What could happen, to whom, and how large the effect could be ([[Risk Identification]]).
3. **The [[Stakeholder|stakeholders]].** Who is affected, who decides, and what each needs.
4. **The constraints.** Laws, standards, data, time and budget.
5. **The measure of success.** How anyone will know that the solution worked.

> [!example]- A pension sponsor asks, "How can we cut this year's contribution?" What might the real problem be? {Example}
> - The request describes a symptom, the size of one payment.
> - The sponsor may be short of cash this year, or may be unable to bear contributions that swing from year to year.
> - A short-term cash problem calls for a different payment schedule, within what the law allows.
> - A volatility problem calls for a change in investments or plan design.

## Finding the real problem

The first statement of a problem usually comes from one person and reflects their position. The actuary tests it in three ways:

- Ask what decision depends on the answer, and what would happen if nothing were done.
- Look for the cause behind each symptom, by asking why until the answer is something that can be changed.
- Ask other stakeholders how they see it.

> [!example]- A health insurer reports that claims rose 12% last year. What should be asked before raising premiums? {Example}
> Membership rose 5%, and the average cost per member rose by the rest.
>
> > [!answer]-
> > - Cost per member rose $1.12/1.05 - 1 = 6.7\%$, so part of the increase is only growth.
> > - The next question is why cost per member rose: price, use of services, or a change in who is insured.
> > - If the new members are older, the problem may be the rate structure rather than the overall rate level.

## Cost of a poor definition

Every later stage depends on the first. A model that answers the wrong question can be built, validated and documented correctly, and still be useless. A changed definition late in a project means repeating the work, which is why the definition should be written down and agreed with the client before design begins.

When a financial security system fails, the review often finds a risk that was left out of the definition. An insurer that defined a product's problem as "price the expected claims" would miss the risk that policyholders surrender when interest rates rise.

> [!trap] Defining the problem as the missing solution
> "We need a new model" states a solution. The problem is whatever the present model can't do, and it may have a cheaper answer.
