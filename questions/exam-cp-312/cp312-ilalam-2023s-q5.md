---
id: "cp312-ilalam-2023s-q5"
exam: "Exam CP-312"
originally_exam: "Exam ILALAM"
topic: "Mortality"
learning_objective: "Other types of Models for Financial Business"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Mortality
  - Concepts/Risk+Measure
  - Concepts/Economic+Capital
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:df08bf1d2ab3eb2cb3a2c5f5b7c7f641d3d9c36d29bb8cb7bf1796c4c4b28800
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 37–38, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 61–64, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
    - "SOA, CP 312 curated past exam workbook, tab S2023 LAM Q5 (c) Question, sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2023s-q5.md
---

XYZ Life is developing a Monte Carlo model to simulate stochastic claims for a fully underwritten block of term life insurance.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx), tab *S2023 LAM Q5 (c) Question*.

*Part (a) is no longer on this exam and left out.*

## Part b (3 points)

XYZ recently completed a study on mortality experience and makes the following assumptions in their deterministic model:

- Base Mortality Rate – the study lacked the desired credibility level due to a limited number of claims, so a margin was added to the base mortality table as a measure of conservatism.
- Mortality Improvement Rate – the historical mean mortality improvement rate from the past 30 years is assumed to apply for all ages.
- Catastrophic Mortality – a bulk amount is held on a best estimate basis.

(i) Identify how stochastic modeling could improve each deterministic mortality parameter.

(ii) Describe an approach which could be used to model each parameter stochastically.

### Explanation

**Base Mortality Rate**

A mortality study can be considered one random sample from the portfolio's "true" mortality. With any random sample, uncertainty exists as to whether the sample is a good representation of the population. The stochastic model can improve upon the deterministic model by modeling this uncertainty stochastically.

Model mortality as a binomial process where the experience study is the mean and 1/sqrt(#claims) is the standard deviation.

For a stochastic iteration, use the normal approximation to the binomial to randomly select a base mortality assumption for that iteration

**Mortality Improvement Rate**

Mortality Improvement rates vary significantly by attained age so a stochastic process could introduce variability and be expanded to individual ages as opposed to applying a single assumption to all ages

Using the mean and standard deviation of historical mortality improvements, a normal distribution could be used to generate stochastic mortality improvement scenarios

**Catastrophic Mortality**

The frequency and severity distributions for catastrophes can be modeled based on historical information. That additional mortality can be randomly sampled each year in the stochastic projection

### Examiner Report

Commentary listed underneath question component.

The question asks candidates to describe and evaluate how stochastic models may be used to understand mortality risks and why they are needed and how they can be implemented. Candidates generally did not perform well on this question. Many candidates only described why stochastic modeling is better than deterministic modelling in general without providing specific information on each mortality parameter.

## Part c (2 points)

XYZ's ALM Department ran 50 simulations and provided the net present value (NPV) of Death Benefits for each scenario. Management proposes holding capital of 400 million in addition to the average NPV of death benefits. The data is provided in the excel file.

Assess if the proposed capital amount is sufficient to cover expected losses at the 90th percentile. Justify your answer.

### Explanation

Average NPV of death benefits = CTE(0) = \$173.25M

Management proposes holding capital of \$400M in addition to the average NPV of death benefits, so the total capital Management proposes to hold on balance sheet is \$400 + \$173.25= \$573.25M

There are different risk metrics to measure expected losses at the 90th percentile.

- CTE(90) reflects the probability weighted loss at the 90th percentile. Given that there are 50 simulations, CTE(90) is calculated as the average of the worst 5 NPV of death benefit within those 50 simulation.

CTE(90) = \$599.23M > \$573.25M

As CTE(90) loss is greater than proposed capital amount, Senior Management is incorrect that they are sufficiently capitalized

- VaR(90) reflects the loss at the 90th percentile.

VaR(90) is the worst 46th NPV death benefit when sorting the 50 simulations. VaR(90) = \$542.33M &lt; \$572.25M

As VaR(90) loss is less than proposed capital amount, Senior Management is correct that they are sufficiently capitalized

> [!note] Editor's note
> The \$572.25M should be \$573.25M, as worked out in the same answer. The conclusion doesn't change.

### Examiner Report

The question asks candidates to explain and apply risk measurement metrics in a real-life scenario. It is expected that candidates would consider different metrics to give a full assessment on the scenario as different conclusion could be drawn depending on the chosen metric. Most candidates only based their assessment on one criteria e.g VaR. Another common mistake candidates made is to only include additional capital of \$400 without adding average NPV of death benefit when determining the capital constraint. Candidates need to provide explanation to support the conclusion they are offering to receive full credit.

There are different ways to calculate VaR under the given scenario, all reasonable answer will be given full credit. The solution below only lists one of the possible answers.
