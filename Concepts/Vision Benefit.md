---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6a64ebe494254c34b83df014cecd6ea9d15a1f29b1a5e0a4936f45af0fd09262
  sources:
    - "MetLife Federal Vision Plan 2027 FEDVIP brochure (OPM), sections 3-7, sha256:ea00fe45d5a28d2a8e485aa74bca99bb91c5afda808472f7629e68d29a7a33ae — https://www.opm.gov/healthcare-insurance/healthcare/plan-information/plans/pdf/2027/brochures/02AP-12.pdf"
    - "SOA, GH 101 Curated Past Exam Solutions, PDF p.134, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf"
    - "45 CFR 146.145(b)(3), limited excepted benefits, sha256:df064351c428a9ed846ebcc9b63c09dcce72e53d657626d6828bd873a3a832df — https://www.law.cornell.edu/cfr/text/45/146.145"
    - "42 USC 18022(b)(1)(J), pediatric oral and vision care, sha256:4a322609875dfa988bf2364120059f8b82dc8c1e765a84131977a1b9d685b8ad — https://www.law.cornell.edu/uscode/text/42/18022"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Vision Benefit.md
---

A **Vision Benefit** is coverage that pays for routine eye exams and for glasses or contact lenses. Treatment of eye disease or injury belongs to the medical plan. A vision plan pays for services at a set frequency, usually with these pieces:

| Service | Typical benefit |
| --- | --- |
| Eye exam | One a year, for a small copay |
| Lenses | One pair each year or two, after a materials copay |
| Frames | An **allowance**, a fixed dollar amount toward the price |
| Contact lenses | An allowance, in place of glasses |
| Extras and laser surgery | A discount from network providers |

For frames bought in the network, the member pays

> $$\text{Member pays} = \text{Copay} + (1 - d)\,(R - A)^+$$

- $R$ is the retail price of the frames.
- $A$ is the frame allowance.
- $d$ is the network's discount on the part of the price above the allowance.
- $(\cdot)^+$ is zero if the value inside is negative.

> [!example]- What does a member pay for $\$210$ frames inside and outside the network? {Example}
> The plan has a $\$25$ materials copay, a $\$130$ frame allowance and a 20% network discount above the allowance. It repays $\$60$ for frames bought outside the network.
>
> > [!answer]-
> > - In the network, the price is $210 - 130 = \$80$ above the allowance.
> > - The member pays $25 + 0.80 \times 80 = \$89$.
> > - Outside the network, the member pays the shop $\$210$ and gets $\$60$ back, for a cost of $\$150$.

## Funding and cost

Vision claims are small and predictable. An exam or a pair of glasses is a cost most members can foresee, so the plan works partly as a way to budget and to buy at network prices. The cost per member per month (PMPM) is built from how often each service is used:

> $$\text{PMPM} = \frac{1}{12}\sum_j f_j\, n_j$$

- $f_j$ is the annual number of services of type $j$ per member.
- $n_j$ is the plan's net cost per service, after copays.

> [!example]- How much does the plan save by covering glasses every two years? {Example}
> The network charges the plan $\$70$ for an exam and $\$180$ for glasses. Members pay a $\$10$ exam copay and a $\$25$ materials copay. Each year, 45% of members have an exam and 40% buy glasses. The actuary expects 25% to buy glasses each year if the plan covers them every second year.
>
> > [!answer]-
> > - Exams cost $0.45 \times (70 - 10)/12 = \$2.25$ PMPM.
> > - Glasses each year cost $0.40 \times (180 - 25)/12 = \$5.17$ PMPM, for a total of $\$7.42$.
> > - Glasses every two years cost $0.25 \times 155/12 = \$3.23$ PMPM, for a total of $\$5.48$.
> > - The change saves **\$1.94** PMPM. The use of glasses does not halve, because some members already bought them less often than once a year.

## Controlling cost and selection

- **Frequency limits** cap how often each benefit is paid.
- **Allowances** leave the cost of expensive frames with the member. A fixed allowance also covers less of the price each year as prices rise.
- **Networks** trade volume for lower prices. Outside the network, the plan pays only a schedule amount.
- **One choice of eyewear.** A member takes glasses or contact lenses in a benefit period.
- **Low prices for optional extras** give the member a discount without a claim on the plan.

A voluntary vision plan attracts people who already wear glasses, which is [[Adverse Selection|adverse selection]]. The insurer counters it with a minimum enrolment or a plan the employer pays for.

## Vision and medical coverage

| Care | Paid by |
| --- | --- |
| Routine exam for glasses, lenses and frames | Vision plan |
| Contact lenses that are medically necessary | Vision plan, often in full |
| Glaucoma, cataract surgery, eye injury | Medical plan |

In the United States, vision cover under a separate policy, or that members may decline, is an **excepted benefit**, free of many federal rules for medical plans. Children's vision care is among the essential health benefits for individual and small-group medical coverage.

> [!trap] Treating an allowance as a percentage
> A $\$130$ allowance pays at most $\$130$, whatever the frames cost. When prices rise the member bears the whole increase above it.
