---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:d388fda2f0fc678afcd05f9017be486a0ebff6eecd5480a2d4a20400b376c5c4
  sources:
    - "Ontario, R.R.O. 1990, Regulation 909, s. 18, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
    - "Pension Benefits Standards Act, 1985 (Canada), s. 12, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Annual Information Return.md
---

An **Annual Information Return** (AIR) is a yearly form in which a pension plan's administrator reports the plan's membership, contributions and basic facts to its [[Pension Regulator|pension regulator]]. Every registered plan files one, whether or not it had a valuation that year.

| Jurisdiction | Deadline |
|:--|:--|
| Ontario, plan with [[Defined Benefit Plan\|defined benefits]] | Nine months after the plan's year-end (Regulation 909, section 18) |
| Ontario, [[Defined Contribution Plan\|defined contribution]] benefits only | Six months after the year-end |
| Federal | Six months after the year-end, unless the Superintendent sets another date (*Pension Benefits Standards Act, 1985*, section 12) |

> [!example]- When are these two returns due? {Example}
> A company has two Ontario plans with June 30 year-ends. One is a defined benefit plan. The other provides only defined contribution benefits.
>
> > [!answer]-
> > - The defined benefit plan's return is due nine months after June 30, by March 31.
> > - The defined contribution plan's return is due six months after, by December 31.

## What it is used for

- **Supervision.** The regulator follows changes in membership and contributions between valuations.
- **Choosing the regulator.** The number of active members in each jurisdiction decides which regulator supervises the plan under the [[Agreement Respecting Multi-Jurisdictional Pension Plans]].
- **Tax.** The [[Canada Revenue Agency]] also wants a yearly return from a registered pension plan. Where the plan is registered with a pension regulator, the two share a **joint AIR**. The administrator files once, with the regulator, which sends the Agency its part. Form T244 is for plans with no pension regulator, such as those in Prince Edward Island.

## What it isn't

| Document | What it reports | How often |
|:--|:--|:--|
| Annual information return | Members, contributions and plan facts | Every year |
| [[Actuarial Valuation Report\|Valuation report]] | Liabilities, assets and required contributions | Usually every three years in Ontario |
| [[Pension Disclosure Requirements#Statements for members\|Annual statement]] | One member's own benefits, sent to that member | Every year |

The other yearly filings are on [[Pension Regulatory Filings]].

> [!trap] Mixing up the annual return and the annual statement
> The return goes to the regulator and covers the whole plan. The statement goes to each member and covers that member's benefits.
