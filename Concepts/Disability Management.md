---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:04f7e5ceaa0c02216e67459586d1f4572157a96dee8e0ce2667b902e132aa852
  sources:
    - "Ontario, Workplace Safety and Insurance Act, 1997, ss. 40, 41, sha256:46db98f82ba75a06eaf77b55776463fe4742b894b6a41bd10c1d120ee93144d1 — https://www.ontario.ca/laws/docs/97w16_e.doc"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Disability Management.md
---

**Disability Management** is the coordinated effort by an employer, an insurer and health providers to prevent disability, support an employee who is off work, and bring the employee back safely and early. It aims to shorten absences that can be shortened. It is separate from claims adjudication, which decides whether a benefit is payable.

Its parts follow the course of an absence:

| Stage | What is done |
| :--- | :--- |
| Prevention | Safe work, early help for strain and mental health, review of the causes of absence |
| Early contact | Someone speaks to the employee in the first days and explains the process |
| Case management | The treatment plan, the job's demands and the obstacles to return are reviewed together |
| Return to work | Modified duties, reduced hours or a gradual return, then a review |
| Longer cases | Rehabilitation or retraining for other work |

> [!example]- What can the plan do for a warehouse worker with a back injury who can sit and walk but not lift? {Example}
> - The worker can't do the full job, but can do part of it. The medical form should describe the restrictions and not only say "off work".
> - The employer offers inventory work with no lifting, at half days for two weeks and then full days.
> - The worker stays connected to the workplace and earns some income, and the insurer pays a reduced benefit.
> - The plan is reviewed as the worker improves, until the usual duties can be resumed.

## Measuring the value

With $N$ claims a year, an average benefit of $B$ a month and a program that shortens the average claim by $\Delta$ months at a cost of $K$, the yearly net saving is

> $$N \, B \, \Delta - K$$

This counts only the benefits. Shorter absences also save overtime, replacement staff and training.

> [!example]- Does this program pay for itself? {Example}
> A self-insured short-term disability plan has 90 claims a year, with an average length of 2.4 months and an average benefit of $\$3{,}200$ a month. A program costing $\$75{,}000$ a year is expected to shorten the average claim by 15%.
>
> > [!answer]-
> > - The average claim shortens by $0.15 \times 2.4 = 0.36$ months.
> > - Benefits fall by $90 \times 3{,}200 \times 0.36 = \$103{,}680$.
> > - The net saving is $103{,}680 - 75{,}000 = \$28{,}680$.
> > - The program breaks even at a reduction of $75{,}000/(90 \times 3{,}200 \times 2.4) = 10.9\%$, so the result depends heavily on the 15% assumption.

## When the cause is covered by workers' compensation

An injury at work is managed under different rules, set here by Ontario's *Workplace Safety and Insurance Act, 1997*.

- **The board decides.** The workers' compensation board decides entitlement and pays the benefit. The group insurer's role is to pay any top-up and reduce its own benefit.
- **Both sides must cooperate.** The employer and the worker must stay in contact, look for suitable work and give the board information (s. 40).
- **Re-employment.** An employer that regularly employs 20 or more workers must offer to re-employ a worker who had at least one year of continuous employment, in the old job or a comparable one (s. 41). The duty lasts until the earliest of two years after the injury, one year after the worker can do the essential duties of the old job, and age 65.
- **Penalty.** An employer that fails can be charged up to the worker's net average earnings for a year.
- **Cost.** The claim can affect the employer's workers' compensation premium, so the saving from an early return goes to the employer and not to the group plan.

If it isn't clear whether an illness was caused by work, a worker can wait months for the board's decision. Many group plans pay in the meantime, and the member signs an agreement to repay the benefit if the board accepts the claim.

## Legal limits

- The [[Human Rights Legislation#Duty to accommodate|duty to accommodate]] applies to every disability, whatever its cause, up to undue hardship.
- The employer may ask what the employee can and can't do. The diagnosis is protected by [[Privacy Law|privacy law]].
- The worker's own doctor, the insurer and the employer can disagree. A written job description and a clear list of restrictions settle most disagreements.

> [!trap] Counting every early return as a success
> An employee who returns before being ready may relapse, and a recurrence within the plan's recurrence period restarts the benefit without a new waiting period. Track how many employees are still at work after six months and not only the dates of return.
