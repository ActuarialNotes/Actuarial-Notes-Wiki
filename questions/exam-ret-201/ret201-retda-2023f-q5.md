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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6ac36f3a890cfeb8187c16db3ae6e9b34a7ff8b4c98cd4ecb24b90807b5e4398
  sources: []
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

i): Effective Duration

| Settlement Credit/(Cost) |  |  |
|---|---|---|
| Duration for Rate increase |  |  |
| Numerator | 0.09 | 1 - (DBO5%/DBO4%) |
| Denominator | 1% | =5%-4% |
| Answer | 9.00 |  |

Effective Duration = (Liability3% - Liability5%)/(2 * Liability4% * (5% - 3%)/2)

Numerator · 200,000 · =\$1,110,000 - \$910,000

Denominator · 20,000 · =2*1,000,000*((5%-3%)/2)

| New Pensioner DBO at 4.70% |  |  |
|---|---|---|
| Answer | 936,115 | =DBO4% * [(1-9/100)^.7) |

Answer: 10.00

ii): Convexity

| Settlement Credit/(Cost) |  |  |
|---|---|---|
| Answer | -53,885 | = 936,115 - 990,000 |

Coxvexity = (Liability3% + Liability5% - 2 * Liability4%)/[2 * Liability4% * ((5% - 3%)/2)2]

Numerator · 20,000 · =\$1,110,000 + \$910,000 - 2 (\$1,000,000)

Denominator · 200 · =2*1,000,000*[(5%-3%)/2]2

Answer: 100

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

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx), tab *DAC-Fall23-Q5Ans*.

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
