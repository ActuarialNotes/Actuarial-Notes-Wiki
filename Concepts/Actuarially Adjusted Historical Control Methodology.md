---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b3c2c181e694f7f105ab4bd23ddb5fae6667a5db22240b7682345e535737a231
  sources:
    - "SOA (Duncan), Paper 6: An Actuarial Method for Evaluating Disease Management Outcomes (2005), pp.2-14, 17-21 — https://www.soa.org/globalassets/assets/files/research/projects/paper6-actuarial-methodology-for-evaluating-dm.pdf (sha256 943308be7017615515b160824e6e24f644465dce855b4a88b9572d3ceb99e03a)"
    - "SOA (Duncan, Owen, Dove), Paper 8: Testing Actuarial Methods for Evaluating Disease Management Savings Outcomes (2006), base case and Tables 5-6; summary table — https://www.soa.org/globalassets/assets/files/research/projects/paper_8_testingactuarial-methods.pdf (sha256 de33af8c548d570d91ce30895b230ae0a85afbc273f7306fcb062b616376d3ff)"
    - "SOA (Duncan), Paper 5: Evaluating Disease Management Savings Outcomes (2005), pp.4-15 — https://www.soa.org/globalassets/assets/files/research/projects/savings_methodologies_20051005paper-5_final.pdf (sha256 f45113c17a3e6c46e38f830e4742d343060358293941b32d7f9fbb271d29cd75)"
    - "SOA (Bachler, Duncan, Juster), Paper 7: A Comparative Analysis of Chronic and Non-Chronic Insured Commercial Member Cost Trends (2005), pp.17-18 and conclusions — https://www.soa.org/globalassets/assets/files/research/projects/paper7_duncan-paper_final.pdf (sha256 2b5486834815eb27af6291ce95b0864e9c446b20d775de5d6d2c6bc9089df708)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Actuarially Adjusted Historical Control Methodology.md
---

An **Actuarially Adjusted Historical Control Methodology** is a way of estimating the savings of a [[Care Management Program|care management program]] by comparing a population's experience after the program with its own earlier experience, projected forward with a trend. Its usual application is disease management, where the population is every member who meets the definition of the chronic condition.

The savings can't be observed directly, because nobody sees what the same members would have cost without the program. They are derived as the expected experience less the actual experience. For a utilization statistic such as admissions, the savings are

> $$\text{Savings} = \left[U_0(1+T) - U_1\right] \times \frac{\text{MM}_1}{12} \times C$$

- $U_0$ and $U_1$ are the chronic population's annual events per member in the baseline and measurement periods.
- $T$ is the utilization trend of a population the program doesn't touch, usually the non-chronic members, over the same time.
- $\text{MM}_1$ is the chronic population's member months in the measurement period.
- $C$ is the average cost of an event in the measurement period.

The same comparison can be made in total cost per member per month, as shown on [[Care Management Program#Actuarially adjusted historical control|the program's page]]. Savings measured from admissions are reconciled to the change in total cost as a test of reasonableness.

> [!example]- What savings does this admissions data show? {Example}
> The chronic population had 420 admissions per 1,000 members a year in the baseline period and 395 in the measurement period, when it had 60,000 member months. Non-chronic admissions per 1,000 rose 2.5%. An admission cost $\$14{,}000$ in the measurement period.
>
> > [!answer]-
> > - The expected rate without the program is $420 \times 1.025 = 430.5$ per 1,000.
> > - The measured population is $60{,}000/12 = 5{,}000$ member years.
> > - The avoided admissions are $(430.5 - 395)/1{,}000 \times 5{,}000 = 177.5$.
> > - The savings are $177.5 \times 14{,}000 = \$2{,}485{,}000$.
> > - With no trend the answer would be $125 \times 14{,}000 = \$1{,}750{,}000$, so the trend assumption supplies about 30% of the savings.

## Who is measured

The method compares two populations drawn in two periods. It doesn't follow one closed group of people, who would age and see their disease progress. The comparison is fair only if the same objective, claims-based criteria choose the members in both periods.

1. Start with all eligible members.
2. Remove excluded members, such as those with end-stage renal disease or a transplant, whose claims would break the comparison, and those with HIV/AIDS, whose data are often incomplete because of privacy rules. A commercial plan's cost for a dialysis patient, for example, drops when Medicare takes over. Catastrophic claims are removed or capped at a chosen amount.
3. Split the rest into chronic members, who meet the condition definition, and non-chronic or **index** members.
4. Apply a continuous eligibility rule, such as six months, and a claim-free period before a newly identified member is counted. The claim-free period reduces regression to the mean, the tendency of members identified by a costly event to cost less afterwards.

The exclusions apply to the index population too, so that its trend describes comparable experience.

> [!example]- A member with diabetes can't be reached by phone and never joins the program. Is the member measured? {Example}
> - The member meets the claims-based definition of the condition, so the member belongs to the chronic population in both periods.
> - Whether the member was reached or enrolled plays no part in the criteria.
> - The member's experience stays in $U_1$, which dilutes the measured effect and keeps the comparison free of selection bias.

## Sensitivity to the choices

The result depends heavily on definitions that look like administrative detail. In a 2006 study of a U.S. Medicare population, the base case showed first-year savings of $\$41.54$ per member per month. Changing one choice at a time gave these results:

| Change to the base case | Effect on first-year savings |
| :--- | :--- |
| Drop the continuous eligibility rule and the claim-free period | 40.5% higher |
| Identify members from primary diagnoses only | 25.7% higher |
| Identify members from medical claims only | 20.3% higher |
| Follow a fixed cohort | 4.7% lower |
| Reclassify members as chronic in all periods once identified | Savings vanish, at $-\$0.47$ |

The last change affects the trend. When members move from the index population to the chronic one during the study, they take their cost with them and distort both trends. A report on savings therefore states every definition it used, and the trend may be adjusted with [[Health Risk Adjustment|risk scores]].
