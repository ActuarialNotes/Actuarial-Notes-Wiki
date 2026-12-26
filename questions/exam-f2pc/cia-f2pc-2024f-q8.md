---
id: "cia-f2pc-2024f-q8"
exam: "Exam F2PC"
topic: "Bornhuetter-Ferguson Method"
learning_objective: "Estimation of unpaid claims – advanced topics"
difficulty: hard
type: multi-part
no_solution: true
year: 2024
session: Fall
wiki_link:
  - Concepts/Bornhuetter-Ferguson+Method
  - Concepts/Reinsurance+Reserving
  - Concepts/Expected+Loss+Method
  - Concepts/IBNR
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-26
  last_checked_by: agent:validate-v1
  content_hash: sha256:e731811210ee212b166e14aa5ede8bcefd823f558e2c1e6cfdb0a0a1062ceb92
  sources:
    - "Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 27, 2024, Past Exam for Practice, Question 8, pp. 11-12, sha256:c5983736676eccc4b12b97bef8e0ba41f5df6da38da3269117eef0d24193118c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617044&fid=617045"
    - "Canadian Institute of Actuaries, Exam FCIA-2: Property and casualty insurance, November 2024, Excel files, Question 8a workbook, tab F2PC Q8 Data, sha256:2ba170818f8c6680c4f5666504766e43c5e2691fb5754aff76db8a8091ddb6b2 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628793&fid=628799"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/cia-f2pc-2024f-q8.md
---

The following information is used for questions 8 through 10.

You are conducting a reserving analysis for NEW Reinsurance Company (NEW), which began operating in 2016. In its initial years of operations, NEW specialized in marine and liability lines of business.

Given the newness of NEW, there is limited data available. Specifically, in the attached Excel file, you have development triangles for paid and reported losses (including ALAE) and earned premium for NEW's marine line of business. The data in these triangles is not adjusted to reflect NEW's retrocession program.

The data triangles provided to you were already adjusted to reflect all loss trends and other factors that would influence the cost of claims. Thus, you can assume no adjustments are required for rate change or loss trend.

The CFO provided three years of data for unallocated loss adjustment expenses (ULAE):

| Year | ULAE |
|---|---|
| 2021 | \$15,000 |
| 2022 | \$21,000 |
| 2023 | \$28,000 |

The vice-president of claims estimates that one-third work effort is required to open a claim file and two-thirds work effort for maintenance and closing a file.

For its marine line of business, NEW purchased retrocession coverage with the following terms: 50% quota share for the first three treaty years (that is, 2016 through 2018), with NEW's retention increasing by 10% each year thereafter. Note that the retrocession coverage excludes ULAE.

Your colleague prepared the following cumulative development factors (which can be found in the attached Excel file) to develop an estimate for incurred but not reported (IBNR) losses for the marine line of business at December 31, 2023, net of retrocession:

| | CDF | | |
|---|---|---|---|
| Treaty | Earned | Reported | Paid |
| Year | Premium | Losses | Losses |
| 2016 | 1.00 | 1.00 | 1.08 |
| 2017 | 1.00 | 1.00 | 1.10 |
| 2018 | 1.00 | 1.01 | 1.13 |
| 2019 | 1.00 | 1.02 | 1.18 |
| 2020 | 1.00 | 1.05 | 1.29 |
| 2021 | 1.00 | 1.12 | 1.57 |
| 2022 | 1.02 | 1.57 | 2.75 |
| 2023 | 2.04 | 6.96 | 20.60 |

Furthermore, your colleague has proposed a projected ultimate loss ratio for reported claims of 64%.

| Treaty | Assumed earned premiums by development month |  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|---|---|
| Year | 12 | 24 | 36 | 48 | 60 | 72 | 84 | 96 |
| 2016 | 126,000 | 240,000 | 247,000 | 247,000 | 247,000 | 247,000 | 247,000 | 247,000 |
| 2017 | 142,000 | 280,000 | 288,000 | 288,000 | 288,000 | 288,000 | 288,000 | - |
| 2018 | 150,000 | 300,000 | 305,000 | 305,000 | 305,000 | 305,000 | - | - |
| 2019 | 170,000 | 344,000 | 351,000 | 351,000 | 351,000 | - | - | - |
| 2020 | 197,000 | 379,000 | 389,000 | 389,000 | - | - | - | - |
| 2021 | 238,000 | 475,000 | 480,000 | - | - | - | - | - |
| 2022 | 276,000 | 561,000 | - | - | - | - | - | - |
| 2023 | 289,000 | - | - | - | - | - | - | - |

| Treaty | Assumed reported losses by development month |  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|---|---|
| Year | 12 | 24 | 36 | 48 | 60 | 72 | 84 | 96 |
| 2016 | 57,000 | 169,000 | 225,000 | 229,000 | 232,000 | 230,000 | 232,000 | 225,000 |
| 2017 | 32,000 | 155,000 | 200,000 | 214,000 | 220,000 | 225,000 | 228,000 | - |
| 2018 | 25,000 | 127,000 | 165,000 | 169,000 | 176,000 | 180,000 | - | - |
| 2019 | 40,000 | 150,000 | 210,000 | 228,000 | 234,000 | - | - | - |
| 2020 | 32,000 | 139,000 | 201,000 | 223,000 | - | - | - | - |
| 2021 | 45,000 | 193,000 | 287,000 | - | - | - | - | - |
| 2022 | 51,000 | 236,000 | - | - | - | - | - | - |
| 2023 | 46,000 | - | - | - | - | - | - | - |

| Treaty | Assumed paid losses by development month |  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|---|---|
| Year | 12 | 24 | 36 | 48 | 60 | 72 | 84 | 96 |
| 2016 | 15,000 | 83,000 | 151,000 | 187,000 | 201,000 | 208,000 | 214,000 | 218,000 |
| 2017 | 9,000 | 88,000 | 141,000 | 164,000 | 173,000 | 180,000 | 184,000 | - |
| 2018 | 10,000 | 68,000 | 120,000 | 141,000 | 152,000 | 161,000 | - | - |
| 2019 | 7,000 | 72,000 | 125,000 | 162,000 | 185,000 | - | - | - |
| 2020 | 9,000 | 75,000 | 136,000 | 170,000 | - | - | - | - |
| 2021 | 15,000 | 105,000 | 185,000 | - | - | - | - | - |
| 2022 | 17,000 | 115,000 | - | - | - | - | - | - |
| 2023 | 15,000 | - | - | - | - | - | - | - |

## Part a (4 points)

Using your colleague's work as an input, develop estimates of IBNR losses (net of retrocession coverage) for the marine line of business at December 31, 2023, using the Bornhuetter-Ferguson method (which relies on the expected method). Please use the attached Excel file to provide your response.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (2 points)

Using the Brightspace textbox to provide your response,

**(i)** (1 point) Based on the work you have done so far, recommend a best estimate of IBNR at December 31, 2023, by treaty year, for the marine line of business. Justify your selection.

**(ii)** (1 point) Propose an alternative method for calculating the IBNR. Provide at least two reasons to justify your proposal and identify at least one challenge with your recommended alternative method.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part c (2 points)

Using the Brightspace textbox, prepare a note (approximately 200 words or less) to file as documentation that relies on the CIA Standards of Practice to address key items you considered when using your colleague's work.

### Explanation

No answer yet. The CIA published this paper without solutions.
