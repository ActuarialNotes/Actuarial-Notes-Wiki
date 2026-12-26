---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:3c8f757578aaec90c51b23a7b6acbdc322b600c9c4ebac01b7e916008b82b467
  sources:
    - "Principles Underlying Actuarial Science (SOA, 2008), Sections 2 and 4, printed pp. 23, 38-45; sha256:aa0b3993136bbec18c43bd2f50d29840b4b94fcc598c0a3b031405921639e31f — https://www.soa.org/globalassets/assets/files/edu/edu-2012-c4-1.pdf"
    - "SOA, Fundamentals of Actuarial Practice objectives, modeling and monitoring sections; sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Financial Security System.md
---

A **Financial Security System** is an arrangement in which participants can transfer the financial consequences of [[Risk|risks]] to a provider in return for a payment. The payment, called the **consideration**, may be a [[Premium|premium]], a contribution or a tax.

| System | Provider | Consideration |
| :--- | :--- | :--- |
| Insurance | An insurance company | Premiums |
| Life annuity | An insurance company | A single premium or a series of premiums |
| Employer [[Pension Plan\|pension plan]] | The plan | The employer's contributions |
| Government health program, such as Medicare | The government | Taxes |

Part of the consideration can often be invested until benefits are paid, and the investment income is another source of money for the system.

> [!example]- A company buys fire insurance and also installs sprinklers. Which of the two is a financial security system? {Example}
> - The insurance is. The company pays a premium and the insurer takes on the cost of a fire.
> - The sprinklers are not. They reduce the risk, but nobody else takes it on.
> - Self-insurance is not one either, because the company keeps the risk.

## Mandatory and voluntary systems

In a **mandatory** system every member of a specified group must take part. In a **voluntary** system each can choose.

| | Mandatory | Voluntary |
| :--- | :--- | :--- |
| Obligations set by | A law, regulation or employment agreement, for example | Usually a contract |
| Example | [[Social Insurance]] | Private insurance |
| Exposed to [[Adverse Selection\|adverse selection]] | No, for the risks it covers, because members can't opt out | Yes |

One arrangement can be both. An employer chooses its group insurer in a voluntary market, and its plan is mandatory for the employees if all must join.

> [!example]- Why can a voluntary health plan with one price for all ages lose its younger members? {Example}
> - Younger members expect lower claims, so the single price costs them more than they expect to receive.
> - If they leave, the average claim of those who remain rises.
> - A mandatory plan avoids this because the younger members can't leave.

## Meeting the obligations

Some combinations of considerations and assets are not enough to pay the benefits and expenses a provider has taken on. Three kinds of actuarial model address this:

- **[[Insurance Pricing|Pricing]]** finds the cost for an individual to take part.
- **[[Reserve|Reserving]]** finds the assets needed now to meet the system's obligations.
- **[[Funding]]** finds the capital needed in future, and allocates current and future assets to meet that need.

The existence of a system can change people's behaviour, which is [[Moral Hazard|moral hazard]]. If a dental plan pays for checkups in full but only part of other treatment, the number of checkups is very likely to change.
