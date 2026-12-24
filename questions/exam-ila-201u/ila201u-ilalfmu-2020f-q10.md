---
id: "ila201u-ilalfmu-2020f-q10"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Deferred Acquisition Cost"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Deferred+Acquisition+Cost
  - Concepts/GAAP
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:130c84dd19ab34965ecc13e9beaea2bf895cdf6d8464b48dd7f25549431ff93a
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 179-182, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 270-274, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2020f-q10.md
---

## Part a (2 points)

Describe the data requirements necessary for a company to implement a full retrospective transition to ASU 2018-12.

### Explanation

- Elect only when actual historical information for an issue year cohort is available for all periods back to inception for all applicable products entity wide. Cannot use estimates
- Apply entity-wide for that issue year and all subsequent issue years
- Need information on terminated policies
- Need information on all periods back to contract inception
- Need consistent historical information for both reserves and DAC

### Examiner Report

The question tested the candidates' knowledge of the full retrospective method and the DAC changes under LDTI.

This part of the question tested the candidates' knowledge of the data needed for a full retrospective method calculation. Any four of the five points listed would have received full credit.

## Part b (4 points)

For a block of UL policies issued by BLL Life on 1/1/2017, you are given:

- Initial face amount is 5,000
- Insurance inforce is used as the basis for DAC amortization under ASU 2018-12
- Mortality is the only decrement and occurs at the end of the year

| Assumption/Policy Information | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 |
|---|---|---|---|---|---|---|
| Deferred Acquisition Expenses | 500 | 250 | 0 | 0 | 0 | 0 |
| Assumed Mortality Rate | 10% | 10% | 10% | 10% | 10% | 100% |
| FAS 97 DAC Balance – End of Year | 700 | 500 | 300 | n/a | n/a | n/a |

Assume BLL has all the necessary data requirements discussed in part (a) for a full retrospective transition with a transition date of 1/1/2020.

(i) (3 points) Calculate the DAC balance as of 1/1/2020 under ASU 2018-12 using a full retrospective approach.

Show all work, including writing out relevant formulas used in any calculations.

(ii) (1 point) Recommend either the full retrospective or modified retrospective approach for BLL. Justify your answer.

### Explanation

(i)

| | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 |
|---|---|---|---|---|---|---|---|
| Assumed Mortality Rate | 10% | 10% | 10% | 10% | 10% | 100% | --- |
| Inforce Amount (BOY) | 5000.00 | 4500.00 | 4050.00 | 3645.00 | 3280.50 | 2952.45 | 0.00 |
| Amortization Rate | 2.1342% | 3.4908% | 3.4908% | 3.4908% | 3.4908% | 3.4908% | --- |
| Deferred Acquisition Expenses | 500 | 250 | 0 | 0 | 0 | 0 | 0 |
| Amortization | -106.71 | -157.09 | -141.38 | -127.24 | -114.52 | -103.07 | 0.00 |
| DAC (BOY) | 0 | 393.29 | 486.20 | 344.82 | 217.58 | 103.07 | 0.00 |

Amort Rate is only calculated when new Deferred Acquisition Expenses occur.

Amort Rate = (DAC + Deferred Acquisition Expenses) / Sum In-force

Amort Rate 2017 = 2.1342% = (0+500)/(5000+4500+4050+3645+3280.50+2952.45)

Amort Rate 2018 = 3.4908% = (393.29+250)/(4500+4050+3645+3280.5+2952.45)

$\text{Amortization}_{n} = -\text{In-force Amount}_{n} \times \text{Amort Rate}_{n}$

$\text{DAC}_{n} = \text{DAC}_{n-1} + \text{Deferred Acquisition Expenses}_{n-1} + \text{Amortization}_{n-1}$

DAC (2020) = 344.82

(ii) Recommend using full retrospective method. At 1/1/2020 the existing DAC balance is 300 under the old method (as given), thus full retrospective will have a higher DAC balance which is favorable as DAC is an asset.

### Examiner Report

Candidates generally were able to create the in-force schedule from the provided data. Some candidates applied a cumulative persistency amount against each year's in-force amount, which will greatly over-decrement the in-force. Cumulative persistency amounts had to be multiplied against the original 5,000 amount. The table shows the method of applying each year's persistency against each in-force amount and 2023 is shown to indicate values go to zero. A few candidates didn't use the 2022 year even though the year starts with some in-force and ends at zero.

Candidates generally used the correct Deferred Acquisition Expenses to calculate amortization rates. A few candidates added the two years together or added the previous method DAC balances in with the Deferred Acquisition Expenses. Some candidates calculated the amortization factor as the first-year face amount over the PV face amount.

Candidates usually found a reasonable amortization amount using the sum of the in-force amounts as the basis for amortizing DAC. A few candidates took the concept of "straight-line amortization" too literally and amortized an equal amount each year. Some candidates amortized against the PV face amount, instead of the face amount at the corresponding period.

For part (ii), the highest available DAC balance of 344.82 was greater than the prior method of 300; thus, the full retrospective method is the recommendation since DAC is an asset for the companies and the data is fully available. Some candidates provided other recommendations which received credit based on the validity of the justification provided. For example, some candidates argued that companies should take modified retrospective due to fewer data needs, even though for this question all data was available.

## Part c (4 points)

You are given the following updated information:

- Actual mortality experience for 2017 was consistent with expected.
- Actual mortality rate in 2018 was 25%.
- BLL made no adjustments to mortality assumptions in years 2019 and later.

(i) (3 points) Recalculate the DAC balance as of 1/1/2020 under ASU 2018-12 using a full retrospective approach.

Show all work, including writing out relevant formulas used in any calculations.

(ii) (1 point) Describe if the change in mortality experience alters the recommendation in part (b)(ii).

### Explanation

(i)

| | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 |
|---|---|---|---|---|---|---|---|
| Assumed Mortality Rate | 10% | 10% | 10% | 10% | 10% | 100% | --- |
| In-force Amount (BOY) | 5000.00 | 4500.00 | 4050.00 | 3645.00 | 3280.50 | 2952.45 | 0.00 |
| Additional Terminations | 0% | 15% | 0% | 0% | 0% | 0% | --- |
| Updated In-force (BOY) | 5000.00 | 4500.00 | 3375.00 | 3037.50 | 2733.75 | 2460.38 | 0.00 |
| Amortization Rate | 2.1342% | 3.4908% | 3.4908% | 3.4908% | 3.4908% | 3.4908% | --- |
| Deferred Acquisition Expenses | 500 | 250 | 0 | 0 | 0 | 0 | 0 |
| Amortization | -106.71 | -157.09 | -117.82 | -106.03 | -95.43 | -85.89 | 0.00 |
| Experience Adjustment | 0 | -81.03 | 0 | 0 | 0 | 0 | 0 |
| DAC (BOY) | 0 | 393.29 | 405.17 | 287.35 | 181.32 | 85.89 | 0.00 |

Amort Rate is only calculated when new Deferred Acquisition Expenses occur.

Amort Rate = (DAC + Deferred Acquisition Expenses) / Sum In-force

Amort Rate 2017 = 2.1342% (no change)

Amort Rate 2018 = 3.4908% (no change)

$\text{Amortization}_{n} = -\text{In-force Amount}_{n} \times \text{Amort Rate}_{n}$

$\text{DAC}_{n} = \text{DAC}_{n-1} + \text{Deferred Acquisition Expenses}_{n-1} + \text{Amortization}_{n-1}$

Experience Adjustment = Amort Rate \* (Sum PV In-force Difference 2019-2022)

Experience Adjustment = -81.03 = 3.4908% \* 2,321.32

DAC (2020) = 287.35

(ii) Recommend using modified retrospective method. At 1/1/2020 the existing DAC balance is 300 under the old method (as given), thus modified retrospective will have a higher DAC balance than the full retrospective method.

### Examiner Report

Amortization is based on expected in-force amounts, and if in-force amounts change beyond the expected amount an experience adjustment is calculated as an additional reduction in the DAC balance. In this case, the amortization amounts by year change due to the different in-force amounts but not due to a change in amortization rate. The experience adjustment was the most challenging part. A few candidates re-calculated the amortization rates and DAC balance from the issue when the amortization rates and DAC in the past should not be changed.

For part (ii) the highest available DAC balance of 287.35 was less than the prior method of 300; thus, the modified retrospective method is the recommendation.
