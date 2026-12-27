---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:11d8c1fe3c2b53b6189721860bc78e4b0cbde56b284f666ec23d2ece6c962b27
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 14 and 81.0.1, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08"
    - "Ontario, R.R.O. 1990, Regulation 909, s. 21.1(2), sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Plan Conversion.md
---

A **Plan Conversion** is an amendment that changes the type of benefit a pension plan provides, most often from [[Defined Benefit Plan|defined benefit]] (DB) to [[Defined Contribution Plan|defined contribution]] (DC). Sponsors convert to fix their future cost and to pass investment and longevity risk to members.

The main choice is how much of a member's service the change covers.

| Design | Service before the change | Service after | Effect on the sponsor |
|:--|:--|:--|:--|
| New members only | DB continues | DB for existing members, DC for new ones | Risk falls slowly over decades |
| Future service | The DB pension earned so far stays, with or without future raises | DC | No new DB accruals, but the old liability remains |
| Past and future service | Each member may exchange the DB pension for a DC account | DC | The liability falls by the amounts exchanged |

Pension already earned is protected. In Ontario an amendment that would reduce an accrued pension or its [[Commuted Value|commuted value]] is void (*Pension Benefits Act*, section 14), so members are asked to choose before past service is exchanged. Regulation 909, section 21.1 refers to a member "who elects to convert".

> [!example]- What happens to this member who exchanges past service? {Example}
> An Ontario member's accrued DB pension has a commuted value of $\$310{,}000$. The most that the *Income Tax Regulations* let the plan move to a DC account for that pension is $\$265{,}000$. The plan's transfer ratio is 1.
>
> > [!answer]-
> > - $\$265{,}000$ goes to the DC account, with no tax now.
> > - The other $310{,}000 - 265{,}000 = \$45{,}000$ can't stay in the plan's DC side. Section 21.1 lets the member have it paid out, and it is taxable income.
> > - The member now carries the investment and longevity risk on the whole amount.

## What the actuary measures

- **Funding.** The going-concern liability changes, because salary growth and future [[Ancillary Benefit|ancillary benefits]] may no longer apply to past service. An amendment that changes the unfunded liability or the solvency deficiency needs a report to the regulator (Regulation 909, section 3).
- **Deficits.** A plan that isn't fully funded on a [[Solvency Valuation|solvency basis]] can't pay the exchanged amounts in full without lowering the security of the members who stay, unless the employer pays in the difference.
- **Fairness.** Older members lose most, since DB accruals are worth more near retirement while DC contributions are usually level. Sponsors often protect them or give extra contributions for a time.

## Conversion to a jointly sponsored plan

Ontario also has rules for turning a single-employer DB plan into a [[Jointly Sponsored Pension Plan|jointly sponsored plan]], for public sector and prescribed plans (section 81.0.1 of the Act). The notice to members must say that they may have to pay toward deficits, that benefits may be reduced on wind-up and that the [[Pension Benefits Guarantee Fund]] won't cover them.

> [!trap] Expecting a conversion to erase the deficit
> Closing the DB side stops new accruals. The benefits already earned still have to be paid, and the special payments for them continue.
