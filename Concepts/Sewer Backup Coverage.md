---
aliases:
  - Sewer Back-Up Coverage
  - Sewer Backup Insurance
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ae09c7d7b290d3b8a48a17b7316b037a652d572dde1fbaf0e88815c183ccfe6c
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Sewer Backup Coverage.md
---

**Sewer Backup Coverage** is an optional add-on to a home insurance policy that covers damage from water or sewage backing up into the home through sewers, drains or plumbing systems. It is one of three kinds of water coverage a Canadian homeowner can have:

| Coverage | The water it covers | On the policy |
| :--- | :--- | :--- |
| Water damage | Sudden and accidental water damage inside the home, such as water escaping from plumbing | Usually included |
| Sewer backup | Water or sewage backing up through sewers, drains or plumbing systems | Optional add-on |
| Overland flood | Excessive rainfall or snowmelt, and lakes, rivers and other fresh water overflowing and entering the home | Optional add-on |

Before 2013, when overland [[Flood Insurance|flood insurance]] was largely unavailable, sewer backup was the coverage a homeowner could buy against flood-related water. [[Overland Flood Coverage|Overland flood coverage]] has been widely available since 2015. [[The State of the Flood Insurance Market in Canada (IBC - 2026)|IBC (2026)]] notes that sewer backup losses are often closely associated with extreme rainfall events, when the municipal sewers cannot handle the water.

Sewer backup is one of the ways [[Basement Flooding|basement flooding]] happens.

## What the coverage pays

Sewer backup coverage can carry its own [[Deductible|deductible]] $d$ and a [[Policy Limit|limit]] $u$ lower than the home's value. For a loss $L > d$, the payment is

> $$\text{Payment} = \min(L - d,\ u)$$

The homeowner pays the rest, $L - \text{Payment}$, which is the home's [[Protection Gap|protection gap]] for the loss.

> [!example]- A basement backup does $\$39{,}000$ of damage. The coverage has a $\$1{,}000$ deductible and a $\$25{,}000$ limit. What does the insurer pay? {Example}
> - The loss after the deductible is $39{,}000 - 1{,}000 = \$38{,}000$.
> - That is more than the limit, so the insurer pays $\$25{,}000$.
> - The homeowner pays $39{,}000 - 25{,}000 = \$14{,}000$.

The loss is the average claim of the July 2024 flash floods in Toronto and southern Ontario, in [[2024 Summer of Catastrophe across Canada (IBC - 2025)|IBC's one-year claims update]]. In those floods much of the damage to homes came from sewer backup, and some residents had a limit on the water damage coverage they had bought.

## Backwater valves

A mainline backwater valve in the sewer lateral at the foot of the basement wall lets sewage flow only out of the house, and closes when sewage moves toward the basement. [[Protect your home from basement flooding (ICLR - 2011)|ICLR's homeowner guide]] says installing one may reduce the cost of insurance or be required as a condition of insurability. Some municipalities subsidize installation, as the City of Hamilton does through its [[Hamilton Climate Action Strategy Implementation Update (City of Hamilton - 2026)|Protective Plumbing Program]]. A valve is a form of [[Risk Mitigation|risk mitigation]] that lowers the expected loss the coverage is priced on.

> [!example]- In a storm, sewage comes up through a basement floor drain and rainwater pours in through a window well. Which coverage pays for each? {Example}
> - Sewage coming up through the floor drain is backing up through the plumbing system, so sewer backup coverage pays for it.
> - Rainwater entering through the window well is rainfall entering the home, so overland flood coverage pays for it.
> - A homeowner with only sewer backup coverage is paid for the first and not the second.

> [!trap] Sewer backup is not flood coverage
> A homeowner with the sewer backup add-on is not covered for rainwater or river water entering the home. That needs overland flood coverage. After the 2024 Ontario floods, some residents had sewer backup coverage but not overland, so part of their damage was not covered.
