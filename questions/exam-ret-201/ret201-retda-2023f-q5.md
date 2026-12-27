---
id: "ret201-retda-2023f-q5"
exam: "Exam RET-201"
originally_exam: "Exam RETDA"
topic: "Pension Accounting"
learning_objective: "Accounting Standards"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Pension+Accounting
  - Concepts/Pension+Risk+Transfer
  - Concepts/Duration
  - Concepts/Convexity
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:18351937646e1882d6fa2fa9009c7987b1178ea948af44e067c4870e4d6f9249
  sources:
    - "Exam RET 201 curated past exam questions, pp. 92-93, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 160-162, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "Exam RET 201 curated past exam workbook, tab DAC-Fall23-Q5Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retda-2023f-q5.md
---

Company ABC wishes to de-risk the retiree portion of its pension liability.

You are provided the following:

| Retiree Defined Benefit Obligation (DBO) | December 31, 2022 |
|---|---|
| DBO at 3% | \$1,110,000 |
| DBO at 4% | \$1,000,000 |
| DBO at 5% | \$910,000 |

## Part a (2 points)

Calculate the following for the retiree DBO:

(i) Effective Duration

(ii) Convexity

Show all work.

### Explanation

From the SOA's solutions workbook, tab *DAC-Fall23-Q5Ans*:

(i) Effective Duration

Effective Duration = (Liability at 3% - Liability at 5%) / (2 × Liability at 4% × (5% - 3%)/2)

| | Amount | Working |
|---|---|---|
| Numerator | 200,000 | \$1,110,000 - \$910,000 |
| Denominator | 20,000 | 2 × 1,000,000 × ((5% - 3%)/2) |
| Answer | 10.00 | |

(ii) Convexity

Convexity = (Liability at 3% + Liability at 5% - 2 × Liability at 4%) / [2 × Liability at 4% × ((5% - 3%)/2)²]

| | Amount | Working |
|---|---|---|
| Numerator | 20,000 | \$1,110,000 + \$910,000 - 2 × \$1,000,000 |
| Denominator | 200 | 2 × 1,000,000 × [(5% - 3%)/2]² |
| Answer | 100 | |

### Examiner Report

Parts (a) and (b) of this question were designed to test candidates' knowledge of liability sensitivity to interest rate change and application of such sensitivity. Part (c) of this question was designed to test candidates' knowledge of settlement accounting under the various accounting standards. Part (d) of this question was designed to test candidates' knowledge of an annuity buy-in.

Candidates generally did not understand how to calculate duration or convexity. Candidates who provided commentary about the calculations received partial credit.

## Part b (2 points)

Company ABC is considering an annuity buy-out of the retiree portion of its pension liability at December 31, 2022. You are provided the following at December 31, 2022:

| Annuity Premium | \$990,000 |
|---|---|
| DBO Discount Rate | 4.70% |

Determine the settlement credit/(cost) of the annuity buy-out under International Accounting Standard IAS 19, Rev. 2011 (IAS 19).

Show all work.

### Explanation

From the SOA's solutions workbook, tab *DAC-Fall23-Q5Ans*:

| Duration for a rate increase | | Working |
|---|---|---|
| Numerator | 0.09 | 1 - (DBO at 5% / DBO at 4%) |
| Denominator | 1% | 5% - 4% |
| Answer | 9.00 | |

New pensioner DBO at 4.70% = DBO at 4% × (1 - 9/100)^0.7 = 936,115

Settlement credit/(cost) = 936,115 - 990,000 = -53,885

### Examiner Report

Successful candidates applied the duration of a rate increase to determine the settled obligations and the settlement cost.

## Part c (2 points)

Compare and contrast the accounting implications of an annuity buy-out under IAS 19 versus U.S. Accounting Standard ASC 715.

No calculations required.

### Explanation

| US GAAP | IAS 19 |
|---|---|
| An annuity buy-out triggers settlement accounting. However, an employer may elect an accounting policy whereby settlement gain or loss recognition is not required if the cost of all settlements within a plan year does not exceed the sum of the service and interest cost components of net benefit cost for that period. | An annuity buy-out always triggers settlement accounting. |
| Under US GAAP, a settlement gain/loss reflects the pro-rata recognition of previously unamortized gains or losses on the entire plan. | Under IFRS, a settlement gain or loss generally reflects the difference between the settlement price and the actuarial valuation liability of the obligation that has been settled. |

| The proration is based on the ratio of the obligation settled to the total obligation of the plan. | |
|---|---|
| The unrecognized gain/loss subject to recognition includes the effect of the remeasurement. | Gain/loss with respect to the effect of the remeasurement is recognized immediately through OCI. |

### Examiner Report

Successful candidates who provided a full comparison between the two accounting standards when settlement accounting is triggered received full credit.

## Part d (2 points)

Critique an annuity buy-in as an alternative de-risking strategy.

No calculations required.

### Explanation

| Strengths | Weakness |
|---|---|
| Protects against longevity risk. | Pension obligations of affected annuitants remain on Company balance sheet. |
| Protects against market and interest rate risk. | Administration responsibilities remain with the Plan Administrator. |
| A buy-in annuity purchase does not trigger settlement accounting. | Cost (premium) of buy-in is comparable to that of a buy-out without the settlement charge. |
| A buy-in annuity policy may be converted to a buy-out. Therefore, the policyholder has the ability to control timing of the settlement charge if later desired. | Ontario PBGF premiums on the buy-in liabilities continue to be required. |

### Examiner Report

Successful candidates who provided an exhaustive list of both the strengths and weakness of an annuity buy-in as a de-risking solution received full credit. Candidates did not generally do as well on this part of the question.
