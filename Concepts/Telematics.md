---
aliases:
  - Telematics Data
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:08ae50ae6a59eccd47abdb741e555b709e3ae4cdc34f25394a3ca63650ed3c54
  sources:
    - "SOA, Usage-Based Insurance and Telematics (Study Note, May 2025), PDF pp.3-12, sha256:db60198cae953a706ebc7ec772ead8ee4119cef8d1a524c45bed6ecc67c39613 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-ubi-telematics.pdf"
    - "FSRA, FSRA has Removed UBI Guidance to Allow More Competition and Innovation in the Auto Insurance Market (23 Nov 2020), sha256:adefb3b5b83b2ca16ab7b77af0cc9d94ccb6ff034d43b80d6ef28fb776d0d509 — https://www.fsrao.ca/newsroom/fsra-has-removed-ubi-guidance-allow-more-competition-and-innovation-auto-insurance-market"
    - "FSCO Bulletin A-05/13 (Oct 2013, archived), sha256:c686748c20e3d7a88baef30cbb0b683e5d0748f5acd6b8f49f094fbaada5c7dc — https://www.fsrao.ca/industry/auto-insurance-sector/guidance/guidance-archived/usage-based-automobile-insurance-pricing-ontario-2013"
    - "California Code of Regulations, title 10, s.2632.5(c)(2)(F), sha256:29b417b927d8380daf0960939720e3a8071ceabc76c9d442f2d25c4807b25ce3 — https://www.law.cornell.edu/regulations/california/10-CCR-2632.5"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Telematics.md
---

**Telematics** is the use of technology in a vehicle to measure how, when and where it is driven and to send that information to the insurer. It supplies the data behind [[Usage-Based Insurance|usage-based insurance]], in which the premium depends on the driving measured. Traditional rating uses proxies such as age and gender, while telematics measures the driving itself. Distance driven is added to the other rating variables and does not replace them. The data are of two kinds.

| Kind | What is measured |
|---|---|
| Driving conditions | Time of day, day of the week, location, type of road |
| Driving behaviour | Distance, speed, cornering, hard braking, rapid acceleration |

> [!example]- Which rating plan does each insurer have? {Example}
> Insurer A's device reports only the distance driven. Insurer B's device reports the distance, the time of day and every hard braking event.
>
> > [!answer]-
> > - Insurer A uses distance alone, so its plan is **pay as you drive** (PAYD).
> > - Insurer B also uses how and when the car is driven, so its plan is **pay how you drive** (PHYD).

## Devices

| Device | Advantage | Disadvantage |
|---|---|---|
| Professionally installed unit | Most reliable and hardest to tamper with | Most expensive |
| Plug-in unit (dongle) in the diagnostic port | Low cost | The driver can unplug it |
| Smartphone app | Cheapest | Easiest to manipulate, and less accurate |
| Device built in by the manufacturer | Nothing to install | Not calibrated alike across manufacturers |

## Benefits

- Premiums match each driver's expected losses more closely than premiums based on proxies.
- Low-mileage and careful drivers pay less, and drivers who see their own data have a reason to improve.
- An insurer without telematics loses its lowest-risk drivers to those that offer it, and its average loss cost rises through [[Adverse Selection|adverse selection]].

## Regulatory issues

- **Privacy.** Location and driving records are personal information, so regulators want the insurer to protect them and to say what it collects and how it uses the data.
- **Rate standards.** A telematics rate must meet the same test as any other rate, and cannot be excessive, inadequate or [[Unfair Discrimination|unfairly discriminatory]].
- **Transparency.** Insurers often treat the scoring model as proprietary, which conflicts with public [[Rate Filing|rate filings]].
- **Limits on the data used.** California lets an insurer use a telematics device to rate on the miles driven, but not to rate on driving behaviour or to collect the vehicle's location for rating. Some regulators prohibit the use of the time of day or of GPS tracking.
- **Discount-only programs.** Many programs only reduce the premium, because regulators accept a discount more readily than an increase. Ontario's 2013 bulletin set this out, together with voluntary enrolment, no use of the data in claims and no charge to the driver for the device. The regulator withdrew the bulletin in November 2020. New programs may charge more for risky driving, and each one still needs the regulator's approval. The 2013 rules are described in [[Usage-Based Insurance]].
