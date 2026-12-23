---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5ccedef4339c07cf68871ca58df0d51c066dfd691dca18e2fe50e0f34720caac
  sources:
    - "BCBS FEP Vision 2027 brochure, Sections 3-5 and 7 — https://www.fepblue.org/-/media/PDFs/Brochures/2027/BCBS-Vision_2027-Brochure.pdf (sha256 dc9a85b64567de96ebc78f75d16b12387dd44f4d61cbd1925fc0832daebdb8c2)"
    - "Cabral, Claim Timing and Ex Post Adverse Selection (2013 working paper, author hosted at NYU Stern), abstract, pp. 1-3, 13-15 — https://pages.stern.nyu.edu/~agavazza/cabral.PDF (sha256 c10bd2ca0af5608d1f6cebdbffe8551db1c2bcf654ce81e1dad462bc0b2fbcbe)"
    - "45 CFR 146.145 (Cornell LII copy), (b)(1), (b)(3)(i) and (iii) — https://www.law.cornell.edu/cfr/text/45/146.145 (sha256 df064351c428a9ed846ebcc9b63c09dcce72e53d657626d6828bd873a3a832df)"
    - "What OHIP covers (Ontario, updated 2026-11-09), whole page — https://www.ontario.ca/page/what-ohip-covers (sha256 d630f173c3414c68ae11a47f39f59b6e28dec042d0e9f0f4c9dcd0add42c5a6a)"
    - "Canada's health care system (Health Canada), whole page — https://www.canada.ca/en/health-canada/services/canada-health-care-system.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), p. 8 (PDF p. 20), pure premium = frequency x severity — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Vision Benefit.md
---

A **Vision Benefit** is the part of a benefits program that pays for routine eye care: eye exams, eyeglass lenses, frames and contact lenses. It is often a separate plan with its own network of eye doctors and optical shops. Treatment of eye disease or injury is normally a medical claim.

The benefit is a schedule. Each item has a copay or an allowance, and a limit on how often it is covered. These are the terms at an independent network provider of one 2027 plan offered to U.S. federal employees, the Standard Option of Blue Cross Blue Shield FEP Vision:

| Item | How often | Member pays |
| :--- | :--- | :--- |
| Eye exam | Once a year | Nothing |
| Standard lenses | One pair a year | \$10 copay |
| Frames | Once a year | Cost over a \$160 allowance, less a 20% discount |
| Contact lenses, in place of glasses | Once a year | Cost over a \$140 allowance, less a 15% discount |

For an item with an allowance, the member's cost is

> $$K = (1 - d)\,\max(P - A,\ 0)$$

- $P$ is the retail price.
- $A$ is the allowance.
- $d$ is the network discount on the amount above the allowance.

> [!example]- What does this member pay for an exam and new glasses? {Example}
> A plan covers an exam in full, standard lenses after a $\$20$ copay, and frames up to an allowance of $\$160$ with 20% off the excess. The member has an exam and buys standard lenses and $\$220$ frames in the network.
>
> > [!answer]-
> > - The exam costs the member nothing, and the lenses cost $\$20$.
> > - The frames cost $(1 - 0.20)(220 - 160) = \$48$.
> > - The member pays $\$68$ in total.

## Cost to the plan

As for any coverage, the expected cost per member is [[Frequency|frequency]] times [[Severity|severity]], summed over the items covered:

> $$E = \sum_k u_k\,b_k$$

- $u_k$ is the share of members who use item $k$ in the year ([[Utilization|utilization]]).
- $b_k$ is the plan's average payment for it.

> [!example]- What does the frame benefit cost per member per year at each frequency? {Example}
> The plan's average payment for frames is $\$130$. With frames covered every second year, 25% of members use the benefit in a year. The actuary expects 35% if they are covered every year.
>
> - Every second year, the cost is $0.25(130) = \$32.50$ per member.
> - Every year, it is $0.35(130) = \$45.50$, an increase of 40%.

## Network and selection

The plan negotiates rates with its network. A member who goes out of network may be paid only up to a fee schedule, or not at all.

Where people can put off care until they have better coverage, a voluntary plan is open to [[Adverse Selection|adverse selection]]. The evidence comes from [[Dental Benefit#Adverse selection|dental plans]], and buying new glasses can often wait in the same way.

## United States and Canada

In the U.S., limited-scope vision benefits under a separate policy, or otherwise not an integral part of the group health plan, are *excepted benefits*, which fall outside many of the federal rules for group health plans.

In Canada, glasses and contact lenses are generally left to private plans or the patient, with some provincial help for certain groups. Public coverage of eye exams depends on the province. In Ontario in 2026 the [[Provincial Health Plan|provincial plan]] pays for one major exam every 12 months for people 19 or younger and one every 18 months for people 65 or older, and for others only if they have a listed medical condition.
