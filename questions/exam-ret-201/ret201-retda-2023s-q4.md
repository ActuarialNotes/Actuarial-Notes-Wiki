---
id: "ret201-retda-2023s-q4"
exam: "Exam RET-201"
originally_exam: "Exam RETDA"
topic: "Experience Study"
learning_objective: "Actuarial Assumptions"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Experience+Study
  - Concepts/Mortality
  - Concepts/Limited+Fluctuation+Credibility
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8bbc556323e0fd9bf457ab7c076001b1a265a99ac57de1ffe0204d8e4e3d2095
  sources:
    - "Exam RET 201 curated past exam questions, pp. 46-47, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 81-82, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "Exam RET 201 curated past exam workbook, tab DAC-Spring23-Q4Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retda-2023s-q4.md
---

You are the actuary for Company ABC, which sponsors a frozen defined benefit pension plan. Company ABC is interested in conducting a mortality credibility study for the plan and has asked you to calculate an experience adjustment to the plan's current mortality assumption, a standard base mortality table.

## Part a (2 points)

Propose the data items to collect for the mortality study.

Justify your response.

### Explanation

Date of birth for each exposure each year – this item is needed to assess age for each exposure each year

Date of death, as applicable, for each exposure each year – this is needed to quantify number of deaths at each age

Gender – Standard mortality tables are gender-specific, and there is much evidence available that mortality significantly differs between males and females.

Benefit Amount – this is necessary because pension liabilities are amounts weighted. Benefit amounts are often a predictor of mortality rates, and standard tables are often developed using amounts weighting

### Examiner Report

Candidates generally did well on this question. To receive full credit, they needed to provide justification for their responses.

Candidates needed to provide justification to receive full credit. Only partial credit was provided for items listed without justification.

## Part b (3 points)

The table below represents the observed experience.

| | 2018 | 2019 | 2020 | 2021 | 2022 | Total |
|---|---|---|---|---|---|---|
| Actual deaths | 10 | 20 | 30 | 90 | 90 | 240 |
| Expected deaths based on current mortality assumption | 25 | 25 | 25 | 25 | 25 | 125 |
| Number of deaths on a counts-weighted basis for full credibility | N/A | N/A | N/A | N/A | N/A | 1,022 |
| Number of deaths on a benefits-weighted basis for full credibility | N/A | N/A | N/A | N/A | N/A | 1,245 |

Company ABC has inquired about limiting the experience period to 2021-2022.

Recommend a response to Company ABC's inquiry.

Justify your response.

### Explanation

NOC's recommended experience period of 2021-2022 is not appropriate, and five years of experience data should instead be used

Reasons NOC's suggested experience period may not be reasonable:

- Generally, three to five years of experience is recommended for a mortality credibility study
- 2021 and 2022 seem likely to be anomalous years and are not representative of the plan's experience as a whole
- Inclusion of additional years would increase the amount of exposures and provide greater credibility
- This shorter experience period may be difficult to justify by the actuary under ASOP 35

### Examiner Report

Candidates needed to provide a response, with justification for why limiting the experience to only 2021 and 2022 may not be reasonable, to receive full credit.

## Part c (2 points)

Company ABC has decided to use all five years of mortality experience.

Derive the multiplier to be applied to the standard table base rates based on credibility theory.

Show all work.

### Explanation

From the SOA's solutions workbook, tab *DAC-Spring23-Q4Ans*:

Actual deaths (240) < 1245.  Therefore not fully credible (partial credibility only)

| Z | 0.43905704 |  |
|---|---|---|
| f | 1.92 | (actual deaths over expected deaths) |
| Formula: | =(Z * f) + (1-Z) |  |
| Factor: | 1.403932477 |  |

(square root of actual deaths over fully credible amount)

### Examiner Report

Candidates generally performed well on this question.
