---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:032c7c138d3b0da31d4516f488318d5c188916d3b0de0d7a3b73918cc30c5224
  sources:
    - "Justice Canada, Personal Information Protection and Electronic Documents Act, s. 4 and Schedule 1, principles 4.1 to 4.10, sha256:4ffd5d846583ed3322b4de5819d97bd2e2f0c28fe50832e005946cb79c0f3ca3 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-8.6.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Privacy Law.md
---

**Privacy Law** is the law that governs how an organization may collect, use, disclose and keep personal information, which is information about an identifiable individual. Insurers and [[Plan Sponsor|plan sponsors]] hold some of the most sensitive kinds: medical records, earnings, family details and claims.

In Canada, the federal *Personal Information Protection and Electronic Documents Act* (PIPEDA) applies to personal information an organization handles in commercial activities, and to employees' information in federally regulated businesses. Provinces have their own private-sector and health-information statutes. The federal act sets out ten principles in its Schedule 1:

| Principle | What it asks for |
| :--- | :--- |
| Accountability | Someone in the organization answers for compliance, including for data sent to a third party |
| Identifying purposes | The purpose is stated when or before the information is collected |
| Consent | The individual knows and agrees |
| Limiting collection | Only what the purpose needs |
| Limiting use, disclosure and retention | No new use without new consent, and no keeping beyond the need |
| Accuracy | Correct, complete and current enough for the purpose |
| Safeguards | Security that fits the sensitivity of the information |
| Openness | Policies are available to the public |
| Individual access | People can see and correct their own information |
| Challenging compliance | A complaint can be made to the person accountable |

> [!example]- An employer asks its group insurer which employees are taking antidepressants. What should the insurer do? {Example}
> - The members gave the information to have their drug claims paid. Telling the employer is a different purpose, so it needs the members' consent.
> - Drug records are sensitive, so the consent would have to be express.
> - The insurer refuses, and can offer totals by therapeutic class if the group is large enough that no one can be identified.

## Consent

The form of consent depends on how sensitive the information is and what the person would reasonably expect. Medical records are almost always sensitive, so they call for express consent, such as a signed form. An individual may withdraw consent, on reasonable notice and subject to legal or contractual limits. A disabled member who withdraws consent to share medical evidence may leave the insurer unable to decide the claim.

An organization may not refuse a service because someone won't agree to a use the service doesn't need.

## Effect on group plans

- **Enrolment.** Forms ask only for what sets eligibility and premium, and health questions go to the insurer and not to the employer.
- **Claims management.** The employer is told whether a disability claim is approved and what work the employee can do. The diagnosis stays with the insurer.
- **Service providers.** A plan that uses an administrator, a pharmacy benefit manager or a cloud service remains accountable for the information, and protects it by contract.
- **Renewal reports.** Experience for a small group is given in totals, because one large claim can identify a person.
- **[[Self-Insurance|Self-insured plans]].** The employer pays the claims, which makes it more tempting to look at them. The same limits apply.

> [!example]- What information should the disability insurer give this employer? {Example}
> An employee is off work with a back injury, and the insurer has a surgeon's report that also describes an unrelated condition. The employer wants the report to plan the employee's return.
>
> > [!answer]-
> > - Planning a return to work is a proper purpose, but it needs only the employee's restrictions, such as no lifting over 5 kg, and the expected dates.
> > - The report contains more than that, including a condition with no bearing on the work.
> > - With the employee's consent, the insurer sends the restrictions and dates, and keeps the report.

> [!trap] Treating consent to one use as consent to all
> A signature on a claim form allows the insurer to decide that claim. Using the same file for marketing, or giving it to the employer, is a new purpose and needs new consent.
