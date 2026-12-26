---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret-b
  content_hash: sha256:c6849321758898432db21646e3c228b08e10c63770e3e2dc61d75d17eb4ac3be
  sources:
    - "ASOP No. 41, Actuarial Communications (December 2010), 2.1, 2.2, 3.2 to 3.4, sha256:7b3cb1144736290c1a53075f869c8b6514af8c5c24008798e1449a6d9dce1999 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop041_120.pdf"
    - "CIA, Standards of Practice (revised April 1, 2026), 1120.26, 1700 and 3260, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Actuarial Communication.md
---

**Actuarial Communication** is any written, electronic or oral communication an actuary issues about actuarial services, from a model's technical documentation to a two-minute verbal summary for an executive. In the U.S. it is governed by [[ASOP 41 - Actuarial Communications|ASOP No. 41]], *Actuarial Communications*, and its form, content and language must suit the **intended users**.

ASOP No. 41 nests its terms:

1. An *actuarial communication* is any communication about actuarial services, written, electronic or oral.
   1. An *actuarial document* is a communication in recorded form, such as a report, e-mail, spreadsheet or presentation. An oral communication is a communication but not a document.
      1. The *[[Actuarial Report|actuarial report]]* is the set of documents the actuary identifies as relevant to specific findings and available to an intended user.

## The actuarial report

A report is required when findings are meant to be relied on. It must identify the methods, procedures, assumptions and data clearly enough that another actuary qualified in the same practice area could make an objective appraisal of the work. Its required disclosures include:

- uncertainty or risk,
- reliance on others for data ([[ASOP 23 - Data Quality (ASB - 2016)|ASOP No. 23]]),
- who is responsible for each material assumption and method, and
- the information date.

For model work, [[ASOP 56 - Modeling (ASB - 2019)|ASOP No. 56]] adds its own requirements.

> [!example]- What is missing from this draft pricing-model report? {Example}
> The draft reads, in full: *"We fitted a Tweedie GLM ($p = 1.6$) to the pricing department's data. The Gini index improved from $0.21$ to $0.29$. We recommend implementation."* The data run through 30 June 2025, and marketing required that one variable be excluded.
>
> > [!answer]-
> > - The responsible actuary is not named, nor whether they are available for questions.
> > - There is not enough to appraise the work: the target and exposure, the variables and how they were selected, why $p = 1.6$, and whether the Gini was measured on [[Holdout Sample|holdout]] data. On training data the improvement is not evidence.
> > - The data came from another department, so the report should disclose the reliance and the reasonableness checks done.
> > - Excluding the variable was marketing's choice, not the actuary's, and that should be disclosed.
> > - The information date (30 June 2025) and the uncertainty (how stable the lift is and what the model cannot see) are missing.
> > - For the business audience, it also needs the consequence: which customers' premiums rise or fall, by how much, and the expected change in loss ratio.

## Reports in Canada

Section 1700 of the CIA's [[Part 1000 of the CIA Standards of Practice - General (CIA - 2026)|Standards of Practice]] covers reports in Canada. An *external user* is anyone who uses the work other than the actuary's client or employer. A report to an external user should (paragraph 1710.01):

- describe the work, its purpose and its users, and say that it may not suit another purpose
- say whether the work follows accepted actuarial practice in Canada, and disclose any deviation
- describe the methods and each material assumption, with the reason for the assumption and any margin in it
- explain any change in assumptions or methods since the last periodic report
- disclose the model's limitations, any subsequent event left out and any reservation
- give an opinion on the assumptions and methods, and on the results
- name the actuary, and be signed and dated.

A report to an internal user can be shorter, or even oral. It must at least disclose new or changed assumptions and methods with the reason, any reservation, any deviation from accepted practice, and who the actuary is (paragraph 1720.04).

Section 3260 of the [[Standards of Practice - Pensions (CIA - 2026)|pension standards]] adds to this for a pension plan's funding report. The report describes the data, the tests of the data, the assets and the plan's terms, and gives the funded status and the date of the next valuation. For most registered plans, it also shows the effect of a discount rate that is 1.0% lower. It ends with four statements of opinion in a set order: the membership data, the assumptions, the methods, and conformity with accepted actuarial practice in Canada (paragraph 3260.15).

## Communicating to a technical audience

A technical report documents the methodology: data and adjustments, target, distribution and [[Link Function|link]], offsets and validation design. It records each modelling decision with its reason and the alternatives rejected ([[Variable Selection|variable selection]]). It interprets the output ([[Parameter Estimate Tables|coefficients]], significance and diagnostics), states the limitations, and keeps the work reproducible.

## Communicating to a non-technical audience

A business report leads with the answer and what it means for the business, in the audience's units (dollars, loss-ratio points, share of customers affected), not deviance. It uses one clear visual per message ([[Data Visualization|data visualization]]) with no misleading scales, and it states uncertainty plainly. Exhibits such as the [[Quantile Plot|quantile plot]], the [[Double Lift Chart|double lift chart]] and the loss ratio chart are used because they read without a modelling background.

The translation a non-technical audience needs most is a log-link coefficient's effect. A coefficient $\hat{\beta}$ in a log-link model changes the expected outcome, other variables held fixed, by

> $$\%\ \text{change in mean} = e^{\hat{\beta}} - 1$$

> [!example]- How should these GLM coefficients be stated for a VP of personal lines? {Example}
> A log-link frequency GLM gives a coefficient of $0.262$ ($\mathrm{SE} = 0.031$) for an at-fault claim in the prior three years, and $0.018$ per $1{,}000$ miles of annual mileage.
>
> > [!answer]-
> > - An at-fault claim changes expected frequency by $e^{0.262} - 1 = 0.300$, about $+30\%$.
> > - The 95% interval for the coefficient is $0.262 \pm 1.96 \times 0.031 = [0.201, 0.323]$, which is $+22\%$ to $+38\%$ after exponentiating.
> > - Ten thousand extra miles a year changes it by $e^{0.018 \times 10} - 1 = 0.197$, about $+20\%$.
> > - The statement: *"Drivers with an at-fault claim in the last three years are expected to have about 30% more claims than otherwise similar drivers, somewhere between about 22% and 38%. Each extra 10,000 miles driven a year adds roughly 20%."*

> [!trap] Reading a log-link coefficient as the percentage change
> A coefficient of $0.262$ is not a $26.2\%$ change. The change is $e^{0.262} - 1 = 30.0\%$, and the gap widens as the coefficient grows.
