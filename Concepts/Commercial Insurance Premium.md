---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:505144b399b8f848c3e43f97e7362524b8c09202f648a78b769bde450e887c09
  sources:
    - "General Insurance: U.S. Policies and Coverages (SOA study note GI-302, May 2025), sections 5-7, 9.1, sha256:e710307fdd99bb5b8d1f534597eae47a161787c3052c94806455c5b81a1db61d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-302-study-note-us-policies.pdf"
    - "Texas Department of Insurance, Commercial property insurance guide (cb021), sha256:c485b948ac74f8b10b2315cb31d450b4ff069780e204472c38a52a005a7b72d4 — https://www.tdi.texas.gov/pubs/consumer/cb021.html"
    - "IRMI Insurance Glossary, 'exposure base' (read 2026-12-23), sha256:497a6c177fd107b2baf31f6976e72ab7f2bb1060225d77b15b50889030f512b2 — https://www.irmi.com/term/insurance-definitions/exposure-base"
    - "IRMI Insurance Glossary, 'deposit premium' (read 2026-12-23), sha256:c8b19926c6e55c33010dd8ac9979e450051e6b5f98f43fba6c8de1b7a4e03dd6 — https://www.irmi.com/term/insurance-definitions/deposit-premium"
    - "IRMI Insurance Glossary, 'experience rating' (read 2026-12-23), sha256:eb7e1646946c45603bf9eeffffb675d92f53df6fea8d24c07961600a38b39cd0 — https://www.irmi.com/term/insurance-definitions/experience-rating"
    - "IRMI Insurance Glossary, 'schedule rating' (read 2026-12-23), sha256:19150bce532e5655aa1b2dfc838ef8c891279a6c7b0f1b0c0e0f00a05d619735 — https://www.irmi.com/term/insurance-definitions/schedule-rating"
    - "IRMI Insurance Glossary, 'premium discount' (read 2026-12-23), sha256:79bf1cb8c706a9b828c9511a3830237eb9353ec3f988136bd8b511c406300555 — https://www.irmi.com/term/insurance-definitions/premium-discount"
    - "IRMI Insurance Glossary, 'package policy' (read 2026-12-23), sha256:5facaa6ca9ec7e69a5d1749d0a9a3c26ed968a6a5a3fee89a6f898d6f5f8593c — https://www.irmi.com/term/insurance-definitions/package-policy"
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
