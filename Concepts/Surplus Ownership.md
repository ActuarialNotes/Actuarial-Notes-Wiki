---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:f6ddbebeb6ceb0db27ed011adb0f10ed5c3d5db2588f184db67acabf610c680b
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 77.11, 78 and 79, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08"
    - "Pension Benefits Standards Act, 1985 (Canada), s. 9.2, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml"
    - "Pension Benefits Standards Regulations, 1985 (Canada), s. 16(2), sha256:8870c0b56d35d163a83c6a0257e15c477d5c5d17a1e0aa4928e17254730f73fb — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-87-19.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Surplus Ownership.md
---

**Surplus Ownership** is the question of who is entitled to the assets a pension plan holds beyond what its benefits need. The answer depends on the plan's documents and trust history first, and then on the law of the [[Pension Regulator|jurisdiction]].

The question arises because the two sides carry different risks. The employer of a [[Defined Benefit Plan|defined benefit plan]] pays for deficits, so it says that a surplus is its own past overpayment. Members answer that the contributions were part of their pay and went into a trust for them.

## Taking surplus from an ongoing plan

In Ontario, a payment to the employer needs both an entitlement and the regulator's consent. The entitlement comes from the plan's documents, a court order, or a written agreement that includes at least two thirds of the members (*Pension Benefits Act*, sections 77.11 to 79). If the plan text says nothing, it is read as prohibiting withdrawals of surplus that arose after 1986 while the plan continues.

Some surplus must also stay in the plan. The amount kept is the larger of

> $$2\,(NC + P) + 0.05\,L \quad\text{and}\quad 0.25\,L$$

- $NC$ is the plan's yearly [[Normal Cost|normal cost]].
- $P$ is the provision for adverse deviations on the normal cost.
- $L$ is the plan's liabilities.

The federal rule keeps the larger of twice the employer's normal cost and 25% of solvency liabilities. An employer without a clear entitlement needs the consent of at least two thirds of the members and two thirds of the others with a claim.

> [!example]- How much surplus can this employer ask for? {Example}
> An Ontario plan has liabilities of $\$80$ million and assets of $\$112$ million on the prescribed basis. Its normal cost is $\$3$ million and the provision on it is $\$0.3$ million. The plan text gives surplus to the employer.
>
> > [!answer]-
> > - The surplus is $\$32$ million.
> > - The first test keeps $2(3.0 + 0.3) + 0.05(80) = \$10.6$ million. The second keeps $0.25(80) = \$20$ million, which is larger.
> > - The employer can apply for up to $32 - 20 = \$12$ million. It still needs notice to members and the regulator's consent.

## Surplus on wind-up

When a plan ends, all benefits are settled first and then the surplus is divided. In Ontario, if the documents don't give it to the employer, surplus that arose after 1986 goes to the members and former members in proportion. The employer and members often agree to split it, because a court case would cost both sides time and money.

## Leaving surplus in the plan

An employer that can't withdraw a surplus may still use it by taking a [[Contribution Holiday|contribution holiday]], or by improving benefits. No money leaves the plan, so the conditions are lighter. If it does nothing, the surplus stays as a cushion against later losses, and a very large one can stop deductible contributions under the [[Allowable Surplus|income tax limit]].

> [!trap] Assuming that a holiday proves ownership
> A right to take a contribution holiday isn't a right to withdraw surplus. The plan's text may allow one and forbid the other, and the law sets separate conditions for each.
