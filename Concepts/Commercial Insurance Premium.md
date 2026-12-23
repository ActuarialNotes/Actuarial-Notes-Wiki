---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:505144b399b8f848c3e43f97e7362524b8c09202f648a78b769bde450e887c09
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Commercial Insurance Premium.md
---

A **Commercial Insurance Premium** is the price an organization pays for insurance on its property, liability, vehicles or employees. It is built from the insured's classification and its [[Exposure Base|exposures]], coverage by coverage. For a coverage rated by class, the premium before any adjustment for the individual risk is

> $$\text{Manual premium} = \sum_{i} r_i \times \frac{E_i}{u}$$

- $r_i$ is the rate for class $i$, which reflects the type of business, the territory, the limit and the deductible.
- $E_i$ is the insured's exposure in class $i$.
- $u$ is the unit the rate is quoted on, such as $\$100$ of payroll or $\$1{,}000$ of sales.

> [!example]- What does this wholesaler pay for general liability at the start of the policy, and what is due after the audit? {Example}
> The rates per $\$1{,}000$ of sales are $\$2.10$ for the warehouse class and $\$5.00$ for the installation class. The wholesaler estimates sales of $\$6{,}000{,}000$ and $\$900{,}000$ in the two classes. The audit after the policy ends finds $\$7{,}500{,}000$ and $\$900{,}000$.
>
> > [!answer]-
> > - The estimated premium is $2.10 \times 6{,}000 + 5.00 \times 900 = 12{,}600 + 4{,}500 = \$17{,}100$. This is the deposit premium.
> > - The final premium is $2.10 \times 7{,}500 + 5.00 \times 900 = 15{,}750 + 4{,}500 = \$20{,}250$.
> > - The wholesaler owes the difference, $20{,}250 - 17{,}100 = \$3{,}150$.

## Factors that affect the premium

**The insured.** The size of the organization and the type of business it runs come first. A woodworking shop has more fire hazards than an office. A large organization has many exposures, and may keep part of the risk itself through a [[Self-Insured Retention|self-insured retention]] or a [[Captive Insurance Company|captive]].

**The property.** Three things decide the losses to expect from a building and its contents:

1. The details of the property, such as construction, occupancy, protection and location.
2. The causes of loss that could damage it.
3. The amount that could be lost.

**The coverage bought.**

| Choice | Effect on the premium |
| --- | --- |
| Causes of loss | The basic form costs least, the broad form more and the special form most |
| Limit | A higher limit costs more, through [[Increased Limits]] factors in liability |
| [[Deductible]] | A higher deductible costs less |
| Endorsements | Added cover costs more, and an added exclusion may cost less |
| Package | Property and liability in one policy usually cost less than two separate policies |

**Loss control.** Removing a hazard, or installing sprinklers or alarms, lowers the expected loss and can lower the premium.

## Exposure bases and the premium audit

| Coverage | Usual exposure base |
| --- | --- |
| Commercial property | Amount of insurance |
| General liability | Sales, payroll, area or units |
| Commercial auto | Vehicles |
| Workers compensation | Payroll (remuneration) |

Sales and payroll are not known until the policy ends. The premium shown at the start is a **deposit premium** on estimated exposures, and a [[Premium Audit|premium audit]] finds the actual exposures and sets the final premium. The final premium is never below the policy's [[Minimum Premium|minimum premium]].

## From manual premium to the premium charged

Commercial risks in one class still differ, so the manual premium is usually adjusted:

1. [[Experience Rating]] multiplies it by a factor based on the insured's own past losses.
2. [[Schedule Rating]] adds credits and debits for features the class doesn't capture, such as management and safety programs.
3. A premium discount reflects that expenses are a smaller share of a large premium.
4. Fixed charges, such as an **expense constant** for issuing the policy and keeping its records, are added.

A large insured may agree to a [[Retrospective Rating|retrospective]] premium that depends on the losses of the policy period itself. [[Commercial Lines Rating]] gives the formula for the adjusted premium and compares these plans.

> [!trap] Treating the quoted premium as final
> The premium on the declarations page is an estimate wherever the exposure is sales, payroll or a changing fleet. An insured whose payroll grows owes more after the audit even though it had no claims, and one whose payroll shrinks gets some back.
