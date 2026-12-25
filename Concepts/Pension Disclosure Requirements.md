---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:afa351e8558c849f60c2effcbb6d99ddd49c68ff8972477f9c79a9d200ab15c4
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 27 to 29, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08"
    - "Ontario, R.R.O. 1990, Regulation 909, ss. 38, 40, 41 and 44, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
    - "Pension Benefits Standards Act, 1985 (Canada), s. 28, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension Disclosure Requirements.md
---

**Pension Disclosure Requirements** are the rules that say what a pension plan's administrator must tell members, when, and which records members may inspect. They let members check their own benefits, judge how well the plan is funded and choose in time when they leave or retire.

The deadlines below come from the Ontario *Pension Benefits Act* with its Regulation 909, and the federal *Pension Benefits Standards Act, 1985* (PBSA). Other provinces have rules of the same kind with their own dates.

| Event | Ontario | PBSA |
|:--|:--|:--|
| A new member joins | Explanation of the plan within 60 days of starting work, for someone eligible at once (section 38 of the Regulation) | Explanation within 60 days (section 28) |
| Each year | Statement to every member | Statement within six months of the plan's year-end |
| Membership ends | Statement within 30 days (section 41) | Statement within 30 days |
| Retirement approaches | Options at least 60 days ahead (section 44) | Statement on leaving, as above |
| Inspection of plan records | Free, once a year (section 29 of the Act) | Once a year |

> [!example]- Which deadlines did this administrator miss? {Example}
> An Ontario member leaves a company on March 3. The administrator sends the termination statement on April 20. Another member has told the administrator that she will retire on September 30, and gets her option form on August 25.
>
> > [!answer]-
> > - The termination statement was due within 30 days, by April 2. It was 18 days late.
> > - The retirement options were due at least 60 days before September 30, by August 1. They were 24 days late.
> > - Both members lost time to choose, so both failures matter even if the figures were right.

## Statements for members

A member's **annual statement** is a personal report of what the member has earned to date. In a defined benefit plan, section 40 of Ontario's Regulation 909 asks for these items, among others:

- the member's personal data, membership date and recorded spouse and beneficiary, so that errors can be reported
- the member's contributions for the year, and in total with interest
- the years of service and the yearly pension earned so far, payable at the normal retirement date
- the earliest date of an unreduced pension, if the plan has one
- the plan's transfer ratio, with an explanation of what it says about funding

In a [[Defined Contribution Plan|defined contribution plan]] the statement shows the contributions and the accumulated account instead. A [[Target Benefit Plan|target benefit]] member must also be told that benefits may be reduced and that the [[Pension Benefits Guarantee Fund]] doesn't cover them.

Former and retired members of Ontario plans get a statement too, at least every second year. A termination statement adds what the member can choose, such as a [[Commuted Value|commuted value]] transfer, and the deadline for choosing.

## Access to records

On request, a member can see the plan's text, its filed [[Actuarial Valuation Report|valuation reports]], its information returns and its investment policy. The administrator can't hand over other members' personal information along with them. A list of what must be shown therefore also sets the limit of what may be shown without consent.

> [!trap] Treating the annual statement as the entitlement
> The statement reports the administrator's records at one date. The plan text and the law set the benefit, so a mistake on a statement doesn't by itself change what the member has earned.
