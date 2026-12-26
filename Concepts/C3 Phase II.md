---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:a20ec2d94ec4c62411f8055b37f5bd212ef294e9bda3c6635b7f84702851211b
  sources:
    - "NAIC, 2023 Life and Fraternal Risk-Based Capital Forecasting and Instructions, LR027, pp.81-84, sha256:a103b8f3770a10e7c7d39c20f4ee5ef6942629f956fd9864492557de15511e0a — https://www.in.gov/idoi/files/indrbclf23.pdf"
    - "NAIC, risk-based capital instructions excerpt for the C-3 field test (LR027, dated September 14, 2026), LR027, pp.5-8, sha256:0c65b7ebe22fc2a4ec3d0860b46442167b783e2f53b4d3435e8424ac88a71057 — https://content.naic.org/sites/default/files/inline-files/rbc-instructions-excerpt-for-c3-field-test-20261008.pdf"
    - "NAIC, LR027 instructions for C3 Phase II, exposure of January 29, 2026, paragraphs A to F, with the changes marked, sha256:d49a336af31a0885af76f382ef77201d4ae34bac92afe327a716352a86fbd434 — https://content.naic.org/sites/default/files/inline-files/C3P2%20updates%2020260129.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/C3 Phase II.md
---

**C3 Phase II** is the part of the U.S. life [[Risk-Based Capital|risk-based capital]] (RBC) formula that sets capital for variable annuities with guarantees, using stochastic scenarios. The insurer projects its assets and guarantees over many paths of equity returns and interest rates, and its capital reflects the worst of them. An insurer that ignores tax in the projection calculates the requirement, after tax, as

> $$\text{RBC} = 25\%\Big[(\text{CTE}_{98} + \text{ASPA} - SR)(1 - t) - (SR - TR)\,t\Big]$$

- $\text{CTE}_{98}$ is the average of the largest $2\%$ of the scenario reserves, a [[Risk Measure#Tail Value at Risk|tail value at risk]].
- $\text{ASPA}$ is the additional standard projection amount, the add-on that VM-21 requires after a projection on its own prescribed assumptions.
- $SR$ is the statutory reserve the insurer holds, and $TR$ is its [[Tax Reserve|tax reserve]]. The term $(SR - TR)\,t$ can't be more than the deferred tax asset on these contracts that the statutory balance sheet leaves out.
- $t$ is the federal corporate income tax rate.

A **scenario reserve** is what the insurer needs today to get through one scenario: its starting assets plus the greatest present value of the accumulated deficiency at any year-end. The method is the one VM-21 uses for the reserve ([[Principles-Based Reserving]]), which averages the largest $30\%$ instead. The requirement can't be less than zero. The formula is the same in the National Association of Insurance Commissioners (NAIC) [instructions for 2023](https://www.in.gov/idoi/files/indrbclf23.pdf) (page LR027) and in its [text dated September 14, 2026](https://content.naic.org/sites/default/files/inline-files/rbc-instructions-excerpt-for-c3-field-test-20261008.pdf), an excerpt posted for a field test.

> [!idea] The idea
> The reserve covers the bad scenarios and the capital goes part of the way to covering the very bad ones, so both come from one set of projections.

> [!example]- What is the C3 Phase II requirement for this variable annuity block? {Example}
> An insurer runs $500$ scenarios. The ten largest scenario reserves, in $\$$ millions, are $4{,}120$, $3{,}860$, $3{,}540$, $3{,}310$, $3{,}150$, $3{,}020$, $2{,}910$, $2{,}840$, $2{,}790$ and $2{,}730$. The additional standard projection amount is $45$, the statutory reserve is $2{,}650$, the tax reserve is $2{,}550$ and the tax rate is $21\%$. The limit on the tax term doesn't apply.
>
> > [!answer]-
> > - The largest $2\%$ of $500$ scenarios is ten scenarios, so $\text{CTE}_{98}$ is their average, $3{,}227$.
> > - The amount above the reserve is $3{,}227 + 45 - 2{,}650 = 622$.
> > - After tax it is $622(0.79) = 491.4$.
> > - The tax reserve adjustment is $(2{,}650 - 2{,}550)(0.21) = 21.0$.
> > - The requirement is $25\%(491.4 - 21.0) = 117.6$ after tax.

## Steps in the calculation

1. Generate scenarios of interest rates and fund returns.
2. Project premiums, fees, claims, expenses and hedges in each, and find its scenario reserve.
3. Average the largest $2\%$ to get $\text{CTE}_{98}$.
4. Apply the formula. For contracts whose reserve uses VM-21's **Alternative Methodology**, the requirement uses it too, with published factors in place of projections.
5. Take off the phase-in amount, if the insurer has chosen a phase-in.
6. Divide by $1 - t$ to put the amount on a pre-tax basis, and split it between interest rate risk and market risk.

There are two ways to deal with tax. Under the **Macro Tax Adjustment** the projection ignores tax, and the formula above allows for it. Under **Specific Tax Recognition** tax is part of the projected cash flows, and the requirement is

> $$\text{RBC} = 25\%\,(\text{CTEAT}_{98} + \text{ASPA} - SR)$$

- $\text{CTEAT}_{98}$ is the average of the largest $2\%$ of the scenario reserves after tax.

The **Total Asset Requirement** is the VM-21 reserve plus the RBC amount. In the example, if the $2{,}650$ held is the VM-21 reserve, it is $2{,}767.6$.

## The new scenarios of 2026

VM-21's requirements for economic scenarios change in 2026. In the NAIC's text dated September 14, 2026, an insurer may phase in their effect. The phase-in amount is the rise in the requirement at the end of 2025 when the same business is measured under the new rules. The insurer leaves out two thirds of it at the end of 2026 and one third at the end of 2027.

> [!example]- What is the requirement at the end of 2026 with a phase-in? {Example}
> At the end of 2025 an insurer's requirement was $\$90$ million under the old rules and would have been $\$120$ million under the new ones. At the end of 2026 the new rules give $\$126$ million.
>
> > [!answer]-
> > - The phase-in amount is $120 - 90 = 30$.
> > - The requirement is $126 - \tfrac{2}{3}(30) = \$106$ million.

## Where it enters the life RBC formula

The life formula groups the risks that tend to move together, and combines the groups with a square root:

> $$C_0 + C_{4a} + \sqrt{(C_{1o} + C_{3a})^2 + (C_{1cs} + C_{3c})^2 + C_2^2 + C_{3b}^2 + C_{4b}^2}$$

| Charge | Risk |
| :--- | :--- |
| $C_0$ | Insurance affiliates and off-balance-sheet items |
| $C_{1o}$, $C_{1cs}$ | Asset risk: common stock ($cs$) and all other assets ($o$) |
| $C_2$ | Insurance risk |
| $C_{3a}$, $C_{3b}$, $C_{3c}$ | Interest rate risk, health credit risk and market risk |
| $C_{4a}$, $C_{4b}$ | Business risk |

The market risk part of C3 Phase II is $C_{3c}$. It is added to the common stock charge inside the square, because both suffer when equities fall. The interest rate part goes into $C_{3a}$. An operational risk charge of $3\%$ of the total, less $C_{4a}$ and not below zero, is added after the square root, and the Authorized Control Level is half of the total.

> [!example]- How much does a market risk charge of $\$180$ million add to total RBC? {Example}
> The other charges, in $\$$ millions, are $C_0 = 20$, $C_{1o} = 400$, $C_{1cs} = 150$, $C_2 = 300$, $C_{3a} = 100$, $C_{3b} = 10$, $C_{4a} = 30$ and $C_{4b} = 20$.
>
> > [!answer]-
> > - Without it, the total is $50 + \sqrt{500^2 + 150^2 + 300^2 + 10^2 + 20^2} = 652.5$.
> > - With it, the second group is $150 + 180 = 330$, and the total is $720.4$.
> > - The charge adds $67.9$, well under half of its $180$, because the larger risks are assumed not to move with it.

## The original standard

The method the American Academy of Actuaries proposed in 2005 set the Total Asset Requirement at $\text{CTE}_{90}$, the average of the worst $10\%$ of scenarios. The capital was the whole excess over the statutory reserve. The current rule looks further into the tail and then takes a quarter of the excess. Older study material uses the $\text{CTE}_{90}$ version.

> [!example]- What is $\text{CTE}_{90}$ if the ten worst of $100$ scenarios need $\$0$, $0$, $0$, $3$, $7$, $12$, $22$, $38$, $58$ and $100$ million? {Example}
> - The worst $10\%$ is all ten, which add up to $240$.
> - $\text{CTE}_{90} = 240/10 = \$24$ million.

> [!trap] Taking the full excess of $\text{CTE}_{98}$ over the reserve as capital
> Only $25\%$ of the after-tax excess is required. The full excess belongs to the original $\text{CTE}_{90}$ method.
