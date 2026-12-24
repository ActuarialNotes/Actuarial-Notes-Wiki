---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9996a0242e918d7afc12575e13db848e1720b1ab46eb007deeb010ee5479d110
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Preferred Provider Network.md
---

A **Preferred Provider Network** is a group of doctors, hospitals, pharmacies or other providers that agree to a payer's prices and terms in return for being the providers its members are encouraged or required to use. The payer is an insurer, an employer or a benefit manager.

The exchange is a lower price for a larger volume. If the network gives a discount $\delta$ off the usual price and a share $s$ of the members' use moves into it, the payer's saving, as a share of its cost before the network, is

> $$s\,\delta$$

It falls by any extra cost, such as a lower coinsurance that rewards members for using the network.

> [!example]- What does this pharmacy network save the plan? {Example}
> A drug plan reimburses 80% of $\$2{,}000{,}000$ of prescriptions. A network offers 8% off, and half of the use would move to it. To attract members, the plan would pay 85% of the cost in the network.
>
> > [!answer]-
> > - The plan pays $0.80 \times 2{,}000{,}000 = \$1{,}600{,}000$ now.
> > - Use in the network costs $1{,}000{,}000 \times 0.92 = \$920{,}000$, and the plan pays $0.85 \times 920{,}000 = \$782{,}000$.
> > - Use outside it still costs the plan $0.80 \times 1{,}000{,}000 = \$800{,}000$.
> > - The plan pays $\$1{,}582{,}000$ in total and saves $\$18{,}000$, or 1.1%. The better coinsurance takes most of the 4% discount.

## How a network steers members

- An **open** network accepts any provider that agrees to the terms. A **closed** network admits only those the payer picks, which can win a deeper discount.
- Members may be steered by lower cost sharing in the network, or by receiving little or nothing outside it.
- The network can also set quality rules, such as nurse support for patients on specialty drugs.

## Pharmacy networks in Canada

Canadian provinces pay for doctors and hospitals, so preferred provider networks there are mainly for drugs. A pharmacy in the network accepts a lower markup and dispensing fee. Closed networks are used mostly for specialty drugs, which cost more than $\$10{,}000$ a year. Fewer than 2% of claimants use them, and they made up about 28% of private drug spending in 2023.

The arguments are about access. A closed network can force a patient to change pharmacies or drive further, and pharmacists say it breaks up a patient's care. Insurers answer that the discount keeps plans affordable.

Ontario's *Insurance Act* was amended in 2025 to require an insurer that reimburses drugs under a group contract to offer the same terms to every pharmacy willing to accept them. In the consolidation of December 2026 the section was not yet in force. The insurer could still set a maximum dispensing fee and markup, and would have to disclose them on request.

> [!example]- A plan ends its closed network and offers the same maximum markup to every pharmacy. What could change for the plan's cost? {Example}
> - Pharmacies gave a discount in return for a promised volume. If any pharmacy can join, none is promised more patients, so the discount may shrink.
> - The maximum markup still limits what the plan pays, wherever the member goes.
> - The plan's saving then depends on where the maximum is set and not on steering members.

## Networks in the United States

In the United States a network covers hospitals and doctors as well as drugs, and defines the kind of plan. An HMO pays only for care in its network, except in emergencies. A PPO pays less for care outside it ([[Health Insurance Plans]]). Employers and insurers use the network's negotiated prices as the allowed amount, and actuaries estimate the discount from each network's contracts and claims.

Countries where the government owns the hospitals or sets every price, as in much of the United Kingdom's system, leave a private payer less to negotiate. Networks matter most where providers set their own prices.

> [!trap] Comparing networks by discount alone
> A 30% discount from a high price list can cost more than 20% off a lower one. Compare the allowed amount for the same services, and the share of members' care each network would capture.
