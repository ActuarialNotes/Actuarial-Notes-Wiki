---
id: "ret201-retfrc-2024f-q6"
exam: "Exam RET-201"
originally_exam: "Exam RETFRC"
topic: "Going-Concern Valuation"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Going-Concern+Valuation
  - Concepts/Actuarial+Accrued+Liability
  - Concepts/Asset+Valuation+Method
  - Concepts/Projected+Unit+Credit+Method
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6a828cc2d50e1a08ebf4cd0c694d62e2102486912608774ef11575c0e4361549
  sources:
    - "Exam RET 201 curated past exam questions, pp. 27-28, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 49-50, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "Exam RET 201 curated past exam workbook, tab FRC-Fall24-Q6Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retfrc-2024f-q6.md
---

Your client sponsors a non-contributory defined benefit pension plan with two members. The plan completes annual going concern valuations. You are given:

**Pension Plan Provisions**

| | |
|---|---|
| Normal retirement benefit | 1.50% of final year's earnings multiplied by service |
| Normal form of payment | Life only, payable monthly in advance |
| Normal retirement age (NRA) | 65 |
| Early retirement provisions | Members can retire as early as age 55 with a 1/4% per month reduction from NRA. Members who retire on or after age 62 with 25 years of service are eligible for an unreduced bridging benefit of 0.75% of final year's earnings multiplied by service, payable monthly in advance up until age 65. |
| Termination benefit | Deferred pension payable at age 65. Retirement from age 55 possible on an actuarially equivalent basis |
| Optional forms | Actuarially equivalent to the normal form of payment |

**Actuarial Assumptions**

| Discount rate | 5.00% per year | |
|---|---|---|
| Salary increase rate | 3.00% per year | |
| Retirement rates | Age | Rate |
| | 62 | 50% |
| | 63 | 50% |
| | 64 | 50% |
| | 65 | 100% |
| Termination rates | Age | Rate |
| | 45 | 2.00% |
| | 50 | 1.00% |
| Other pre-retirement decrements | None | |
| Timing of decrements | Beginning of year | |
| Asset valuation method | Investment gains and losses are amortized over three years | |
| Actuarial cost method | Projected Unit Credit | |

**Participant Data at December 31, 2023**

| | Member A | Member B |
|---|---|---|
| Age | 62 | 45 |
| Service (years) | 25 | 5 |
| 2023 salary | \$85,000 | \$60,000 |
| 2024 salary | \$90,000 | N/A |

**Annuity Factors**

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2024f-q6-1.png)

You are given:

| | Member A | Member B |
|---|---|---|
| Actuarial liability as at December 31, 2023 | \$443,826 | \$41,448 |
| 2024 normal cost | \$17,753 | \$8,198 |
| Actuarial liability as at December 31, 2024 | \$484,102 | N/A |

Member B terminated and received a lump sum of \$26,702 on December 31, 2024.

**Additional Information**

| 2022 investment gain/(loss) | \$9,000 |
|---|---|
| 2023 investment gain/(loss) | (\$33,000) |
| Market value of assets at December 31, 2023 | \$410,000 |
| Contribution made on June 30, 2024 | \$30,000 |
| Fund rate of return during 2024 | 15.0% |
| Salary increase rate assumption effective December 31, 2024 | 4.00% |
| All other assumptions for the December 31, 2024 valuation | No change |

An actuarial valuation was performed as at December 31, 2024.

Calculate the gains and losses by source for 2024.

### Explanation

From the SOA's [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx), tab *FRC-Fall24-Q6Ans*:

**Asset gains**

|  |  |
|---|---|
| Expected market value of assets | 434,548 |
| Actual market value of assets | 477,048 |
| Investment gain | 42,500 |
| Smoothing adjustment at beginning of year | 19,000 |
| Smoothed assets at beginning of year | 429,000 |
| Expected smoothed value of assets | 454,498 |
| Expected smoothing adjustment | 19,950 |
| Actual smoothing adjustment | -17,333 |
| Actual smoothed value of assets | 459,715 |
| Smoothing gain | -37,283 |
| Total asset gain | 5,217 |

**Contributions**

|  |  |
|---|---|
| Expected contribution | 25,951 |
| Actual contribution | 30,000 |
| Contribution gain | 4,049 |

**Liability gains**

| Member B | Liability | Gain | Source |
|---|---|---|---|
| Expected liability | 52,129 |  |  |
| Actual liability | 26,702 | 25,427 | Termination |

| Member A | Liability | Gain | Source |
|---|---|---|---|
| Expected liability | 484,658 |  |  |
| Liability, actual decrement | 467,635 | 17,023 | Retirement |
| Liability, actual salary | 480,721 | -13,086 | Salary |
| Actual liability | 484,102 | -3,380 | Assumptions |

### Examiner Report

This question was meant to test the candidate's knowledge of valuation of liabilities, asset smoothing and measurements of gains/losses. Candidates generally performed well at calculating the expected assets and liabilities as well as recognizing the termination gain for Member B. Most candidates recognized that Member A had gains/losses for retirement, actual salary experience and the salary assumption change but were not able to appropriately attribute the value to each source.

Candidates did not perform well at smoothing of the assets and overall calculation of the gains/losses on assets. Common mistakes were using the full investment return for 2024 instead of the excess above the expected for smoothing or using the 2022 and 2023 investment gains/losses and ignoring the 2024 experience.
