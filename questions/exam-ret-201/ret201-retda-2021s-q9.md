---
id: "ret201-retda-2021s-q9"
exam: "Exam RET-201"
originally_exam: "Exam RETDA"
topic: "Experience Study"
learning_objective: "Actuarial Assumptions"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Experience+Study
  - Concepts/Mortality
  - Concepts/Limited+Fluctuation+Credibility
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:636042e5bc9b71abb5e330def00f43a0a3c8b2ae73882d69d69898f9388a6f2d
  sources:
    - "Exam RET 201 curated past exam questions, pp. 37-38, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 61-64, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "Exam RET 201 curated past exam workbook, tab DAC-Spring21-Q9Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retda-2021s-q9.md
---

*Part (a) is no longer on this exam and left out.*

## Part b (6 points)

You are provided the following information:

| | Design | Covered Population | Gender mix of employees | Number of Employees | Number of Retirees |
|---|---|---|---|---|---|
| Plan A | Unit benefit defined benefit plan | Hourly union | 85% male | 20,000 | 27,500 |
| Plan B | Final average pay defined benefit plan | Salaried non- union | 50% male | 18,000 | 25,000 |
| Plan C | Career average pay plan with a lump sum option | Physicians | 50% male | 2,000 | 30 |

Describe the considerations for setting the mortality assumption for the following:

(i) Plan A

(ii) Plan B

(iii) Plan C

### Explanation

(i) Plan A (Unit benefit plan):

- Since employee population is 85% male, may only have credible data to create credibility factor for male participants.
- Expect the retiree population to also be predominantly male (even though there could be some female beneficiaries receiving survivor benefits)
- Female mortality in the plan will likely be based on standard table without adjustment
- Should analyze data of those currently in pay for study (ignore those not yet in pay)
- Should use counts weighted methodology to determine credibility factor since plan formula not based on salaries
- Standard table for this plan should likely be blue-collar since hourly union employees
- Standard table for this plan may be a headcount weighted table
- Standard table should be a recently released table
- Aim to collect 3-5 years of data if do study to develop credibility factor for mortality table

(ii) Plan B (FAP plan):

- Since plan is 50/50 male female, both genders may have credible data for study
- Should evaluate deaths separately by gender to determine separate credibility factors
- Should analyze data of those currently in pay for study (ignore those not yet in pay)
- Should use amounts weighted methodology to determine credibility factor since plan formula based on salary
- Will need to include benefit amounts in study data
- Standard table for plan may be white collar or could be aggregate mix since salaried non-union employees benefit
- Standard table for this plan should be amounts-weighted
- Standard table should be a recently released table
- Aim to collect 3-5 years of data

(iii) Plan C (plan with lump sum option):

- Plan will not have enough data to be credible since most people take a lump sum -> very few annuitants

- Should likely assign 0 credibility to plan experience and instead fully rely on a standard mortality table
- Standard table should be white collar since plan is for physicians
- Standard table should be amounts weighted since benefit is based on salaries
- Standard table should be a recently released table
- Standard table should be sex-based (even if lump sums based on unisex table)

### Examiner Report

This question tested candidates' knowledge on how to appropriately set the mortality assumption. Candidates generally performed well on most parts of this question. Candidates that performed well in part a) correctly identified the factors. Candidates that performed well in part b) were those who honed into the specifics of the plans and provided appropriate rationale of factors to take into consideration. Lastly, candidates that performed well on part c) identified whether or not there was fully credible information and used that information to determine the credibility factor and develop the ultimate weight to be given to plan experience.

The model solution shown is not exhaustive of items which could be considered in parts a or b. It represents an answer that would receive full credit. Candidates also received credit if they included other relevant considerations related to the mortality assumption. Partial credit was provided in part c) if candidates knew how to do part of the calculations.

## Part c (2 points)

You are provided the following data from Plan A's 2017-2020 annuitant experience study.

| | Male | Female |
|---|---|---|
| Actual deaths during period | 1,650 | 201 |
| Expected deaths during period, based on standard mortality table | 1,500 | 233 |
| Number of deaths on a counts-weighted basis for full credibility | 1,537 | 1,537 |

Calculate the multipliers to be applied to the standard mortality table base rates based on the plan experience and credibility theory for the following:

(i) Males

(ii) Females

Show all work.

### Explanation

From the SOA's solutions workbook, tab *DAC-Spring21-Q9Ans*:

(i) Males

Actual deaths (1650) > 1537.  Therefore fully credible

| Formula: | =actual deaths / expected deaths since fully credible |
|---|---|
| Factor: | 1.1 |

(ii) Females

Actual deaths (201) < 1537.  Therefore not fully credible (partial credibility only)

| Z | 0.3616272052 |  |
|---|---|---|
| f | 0.8626609442 | (actual deaths over expected deaths) |
| Formula: | =(Z * f) + (1-Z) |  |
| Factor: | 0.9503344611 |  |

(square root of actual deaths over fully credible amount)
