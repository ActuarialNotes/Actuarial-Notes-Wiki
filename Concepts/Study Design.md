---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:3df6ef1d1051094e62ea696220aa5481bef96fafa9fb22b1d057cb73454c9776
  sources:
    - "CDC, Principles of Epidemiology in Public Health Practice, Lesson 1, Section 7: Analytic Epidemiology, Section 7 — https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson1/section7.html (sha256 dd106c756f20b4e0ee2b9e16b1c338410236c4d240c1faee53fb839a2ca3da62)"
    - "OpenStax, Population Health for Nurses, 12.4 Types of Study Design, 12.4 — https://openstax.org/books/population-health/pages/12-4-types-of-study-design (sha256 24debfd35dfefa77bb327988829afbb31a09cf9e62857a63ff1360613b532839)"
    - "SOA (Duncan), Paper 5: Evaluating Disease Management Savings Outcomes (2005), pp.1-15; validity table pp.14-15 — https://www.soa.org/globalassets/assets/files/research/projects/savings_methodologies_20051005paper-5_final.pdf (sha256 f45113c17a3e6c46e38f830e4742d343060358293941b32d7f9fbb271d29cd75)"
    - "End-of-life outcomes with or without early palliative care: a propensity score matched, population-based cancer cohort study (PMC7883853), Methods — https://pmc.ncbi.nlm.nih.gov/articles/PMC7883853/ (sha256 e73e8d2068e8402a5567850502b67434bcaa33a22e6b2dfb31559aa1fde72a0e)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Study Design.md
---

A **Study Design** is the plan that sets who is observed, what they are compared with, and when, so that a difference in outcomes can be credited to a treatment or program. In health work the design decides how far a reported effect or saving can be believed, because every design has its own way of estimating what would have happened without the treatment.

The first division is who decides which people are exposed:

- In an **experimental study** the investigator assigns the exposure and follows the groups forward. In a randomized controlled trial the assignment is by chance.
- In an **observational study** the investigator only records exposure that happened anyway.

Observational studies are named by how the groups are formed:

| Design | Groups are chosen by | Compared between groups |
| :--- | :--- | :--- |
| Cohort | Exposure | How often the outcome occurs later |
| Case-control | Outcome | How often each group was exposed earlier |
| Cross-sectional | Neither, as one sample is taken | Exposure and outcome at the same moment |

A cohort study is prospective if people are enrolled and then followed, and retrospective if both exposure and outcome have already happened. A claims database study that groups members by treatment received is a retrospective cohort study.

> [!example]- Which design does each of these four studies use? {Example}
> 1. Clinics are assigned by lottery to offer a new asthma plan, and admissions are tracked for a year.
> 2. Using three years of claims, members who filled a statin prescription are compared with those who didn't on later heart attacks.
> 3. Members with a hospital-acquired infection and similar members without one are compared on earlier antibiotic use.
> 4. A survey asks 5,000 members about their weight and whether they have diabetes.
>
> > [!answer]-
> > - Study 1 is an experiment, a randomized trial with clinics as the unit, because the investigators assigned the exposure.
> > - Study 2 is a retrospective cohort study, because the groups are formed by exposure and both events are in the past.
> > - Study 3 is a case-control study, because the groups are formed by outcome.
> > - Study 4 is cross-sectional, because exposure and outcome are measured at once.

## Designs for measuring a program

Studies of disease management savings use designs that differ in the control group:

| Control | Validity | Main weakness |
| :--- | :--- | :--- |
| Randomized members | High | Hard to run in a working health plan |
| The population's own past, trended ([[Actuarially Adjusted Historical Control Methodology\|adjusted historical control]]) | High | Depends on the trend and the definitions |
| Another region or product | Medium to high | The two populations may differ |
| The same members before the program | Low | Regression to the mean |
| Members who declined to participate | Low | Selection bias |

These ratings come from a 2005 Society of Actuaries paper. **Regression to the mean** arises when members are chosen for an unusually costly year, since many would have cost less the next year anyway. **Selection bias** arises when the people who choose to take part differ from those who don't.

> [!example]- What does this program save per member per month under a geographic control? {Example}
> A program runs in one region, where cost per member per month went from $\$380$ to $\$385$. In a similar region without the program, it went from $\$400$ to $\$420$.
>
> > [!answer]-
> > - The control region's trend is $420/400 - 1 = 5\%$.
> > - The expected cost with no program is $380 \times 1.05 = \$399$.
> > - The estimated saving is $399 - 385 = \$14$ per member per month.
> > - The estimate assumes the program region would have followed the control region's trend.

## Propensity score matching

Matching is a way to build a fairer control group inside an observational design. The **propensity score** is a person's probability of being treated, given what was known about them beforehand:

> $$e(x) = P(\text{treated} \mid x)$$

- $x$ is the set of characteristics measured before treatment, such as age, conditions and earlier hospital use.

It is usually fitted with a [[Logistic Regression|logistic regression]], and each treated person is matched with an untreated one of nearly the same score. The match balances only the characteristics that were measured, so an unrecorded difference such as motivation can still bias the result.
