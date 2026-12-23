---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7709c187d2c8cf0f87eb46d9b2f02a966c8b003e01f2738fea93c8771c81db10
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/ERISA.md
---

**ERISA**, the Employee Retirement Income Security Act of 1974, is the U.S. federal law that sets the rules for benefit plans that private employers and unions provide. It covers pension plans and welfare plans. A welfare plan provides health, disability, death or similar benefits, either through insurance or from the [[Plan Sponsor|plan sponsor]]'s own funds.

ERISA doesn't require an employer to offer a plan. It sets duties for the plans that exist:

1. **Disclosure.** Members receive a description of the plan, and the plan files an annual report with the Department of Labor.
2. **Fiduciary conduct.** The people who run the plan must act for its members.
3. **Claims procedures.** A denied claim must be explained and can be appealed.
4. **Enforcement.** Members can sue for benefits, and the Department of Labor can enforce the law.

It doesn't apply to government plans, to most church plans, or to plans kept only to comply with workers' compensation, unemployment or disability insurance laws.

## Preemption of state law

ERISA replaces state laws that relate to employee benefit plans, with an exception for state laws that regulate insurance. A self-funded plan can't be treated as an insurer under state insurance law. The result depends on how the plan is funded:

| | Fully insured plan | Self-funded plan |
| :--- | :--- | :--- |
| Federal law (ERISA and the federal health plan rules) | Applies to the plan | Applies to the plan |
| State mandated benefits | Apply through the insurance policy | Don't apply |
| State rate and form regulation | Applies to the insurer | Doesn't apply |

A multiple employer welfare arrangement covers the employees of two or more employers. States can regulate its reserves and contributions even when it is self-funded.

> [!example]- Must this employer's plan cover infertility treatment? {Example}
> A private employer has offices in two states. One of them passes a law requiring every group health insurance policy to cover infertility treatment. The employer now insures its health plan and is considering [[Self-Insurance Funding|self-funding]] it.
>
> > [!answer]-
> > - The new law regulates insurance, so ERISA doesn't displace it.
> > - While the plan is insured, the policy issued in that state must include the benefit.
> > - If the plan is self-funded, state insurance law can't reach it, so the benefit is optional.
> > - Self-funding also lets the employer offer one set of benefits in both states.

## Fiduciary duties

A person is a fiduciary to the extent that they do any of the following:

- They have discretionary authority or control over the management of the plan, or any authority or control over its assets.
- They give investment advice on plan assets for a fee.
- They have discretionary authority or responsibility in administering the plan.

A fiduciary must:

1. Act solely in the interest of participants and beneficiaries, for the exclusive purpose of providing benefits and paying reasonable plan expenses.
2. Act with the care, skill, prudence and diligence of a prudent person familiar with such matters.
3. Diversify the plan's investments to minimize the risk of large losses, unless it is clearly prudent not to.
4. Follow the plan documents, as far as they are consistent with ERISA.

> [!example]- Did this benefits manager breach a fiduciary duty? {Example}
> A benefits manager chooses the administrator of a self-funded health plan. She picks one owned by her brother, whose fee is 30% above two other bids for the same service. The fee is paid from plan assets.
>
> > [!answer]-
> > - Choosing the administrator uses discretionary authority over the plan, so she is acting as a fiduciary.
> > - The choice served a relative and not solely the participants.
> > - Plan assets may pay only reasonable expenses, and nothing supports a fee 30% above the other bids.
> > - She breached the duties of loyalty and prudence.

## Plan documents for members

ERISA requires a **summary plan description** (SPD). The [[Affordable Care Act]] added a **summary of benefits and coverage** (SBC). Both describe the plan in language the average member can understand.

| | SPD | SBC |
| :--- | :--- | :--- |
| Required by | ERISA | Affordable Care Act |
| Purpose | States members' rights and obligations under the plan | Lets a person compare coverages |
| Length | No limit | At most 4 pages, in a uniform format |
| Contents | Plan administrator, eligibility, funding source, circumstances that lead to loss of benefits, claim and appeal procedures | Uniform definitions, cost sharing, exceptions and limitations, examples of common benefit scenarios, contact for questions |
| Timing | Within 90 days of becoming a participant | Before enrolment |

A material reduction in health benefits must be described to members within 60 days after it is adopted.

## Claims and appeals

Every plan must give written notice of a denied claim with the specific reasons, and a full and fair review by a named fiduciary. Federal rules set the longest times allowed for a group health plan:

| Claim | First decision | Time to appeal |
| :--- | :--- | :--- |
| Urgent care | 72 hours | 180 days |
| Pre-service | 15 days | 180 days |
| Post-service | 30 days | 180 days |

The Affordable Care Act added an external review by an independent organization after the plan's own appeals. It also counts a rescission of coverage as a denial that can be appealed.

## Continuation coverage

Amendments to ERISA made by the Consolidated Omnibus Budget Reconciliation Act (COBRA) let members of a group health plan keep their coverage after a **qualifying event** that would end it. Employers with fewer than 20 employees are exempt.

| Qualifying event | Longest coverage |
| :--- | :--- |
| Termination of employment, other than for gross misconduct, or reduced hours | 18 months |
| Death of the employee, divorce, the employee's entitlement to Medicare, or a child ceasing to be a dependent | 36 months |

A member has at least 60 days to elect the coverage. The most the plan may charge is

> $$C = 1.02 \times P$$

- $C$ is the monthly charge to the member.
- $P$ is the full cost of coverage for an active member in the same situation, including the employer's share.

> [!example]- What does continuation coverage cost this former employee in total? {Example}
> An employee is laid off on January 1 and elects continuation coverage on February 10. The employer paid $\$480$ and the employee $\$120$ of the monthly cost of coverage. The cost rises by 5% on the next January 1. The employee keeps the coverage for the longest period allowed.
>
> > [!answer]-
> > - A layoff is a termination without gross misconduct, so coverage lasts 18 months.
> > - The election on February 10 is within 60 days, so coverage runs from January 1.
> > - The full cost is $480 + 120 = \$600$, so the charge is $1.02 \times 600 = \$612.00$ a month in the first year.
> > - In the second year it is $612 \times 1.05 = \$642.60$ a month.
> > - The total is $12 \times 612.00 + 6 \times 642.60 = \$11{,}199.60$.

> [!trap] Charging 102% of the employee's contribution
> The 102% applies to the full cost of coverage, the employer's share plus the employee's share. In the example, $1.02 \times 120 = \$122.40$ leaves out the $\$480$ the employer used to pay.
