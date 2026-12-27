---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:798a48fe19cb3885dc3679744adcb7c60c1b9228c9dbf28ea7cbf190899b9bef
  sources:
    - "IAA Risk Book, Actuarial Function (March 2023), pp. 4 to 11, sha256:04b54e707e2288aae219dba8d63893292518351e33108363a5204e8bedac09f4 — https://actuaries.org/app/uploads/2025/08/IAARiskBook_ActuarialFunction_2023-03.pdf"
    - "IAIS, Insurance Core Principles and ComFrame (December 2024), ICP 8, pp. 83 to 93, sha256:a380ef874c62e97932f4151abbb1b4f60623cb8b4171bf3769b2fcdbd32547f9 — https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf"
    - "Norton Rose Fulbright, Insurance Regulation in Asia Pacific (2025), Hong Kong and Singapore, sha256:9e1c6a6166f49b5e188ca686b0c5f6a95c02d4cbe00b7c5d73ba75517a74584d — https://www.nishimura.com/sites/default/files/articles/file/911.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Actuarial Function.md
---

An **Actuarial Function** is the part of an insurer that evaluates its technical provisions, pricing, capital adequacy and reinsurance, and advises the board on them. It is one of the four control functions in the international supervisory standards, beside [[Risk Management|risk management]], compliance and internal audit.

ICP 8 of the International Association of Insurance Supervisors (IAIS) asks for an effective function able to advise on at least:

1. Technical provisions.
2. Premium and pricing activities.
3. Capital adequacy.
4. [[Reinsurance]].
5. Compliance with the related laws and regulations.

A control function needs authority, independence and resources. It supports the board and senior management, who stay responsible for the insurer.

## Tasks under Solvency II

Article 48 of [[Solvency II]] lists the function's tasks:

| Area | Task |
| --- | --- |
| Technical provisions | Coordinate and oversee the calculation, and check that the methods, models and assumptions are appropriate |
| Data | Assess whether the data are sufficient and of good quality |
| Experience | Compare best estimates with what actually happened |
| Reporting | Tell the board how reliable and adequate the technical provisions are |
| Underwriting | Give an opinion on the overall underwriting policy |
| Reinsurance | Give an opinion on the adequacy of reinsurance arrangements |
| Risk management | Contribute to risk modelling and to the own risk and solvency assessment ([[ORSA]]) |

Other regimes set a narrower scope, and a narrower function gives the board and the supervisor less to rely on.

## Its place in the lines of defense

The function works mostly in the second of the [[Three Lines of Defense|three lines of defense]], where it oversees work others have done. Some of its members also calculate reserves or prices, which is first-line work. The insurer then separates the two groups, so that nobody reviews their own work.

> [!example]- Is the actuarial function's oversight sound in each insurer? {Example}
> 1. The head of the function sets the motor reserves and then signs the independent review of them.
> 2. The reviewers' bonus depends on the profit of the business unit they review.
> 3. A small insurer has one pricing actuary and hires a consulting actuary to review the reserves each year.
>
> > [!answer]-
> > - Insurer 1: no. The head reviews their own work, so there is no second line.
> > - Insurer 2: no. The pay gives reviewers a reason to accept low reserves. Their incentive pay should not depend on the unit they oversee.
> > - Insurer 3: yes. A small insurer may use an outside actuary, who did not set the reserves.

## Signing opinions

The regulator may require someone in the function to certify the technical provisions or sign a [[Statement of Actuarial Opinion|statement of actuarial opinion]]. It should then define when an opinion is needed, who is qualified to sign and what the opinion must contain.

The requirement differs by market:

| Market | Requirement |
| --- | --- |
| Hong Kong | An insurer writing long-term business has an [[Appointed Actuary|appointed actuary]] whom the regulator has approved in advance |
| Singapore | A life insurer has an appointed actuary and a non-life insurer has a certifying actuary, each approved by the regulator |
| European Union | The function reports to the board on technical provisions, underwriting policy and reinsurance |

In the financial statements, the actuary's opinion covers the actuarial liabilities. Management remains responsible for the statements as a whole.

> [!trap] Equating the function with one person or one title
> The actuarial function is a role in the insurer's governance. Its work may be shared among several people or bought from a consultant, and the person who leads it has no single international title.
