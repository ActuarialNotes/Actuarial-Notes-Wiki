---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d187f34b0dbb86b316f7c3e17f2c8af6ab931a139442438310b2c13ca5bbd3df
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Study Design.md
---

A **Study Design** is the plan a study follows to compare groups of people and draw a conclusion about an exposure, a treatment or a program. The design decides whether the study can show a cause or only an association.

In an experimental study, the researcher assigns the intervention. In an observational study, the researcher only records what happens. The main designs are:

| Design | How the groups are formed | Typical use |
|---|---|---|
| Randomized clinical trial | Assigned at random to a treatment or a control group | Whether a treatment works |
| Cohort (longitudinal) study | By exposure, then followed over time to the outcome | Outcomes of a rare exposure |
| Case-control study | By outcome, then past exposure is compared | Causes of a rare disease |
| Cross-sectional study | One group observed at one point in time | How common a condition is |

To identify a design, ask in order:

1. Did the researcher assign the intervention? If so, it is a clinical trial.
2. If not, were people chosen by exposure, by outcome, or neither? The answers are a cohort, a case-control and a cross-sectional study.

> [!example]- Which design does each of these studies use? {Example}
> 1. All employees of several plants are followed for 30 years to compare cancer rates by job.
> 2. Patients with a cancer and similar people without it are interviewed about past habits.
> 3. A sample of members is surveyed once about their symptoms.
> 4. Patients are given a new drug or the standard drug by lot.
>
> > [!answer]-
> > - Study 1 groups people by exposure and follows them, so it is a cohort study.
> > - Study 2 starts from the outcome and looks back, so it is a case-control study.
> > - Study 3 observes one moment, so it is cross-sectional.
> > - Study 4 assigns the treatment at random, so it is a clinical trial.

## Strengths and weaknesses

| Design | Strength | Weakness |
|---|---|---|
| Clinical trial | Strongest evidence of cause | Costly, and can be unethical or impractical |
| Prospective cohort | Exposure is recorded before the outcome | Slow and costly, and people drop out |
| Retrospective cohort | Quick and cheaper, from existing records | Data may be incomplete or inconsistent |
| Case-control | Quick, and needs fewer people | Relies on memory and on a good choice of controls |
| Cross-sectional | Cheapest and fastest | Can't show which came first |

A cohort study starts from the exposed and unexposed groups, so it can measure how often the outcome occurs in each. The relative risk is

> $$RR = \frac{\text{Rate in the exposed group}}{\text{Rate in the unexposed group}}$$

> [!example]- What is the relative risk in this cohort study? {Example}
> Of 1,000 exposed members, 30 are admitted in the year. Of 1,000 unexposed members, 20 are.
>
> > [!answer]-
> > - The rates are $3\%$ and $2\%$.
> > - The relative risk is $0.03/0.02 = 1.5$, so exposed members are admitted 1.5 times as often.
> > - This is an association. A difference in age between the groups could explain it.

In a case-control study the researcher chooses how many people have the outcome, so these rates can't be measured directly.

## Bias and confounding

Bias is a systematic error that pushes the result one way. A larger sample doesn't remove it. The common kinds are:

- Selection bias, when the groups are recruited on different terms. Members who volunteer for a program may be more motivated than those who don't.
- Recall bias, when people with the outcome remember past exposure differently.
- Chronology bias, when a historical group is used as the control and care has changed since.
- Loss to follow-up, when the people who leave differ from those who stay.

A confounder is a factor related to both the exposure and the outcome, such as age. Randomization balances confounders between the groups, including those nobody measured. Matching and statistical adjustment deal only with the confounders that were measured.

Regression to the mean is a separate problem. Members chosen for high cost this year tend to cost less next year without any program.

## Designs for measuring a program

A health plan can seldom assign its members at random. These methods estimate what would have happened without a [[Care Management Program|care management program]]:

| Method | Comparison | Main concern |
|---|---|---|
| Pre-post | The same group before and after, with trend | Trend and regression to the mean |
| Participant and non-participant | Those who joined with those who didn't | Selection bias |
| Matched cohort | Each participant with a similar non-participant | Needs data on what matters |
| [[Actuarially Adjusted Historical Control Methodology]] | The chronic population in two periods, with non-chronic trend | Equivalence of the two populations |

> [!example]- How should these savings be reported? {Example}
> Participants in a wellness program cost $\$410$ PMPM last year, before it began, and $\$400$ this year. Similar members who weren't offered it cost $\$405$ and $\$417$.
>
> > [!answer]-
> > - A pre-post comparison without trend shows savings of $\$10$.
> > - The comparison group's cost rose $417/405 - 1 = 2.96\%$, so participants would have cost $410 \times 1.0296 = \$422.15$ without the program.
> > - The estimated savings are $422.15 - 400 = \$22$ PMPM.
> > - The report should say that participants chose to join, so part of the $\$22$ may be selection.

## Propensity score matching

The propensity score is the probability that a member takes part, given the member's observed characteristics. It is usually fitted by [[Logistic Regression|logistic regression]]:

> $$p = \frac{e^{z}}{1 + e^{z}}, \qquad z = \alpha + \beta_1 x_1 + \cdots + \beta_m x_m$$

- $x_1, \ldots, x_m$ are characteristics such as age, sex and plan type.
- $\alpha$ and $\beta_1, \ldots, \beta_m$ are the fitted coefficients.

Each participant is paired with a non-participant who has a close score. The score reduces many characteristics to one number. Common rules are:

- Nearest neighbor matching takes the closest score.
- Caliper matching takes a match only within a fixed distance.
- Mahalanobis matching measures the distance between the sets of characteristics themselves.
- Coarsened exact matching puts characteristics into bands and matches within them.

Matching with replacement lets one non-participant serve more than one participant.

> [!example]- Can these two members be matched with a caliper of 0.05? {Example}
> The fitted model is $z = -1.2 + 0.03\,\text{age} + 0.4\,\text{female} - 0.5\,\text{HMO}$. The participant is a woman of 50 in an HMO. The non-participant is a man of 40 in a PPO.
>
> > [!answer]-
> > - The participant has $z = -1.2 + 1.5 + 0.4 - 0.5 = 0.2$, so $p = e^{0.2}/(1 + e^{0.2}) = 0.550$.
> > - The non-participant has $z = -1.2 + 1.2 = 0$, so $p = 0.500$.
> > - The scores differ by $0.04983$, which is inside the caliper, so they can be matched.
> > - They differ in age, sex and plan. After matching, the averages of each characteristic should be compared between the two groups.

> [!trap] Trusting a match on what wasn't measured
> Matching balances only the variables in the model. If motivation affects both joining and cost, and it isn't in the data, the savings are still biased.
