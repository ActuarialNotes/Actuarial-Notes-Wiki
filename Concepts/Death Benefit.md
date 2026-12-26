---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:5b76bcd7c1820e8f39425bec5564508996542cd7b5dc2a137ee027b84e973faf
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, s. 48, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08"
    - "Pension Benefits Standards Act, 1985 (Canada), s. 23, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml"
    - "Income Tax Regulations, C.R.C., c. 945, 8503(2), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Death Benefit.md
---

A **Death Benefit** is an amount that a pension plan pays because a member has died. Canadian pension law sets a minimum for a death before the pension starts and another for a death afterwards.

## Death before the pension starts

The spouse is entitled to at least the [[Commuted Value|commuted value]] of the pension that the member had earned. Section 48 of Ontario's *Pension Benefits Act* lets the spouse choose among three forms:

- a lump sum
- a transfer to a registered retirement savings arrangement
- an immediate or deferred pension of at least the same value

If there is no spouse, or the spouse has waived the right, the value goes to the named beneficiary or to the estate.

> [!example]- What is this member's spouse owed? {Example}
> A member dies at 50 with an earned pension of $\$15{,}000$ a year from 65. A commuted value of $\$1$ a year from 65 is 6.80 at age 50. An immediate annuity for the spouse, aged 48, costs $\$18.50$ for each $\$1$ a year.
>
> > [!answer]-
> > - The commuted value is $15{,}000 \times 6.80 = \$102{,}000$, and the spouse can take it as a lump sum.
> > - As an immediate pension it would be $102{,}000/18.50 = \$5{,}514$ a year for life.
> > - The two are worth the same. The pension is smaller than $\$15{,}000$ because it starts 15 years earlier.

## Death after the pension starts

What is paid depends on the form of the pension.

| Form | Paid after the member's death |
|:--|:--|
| Life only | Nothing |
| Life with a guarantee period | The payments left in the period |
| [[Joint Life\|Joint and survivor]] | A share of the pension, for the spouse's life |

A member who has a spouse when the pension starts must take a joint and survivor pension of at least 60%, unless both sign a waiver. See [[Spousal Protection]].

## Cost to the plan

The commuted value on death before retirement means that the plan gains nothing when a member dies young. An actuary can then value the pension with no mortality before retirement, because the death benefit and the pension released have about the same value. In a plan whose law or terms give less, each death before retirement produces a mortality gain.

The federal act lets a plan reduce its death benefit by the part of an employer-paid group life insurance benefit that goes to the survivor, if the Superintendent approves. It can never fall below the member's own contributions with interest.

> [!trap] Paying the beneficiary ahead of the spouse
> A member may name a child as beneficiary, but the spouse's right comes first. The beneficiary is paid only if there is no eligible spouse or the spouse has given up the right.
