---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:3ecd5f401ed9d494ad546395ca7ef2e531ce95e180e0ee945697ca4d255f16ae
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, s. 39, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08"
    - "Pension Benefits Standards Act, 1985 (Canada), s. 21(3), sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Fifty Percent Rule.md
---

The **Fifty Percent Rule** is a pension standard that limits how much of a member's [[Defined Benefit Plan|defined benefit]] pension can be paid for by the member's own contributions. When a member leaves, dies or retires, the member's required contributions with interest can't pay for more than half of the value of the pension. The part above half is the excess, which is

> $$X = \max(0,\; A - 0.50 \times CV)$$

- $A$ is the member's required contributions since the rule began, with interest.
- $CV$ is the [[Commuted Value|commuted value]] of the pension earned over the same period.

The member receives the excess on top of the pension. In Ontario it is paid as a lump sum or transferred to a retirement account (section 39 of the *Pension Benefits Act*). Under the federal act, it is used to increase the pension (section 21).

> [!example]- How much excess does this member get, and what is the total settlement? {Example}
> A member aged 32 leaves an Ontario plan. Her contributions with interest are $\$34{,}000$ and the commuted value of her pension is $\$41{,}000$.
>
> > [!answer]-
> > - Her own money may pay for at most $0.50(41{,}000) = \$20{,}500$.
> > - The excess is $34{,}000 - 20{,}500 = \$13{,}500$.
> > - She is entitled to the commuted value and the excess, $41{,}000 + 13{,}500 = \$54{,}500$.
> > - Without the rule she would get $\$41{,}000$, and the employer would have paid only $\$7{,}000$ of it.

## Who gains from it

A young member's pension is far from being paid, so it has a small value today, and it can be worth less than the member's own contributions. The excess is largest for young members, for high contribution rates and when interest rates are high. For an older member, the commuted value is usually well above twice the contributions, and there is no excess.

> [!example]- Does the same rule help an older member? {Example}
> A member aged 57 has contributions with interest of $\$140{,}000$ and a commuted value of $\$390{,}000$.
>
> > [!answer]-
> > - Half of the commuted value is $\$195{,}000$.
> > - The contributions are less than that, so the excess is zero.

## Exceptions and interest

- The rule doesn't apply to voluntary contributions or to defined contribution benefits, because the employer never promised to pay for part of them.
- The federal act lets a plan skip the rule if it indexes deferred pensions by at least 75% of the rise in the Consumer Price Index less 1%. The indexation gives young leavers their protection another way.
- The contributions must earn at least a minimum rate of interest. A higher credited rate makes an excess more likely. See [[Employee Contribution]].

> [!trap] Refunding half of the contributions
> The test compares contributions with half of the commuted value. It doesn't give back half of what the member paid.
