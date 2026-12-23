---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:135bff8499b31eec69f7f242e9d1e7f0ebf7d8160233d1f8fd90cf9ff117d52c
  sources:
    - "Cappelletti, Usage-Based Insurance and Telematics (SOA study note, May 2025), pp.1-12, sha256:db60198cae953a706ebc7ec772ead8ee4119cef8d1a524c45bed6ecc67c39613 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-ubi-telematics.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Telematics.md
---

**Telematics** is the use of a device in or on a vehicle to record how, when and where it is driven and to send that data to an insurer. The insurer uses the data for [[Usage-Based Insurance|usage-based insurance]] (UBI), an auto policy whose premium depends on the vehicle's actual use. The data are of two kinds:

1. **Driving conditions:** time of day, day of the week, location, type of road and road conditions.
2. **Driver behaviour:** distance, speed, hard braking, rapid acceleration and sharp cornering.

Traditional variables, such as age, sex and territory, stand in for these. Telematics measures the driving itself.

## Pay as you drive and pay how you drive

| Design | What sets the price | What the insurer must collect |
| --- | --- | --- |
| **Pay as you drive** (PAYD) | Distance driven | Distance alone |
| **Pay how you drive** (PHYD) | Distance and the driver's behaviour and conditions | Speed, braking, cornering, time of day and location |

A simple pay-as-you-drive premium is

> $$P = F + r\,m$$

- $F$ is the fixed charge, for losses and expenses that do not depend on distance, such as theft while parked.
- $r$ is the rate per kilometre or mile.
- $m$ is the distance driven in the policy period.

> [!example]- A policy charges \$300 plus 5 cents a mile. What do drivers of 6,000 and 15,000 miles pay? {Example}
> - The first driver pays $300 + 0.05 \times 6{,}000 = \$600$.
> - The second pays $300 + 0.05 \times 15{,}000 = \$1{,}050$.
> - The average driver covers 12,000 miles and pays $300 + 0.05 \times 12{,}000 = \$900$. A flat premium of $\$900$ would charge the first driver $\$300$ more.

## Devices

| Device | Strengths | Weaknesses |
| --- | --- | --- |
| Professionally installed box | Most reliable data, hardest to tamper with | Most expensive |
| Plug-in dongle | Low cost, the driver installs it | Can be unplugged |
| Smartphone app | Cheapest, and can be used as a trial before a costlier device | Easiest to manipulate, drains the battery, cannot read the car's own systems unless linked to them |
| Built in by the manufacturer | Nothing to install | Many cars lack it, and makers record and calibrate the data differently |

## Benefits

- **Insurer:** premiums closer to each driver's cost, better drivers attracted and kept, and data that help settle claims, such as the speed and force of a crash.
- **Policyholder:** a premium the driver can lower by driving less or better, feedback on habits, and help after a crash or a theft.
- **Society:** fewer kilometres driven and fewer crashes, so less congestion and lower emissions.

A driver cannot change a rating variable such as sex or age. Telematics can replace some of the weight on those variables with one the driver controls, which is a common argument for it where sex is restricted or criticized as a rating variable.

## Issues for regulators and insurers

- **Privacy.** Location and time-of-day data show where a person lives, works and goes. Regulators ask for consent, a stated purpose and limits on how long data are kept and who may see them.
- **[[Unfair Discrimination|Unfair discrimination]].** A scoring model may contain a rating factor the state prohibits. A surcharge for night driving also falls on shift workers, who may have no other choice and may have lower incomes.
- **Transparency.** Scoring models are often proprietary, so neither the driver nor the regulator can easily check how a score became a premium.
- **Data ownership.** The insurer has usually owned the data, while consumer groups say the driver should. A driver who cannot take the data to another insurer is less able to shop around.
- **[[Adverse Selection|Anti-selection]].** Low-risk drivers join first because they expect a discount. The drivers left in the traditional program are then worse than average, and its rates must rise.

A regulator may treat the two designs differently. PAYD rewards driving less and needs only distance, so it raises few privacy concerns, and a regulator may encourage it. PHYD needs behaviour and location data, and that same regulator may refuse it. California has taken this position. Others allow PHYD with conditions. Ontario has required a program to be voluntary and to give discounts only.

> [!trap] Counting every UBI discount as lower losses
> The first drivers to enrol were already better than average. Their low loss ratio is partly selection, and discounts on it must be paid for by higher rates on the drivers who stay out. Only a change in how the enrolled drivers drive lowers the total losses.
