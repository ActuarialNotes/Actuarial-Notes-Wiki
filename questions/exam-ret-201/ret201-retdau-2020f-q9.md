---
id: "ret201-retdau-2020f-q9"
exam: "Exam RET-201"
originally_exam: "Exam RETDAU"
topic: "Plan Curtailment"
learning_objective: "Accounting Standards"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Plan+Curtailment
  - Concepts/Pension+Accounting
  - Concepts/Pension+Risk+Transfer
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2eec4d51fb6d62130873ed9a403a79bf3046bd207d9444ad3a81ca09f209518f
  sources:
    - "Exam RET 201 curated past exam questions, p. 61, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 112-114, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "Exam RET 201 curated past exam workbook, tab DAU-Fall20-Q9Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx"
    - "SOA RETDAU Case Study, Spring/Fall 2020, p. 7, sha256:0fafe6de0e058939b55c815b266b45eb0a6d9d919cf18d5452a0efd154e25dea — https://www.soa.org/globalassets/assets/files/edu/2020/fall/exams/edu-2020-fall-retdau-exam-case-study.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retdau-2020f-q9.md
---

NOC has decided to freeze pay and service accruals in the National Oil Full-Time Pension Plan effective June 30, 2020. No assumption changes were made since December 31, 2019.

The following information has been provided:

| Accumulated Benefit Obligation Service Cost as of 1/1/20 | 60,000,000 |
|---|---|
| Actual Benefit Payments from 1/1/20 – 6/30/20 | 18,000,000 |
| Actual Contributions from 1/1/20 – 6/30/20 | 17,500,000 |
| Market Value of Assets at 6/30/20 | 645,000,000 |
| Expected Benefit Payments from 7/1/20 – 12/31/20 | 18,000,000 |
| Expected Contributions from 7/1/20 – 12/31/20 | 17,500,000 |
| Assumed Benefit Payment and Contribution date | 10/1/20 |
| Average Future Working Lifetime as of 7/1/20 | 10.5 |

This question refers to the SOA's [case study](https://www.soa.org/globalassets/assets/files/edu/2020/fall/exams/edu-2020-fall-retdau-exam-case-study.pdf). The figures it gives for the National Oil Full-Time Pension Plan at January 1, 2020, in thousands of dollars:

|  |  |
|---|---|
| Accumulated Benefit Obligation | 961,292 |
| Projected Benefit Obligation | 1,149,659 |
| Fair Value of Assets | 668,828 |
| Unrecognized (gains)/losses | 147,412 |
| Service cost (beginning of year) | 58,986 |
| Interest cost | 44,620 |
| Expected return on assets | 41,742 |
| Amortization of prior service cost | - |
| Amortization of (gain)/loss | 2,740 |
| Discount rate | 3.75% |
| Return on assets | 6.25% |
| Expected benefit payments | 37,540 |
| Gain/loss amortization method | 10% corridor; amortized over average future working lifetime |

## Part a (7 points)

Calculate the impact of the plan freeze on the 2020 Net Periodic Pension Cost under U.S. Accounting Standard ASC 715.

Show all work.

### Explanation

From the SOA's [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx), tab *DAU-Fall20-Q9Ans*:

|  | 1/1/2020 | 6/30/2020 Rollforward | 6/30/2020 Remeasurement | 6/30/2020 Impact of Plan Freeze |
|---|---|---|---|---|
| PBO | -1,149,659,000 | -1,182,692,000 | -1,183,092,350 | 191,382,375 |
| MVA | 668,828,000 | 688,429,000 | 645,000,000 | 0 |
| Funded Status | -480,831,000 | -494,263,000 | -538,092,350 | 191,382,375 |
| Unrecog (G)/L | 147,412,000 | 146,042,000 | 189,871,350 | -189,871,350 |
| Amount Recognized in Retained Earnings (Accrued/(Prepaid)) | -333,419,000 | -348,221,000 | -348,221,000 | 1,511,025 |

Due to the pay and service accruals freeze, a remeasurement is needed on 6/30/2020.

**Rollforward** (simple interest illustrated; could also be done with compound interest)

- PBO Rollforward = PBO @1/1/2020 + SC\*0.5 + IC\*0.5 - ExpectedBPs\*0.5 = 1,182,692,000
- FVA Rollforward = FVA @1/1/2020 + EROA\*0.5 + ActualContributions - ExpectedBPs\*0.5 = 688,429,000
- Unrecog (G)/L Rollforward = Unrecog (G)/L @1/1/2020 - Amort(G)/L\*0.5 = 146,042,000
- Accrued/(Prepaid) Check Rollforward = Accrued/(Prepaid) @1/1/2020 - NPPC\*0.5 + ActualContributions = -348,221,000

**Remeasurement**

- PBO Remeasurement before plan freeze = (PBO @1/1/2020 + SC\*0.5)\*(1+DR\*0.5) - ActualBPs\*(1+DR\*0.25) = 1,183,092,350
- PBO (G)/L = PBO Remeasurement - PBO Rollforward = 400,350
- FVA Remeasurement = 645,000,000 (given)
- FVA (G)/L = FVA Rollforward - FVA Remeasurement = 43,429,000
- Unrecog (G)/L Remeasurement = Unrecog (G)/L Rollforward + PBO (G)/L + Asset (G)/L = 189,871,350

**Impact of Plan Freeze**

- PBO after plan freeze = ABO @7/1/2020 = (ABO @1/1/2020 + SC\*0.5)\*(1+DR\*0.5) - ActualBPs\*(1+DR\*0.25) = 991,709,975
- PBO impact of plan freeze = PBO after plan freeze - PBO before plan freeze = -191,382,375

Since all future service accruals are eliminated, curtailment accounting is needed. Since the PBO impact is a gain and the Unrecognized (G)/L before the freeze is at a loss position, the PBO impact will offset the Unrecognized (G)/L and the excess, if any, will be immediately recognized in the 2020 Net Periodic Pension Cost.

- Unrecog (G)/L impact of plan freeze = -189,871,350
- The remaining PBO gain of 1,511,025 will be recognized in the 2020 NPPC as a curtailment gain.
- Curtailment gain = -1,511,025

**2020 NPPC** = NPPC for 1/1/2020-6/30/2020 + NPPC for 7/1/2020-12/31/2020 + Curtailment gain

- NPPC for 1/1/2020-6/30/2020 = Original 2020 NPPC \* 0.5 = 32,302,000
- NPPC for 7/1/2020-12/31/2020 = SC + IC - EROA + Amort PSC + Amort (G)/L
  - SC = 0 because plan is frozen
  - IC = (PBO after plan freeze)\*(DR\*0.5) - ExpectedBPs for 7/1/2020-12/31/2020 \* (DR\*0.25) = 18,425,812
  - EROA = (FVA @7/1/2020)\*(EROA\*0.5) + (ExpectedContributions - ExpectedBPs)\*(EROA\*0.25) = 20,148,438
  - Amort PSC = 0 because there is no Unrecognized Prior Service Cost
  - Amort (G)/L = 0 because the Unrecognized (G)/L after plan freeze is 0
- NPPC for 7/1/2020-12/31/2020 = -1,722,625
- 2020 NPPC = 29,068,350
- Original NPPC = 64,604,000

Impact of the plan freeze on the 2020 Net Periodic Pension Cost = -35,535,650. The impact of the plan freeze on the 2020 Net Periodic Pension Cost is a reduction of 35,535,650.

### Examiner Report

Commentary listed underneath question component.

This question tested candidates' ability to calculate expense for a plan with a mid-year plan freeze. A mid-year curtailment requires many steps and partial credit was given. Candidates still faired either well or not well at all. The model solution uses simple interest; candidates who used compound interest also received credit.

The model solution for this part is in the Excel spreadsheet.

## Part b (3 points)

Explain how the following de-risking strategies would affect the 2021 financial results under U.S. Accounting Standard ASC 715:

(i) Option to all retirees to receive an October 1, 2021 lump sum payment in lieu of future lifetime annuities

(ii) Full plan termination where all benefits are paid out in 2021

No calculations required.

### Explanation

(i) Retiree lump sum window

- settlement accounting required if total retiree lump sum payments greater than interest cost
- settlement accounting should be measured as of date of payments (October 1)
- settlement charge will be based on % of PBO settled times unrecognized loss immediately before payments
- expense for 1/1/21 – 9/30/21 will be based on 1/1/21 PBO, MVA, and assumptions
- expense for 10/1/21 – 12/31/21 will be based on remaining PBO & MVA at 10/1/21 remeasurement date
- discount rate at re-measurement date will be based on updated future benefit payment stream
- EROA component as of 10/1 will be based on much lower asset value so will be lower
- NOC could change its asset allocation strategy as a result of updated duration and therefore have an updated EROA assumption to use at 10/1

(ii) Full plan termination

- Settlement accounting will occur due to plan payouts
- Settlement accounting should be measured as of the date of the payments
- Will have regular components of expense (SC, IC, EROA) prior to date settlement benefits are paid out
- Plan will need to be fully funded on termination basis in order for the termination to occur -> this may require additional contributions from plan sponsor
- Gain (or loss) associated with settlement payments (the difference between the cost of lump sums/annuities vs. the PBO) immediately recognized in expense at settlement date
- 100% of remaining unrecognized (gain)/loss will be recognized in expense due to termination since all liabilities will be paid out
- Total expense for 2021 will be amount needed to recognize all remaining charges in AOCI (BOY unrecognized loss + additional gains/losses due to termination payments and data updates through payout date)

### Examiner Report

This question tested the understanding of settlement accounting under ASC 715. To receive full credit, candidates needed to fully explain impacts of the expense calculations under both scenarios
