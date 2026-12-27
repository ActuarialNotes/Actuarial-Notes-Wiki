---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5d0bf5a543dead4f02a7d9846028824dadcfdd773eee36c77505310f6b742add
  sources:
    - "IAA Risk Book, Actuarial Function (March 2023), pp. 4 to 10, sha256:04b54e707e2288aae219dba8d63893292518351e33108363a5204e8bedac09f4 — https://actuaries.org/app/uploads/2025/08/IAARiskBook_ActuarialFunction_2023-03.pdf"
    - "IAIS, Insurance Core Principles and ComFrame (December 2024), 8.3 and 8.6, pp. 83 to 93, sha256:a380ef874c62e97932f4151abbb1b4f60623cb8b4171bf3769b2fcdbd32547f9 — https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Three Lines of Defense.md
---

A **Three Lines of Defense** model divides responsibility for an insurer's risks among those who take them, those who oversee them and those who give independent assurance. It is a standard way to organise [[Risk Management|risk management]] and [[Internal Control|internal control]]. No line checks its own work.

| Line | Role | Who | An actuary's work there |
| --- | --- | --- | --- |
| First | Owns, manages and reports on risks | Operational management | Designing products, setting prices, calculating reserves |
| Second | Oversees risks | Risk management, compliance, risk committees, much of the [[Actuarial Function|actuarial function]] | Reviewing the reserves, giving an opinion on the underwriting policy |
| Third | Gives independent assurance | Internal audit, external audit | Testing the reserves for the external auditor |

> [!example]- Which line of defense is each of these actuaries working in? {Example}
> 1. An actuary prepares a rate filing for the homeowners product.
> 2. An actuary in the actuarial function challenges the assumptions behind the liability reserves.
> 3. A consulting actuary working for the external auditor makes an independent estimate of the reserves.
> 4. An actuary on the risk committee checks that each unit stays within its catastrophe limit.
>
> > [!answer]-
> > - Actuary 1: first line. The filing is part of writing and managing the business.
> > - Actuary 2: second line. The actuary oversees reserves that someone else set.
> > - Actuary 3: third line. The work gives assurance from outside operations and oversight.
> > - Actuary 4: second line. Monitoring limits is oversight.

## Keeping the lines apart

An actuary's line depends on the task, so the same person can move between lines. The insurer therefore needs rules:

- **Separate duties.** The person who sets a reserve does not also carry out its second-line review.
- **Direct reporting.** The second and third lines can report to the board without going through the unit they review.
- **Independent pay.** Incentive pay for oversight staff does not depend on the results of the unit they oversee.

A small insurer may not have enough actuaries to separate the lines, so it can use an outside consulting actuary for the second or third.

## What supervisors do with the lines

Supervisors pay most attention to the actuarial function's oversight role in the second line. They test that the function works and avoid repeating its calculations. An insurer whose function is effective can expect less intrusive supervision, because the supervisor can rely on more of its work.

> [!trap] Placing every actuary in the second line
> The actuarial function's oversight is second-line work, but pricing and reserving are first-line work and an auditor's actuary is in the third. Name the task before naming the line.
