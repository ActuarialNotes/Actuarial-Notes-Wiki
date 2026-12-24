---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:2c0a97bcc007c0234c1f0f00d8e604be0f443cffd2a9ed05d279301af188a779
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Jointly Sponsored Pension Plan.md
---

A **Jointly Sponsored Pension Plan** (JSPP) is a contributory [[Defined Benefit Plan|defined benefit plan]] in which the members and the employers share both the control of the plan and the cost of any shortfall. The name is a legal one in Ontario, where it is defined in the *Pension Benefits Act*, and most Canadian JSPPs are large public sector plans.

To qualify under section 1(2) of the Ontario Act, a plan must meet these conditions:

- It provides defined benefits and requires members to contribute.
- Its documents require members to contribute toward any [[Going-Concern Valuation|going-concern]] unfunded liability and any reduced solvency deficiency, as well as the [[Normal Cost|normal cost]].
- It meets the criteria set by regulation.

Section 10(3) adds that the plan's documents must state what the members and the employers each owe, what happens if an employer withdraws, and what powers any trustees have.

> [!example]- What does each side pay when this JSPP has a shortfall? {Example}
> A JSPP's payroll is $\$400$ million. Its normal cost is 18% of pay and its valuation calls for special payments of $\$12$ million a year. The plan splits all contributions equally. Compare a plan with one sponsor, in which members pay 9% of pay and nothing more.
>
> > [!answer]-
> > - The special payments are $12/400 = 3\%$ of pay, so the total contribution is 21% of pay.
> > - In the JSPP, members and employers each pay 10.5% of pay, or $\$42$ million.
> > - With a single sponsor, members pay 9%, or $\$36$ million. The employer pays 12%, or $\$48$ million.
> > - The shortfall costs the members of the JSPP 1.5% of pay. In exchange, they have a say in how the plan responds.

## How the risk is shared

| | Single-employer plan | JSPP | [[Multi-Employer Plan\|Multi-employer plan]] |
|:--|:--|:--|:--|
| Who governs | The employer | Employers and members, usually through equal numbers of trustees | A board of trustees |
| Who pays for a shortfall | The employer | Both | Usually nobody: contributions are fixed and benefits can be cut |
| Accrued benefits can be reduced | No | Only on [[Plan Termination\|wind-up]], if the assets are not enough | Yes, where the law allows |

Many JSPPs also make part of the benefit depend on the plan's health. For example, they may promise [[Pension Indexation|indexation]] only when the plan is fully funded. The members can then choose between paying more and accepting smaller increases.

## Funding rules in Ontario

Ontario treats JSPPs differently from single-employer plans because members agree to share the cost and the sponsors are expected to last.

- For the ten JSPPs listed in section 1.3.1(3) of Regulation 909, the report may state a [[Solvency Valuation|solvency]] deficiency lower than the calculated one, down to zero, so they needn't fund it.
- The [[Pension Benefits Guarantee Fund]] doesn't cover JSPPs, and they don't pay its assessment.
- A JSPP can't use a [[Letter of Credit|letter of credit]] in place of solvency payments.
- A JSPP may elect not to provide [[Plan Member Rights#Grow-in|grow-in benefits]].

Because the plan depends on people who are still contributing, its main long-term risk is maturity. When pensioners outnumber contributors, each 1% loss on the assets needs a much larger increase in the contribution rate.

> [!trap] Calling every contributory plan jointly sponsored
> Members of most defined benefit plans contribute a fixed rate, and the employer pays the balance. A plan is jointly sponsored only if the members must also pay toward the deficits.
