---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:240b29a343b483c24ebaf663d85c2a2f3e9754c7ee181675a29139ba03f265b5
  sources:
    - "CIA, Standards of Practice (revised April 1, 2026), 3260.07 and 3260.08, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Sensitivity Analysis.md
---

**Sensitivity Analysis** is a test of how much a calculated result changes when one input is changed and everything else stays the same. It shows which assumptions matter most and how far the result can be trusted.

A common summary is the percentage change in the result per unit of change in the input

> $$\text{Sensitivity} = \frac{V(x + h) - V(x)}{V(x)}$$

- $V(x)$ is the result at the base assumption $x$.
- $h$ is the size of the change.

> [!example]- How sensitive is this pension liability to its discount rate? {Example}
> A plan's liability is a single payment of $\$100$ million due in 14 years. The base discount rate is 5.5%. Test a rate 1% lower.
>
> > [!answer]-
> > - At 5.5% the liability is $100/1.055^{14} = \$47.26$ million.
> > - At 4.5% it is $100/1.045^{14} = \$54.00$ million.
> > - The increase is $\$6.74$ million, or 14.3%.
> > - The change is close to the duration of about 14 times the 1% change in the rate. It is a little more because of convexity.

## In a pension funding report

The CIA's Standards of Practice ask a Canadian funding report to show the effect of a discount rate 1% lower than the one used, with all other assumptions and methods unchanged:

- on the [[Going-Concern Valuation|going-concern]] liabilities and the [[Normal Cost|service cost]] (paragraph 3260.07)
- on the [[Hypothetical Wind-Up Valuation|hypothetical wind-up]] or [[Solvency Valuation|solvency]] liabilities (paragraph 3260.08)

The going-concern test changes only the liabilities. A real fall in interest rates would also raise the value of the plan's bonds, so the test overstates the damage to a plan that is hedged.

> [!example]- What does the test say about this plan, and what does it leave out? {Example}
> A plan has assets of $\$190$ million and going-concern liabilities of $\$200$ million. With a discount rate 1% lower, the liabilities are $\$228$ million. Bonds with a duration of 12 make up half of the assets.
>
> > [!answer]-
> > - The test shows liabilities up 14%, and the deficit going from $\$10$ million to $\$38$ million.
> > - If market yields fell 1%, the bonds would gain about $0.12 \times 95 = \$11.4$ million.
> > - Counting that, the deficit would be about $\$26.6$ million. The one-assumption test leaves out this offset.

## Related tests

| Test | What changes | What it answers |
|:--|:--|:--|
| Sensitivity analysis | One assumption, by a set amount | How much does this assumption matter? |
| [[Scenario Analysis\|Scenario analysis]] | Several assumptions together, in a consistent story | What happens if this future comes true? |
| [[Plausible Adverse Scenario\|Plausible adverse scenario]] | A believable bad outcome for one risk, on assets and liabilities | How exposed is the plan? |
| [[Stress Testing\|Stress testing]] | Severe changes | Can we survive an extreme event? |

A sensitivity says nothing about how likely the change is. Two inputs can also act together, so the effect of changing both isn't always the sum of the separate effects.

> [!trap] Reading a list of sensitivities as a forecast
> A 1% change in the discount rate and a 10% change in mortality aren't equally likely. Compare each effect with how far that assumption could reasonably move.
