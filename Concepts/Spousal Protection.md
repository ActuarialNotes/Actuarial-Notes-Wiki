---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:43a75a20791ec47c52680a0ca6bbfd0660b3739943b20996b97edb86ba08cc3b
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 44 and 46, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08"
    - "Pension Benefits Standards Act, 1985 (Canada), s. 22, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Spousal Protection.md
---

**Spousal Protection** is the set of pension rules that give a member's spouse a right to part of the pension. The rules apply when the pension starts, when the member dies and when the couple separates. They exist because a member could otherwise choose a form of pension that leaves the spouse with nothing.

## When the pension starts

A member with a spouse must receive a joint and survivor pension. In Ontario and under the federal act, at least 60% of the pension must continue to the spouse after the member's death. The member's own pension can be reduced so that the joint pension costs the plan the same as the normal form. The reduced pension is

> $$P_J = P \times \frac{\ddot{a}_x^{(12)}}{\ddot{a}_x^{(12)} + 0.60\,\ddot{a}_{x|y}^{(12)}}$$

- $P$ is the pension under the plan's normal form, here for the member's life only.
- $\ddot{a}_x^{(12)}$ is the value of $\$1$ a year, paid monthly, for the member's life.
- $\ddot{a}_{x|y}^{(12)}$ is the value of $\$1$ a year paid to the spouse, aged $y$, after the member's death.

> [!example]- What joint and survivor pension replaces this life pension? {Example}
> A member is entitled to $\$30{,}000$ a year for life from 65. The life annuity is worth 14.0 and the annuity to the spouse after the member's death is worth 3.5.
>
> > [!answer]-
> > - The joint form costs $14.0 + 0.60(3.5) = 16.1$ for each $\$1$ a year.
> > - The member receives $30{,}000(14.0/16.1) = \$26{,}087$ a year.
> > - After the member's death, the spouse receives $0.60(26{,}087) = \$15{,}652$ a year.

## Waiving the right

The couple can choose another form if the spouse agrees in writing. In Ontario the waiver must be signed within the 12 months before the pension starts, on the form approved by the regulator or in a domestic contract, and it can be cancelled until the first payment (section 46). The timing rule stops a spouse from signing the right away decades before the choice matters.

## Before the pension starts

If the member dies first, the spouse is entitled to the [[Commuted Value|commuted value]] of the pension, ahead of any named beneficiary. See [[Death Benefit]]. Money that a member moves to a [[Life Income Fund]] stays protected, and withdrawals from it often need the spouse's consent.

## On separation

The pension earned during the relationship is family property that can be divided. See [[Marriage Breakdown]]. A spouse who is living separate and apart from the member when the pension starts has no right to the joint and survivor form in Ontario.

> [!trap] Assuming the member always loses
> The plan pays the same expected value under either form. If the plan's normal form already includes a 60% survivor pension, there is no reduction at all.
