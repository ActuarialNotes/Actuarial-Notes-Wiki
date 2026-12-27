---
id: "ret201-retda-2023f-q8"
exam: "Exam RET-201"
originally_exam: "Exam RETDA"
topic: "Plan Curtailment"
learning_objective: "Accounting Standards"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Plan+Curtailment
  - Concepts/Pension+Accounting
  - Concepts/Plan+Amendment
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d226f715d07dc01c563ca290f6d6f4dade3c512cbd1b881ce009eb5f37b6ba29
  sources:
    - "Exam RET 201 curated past exam questions, pp. 94-95, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 163-164, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "Exam RET 201 curated past exam workbook, tab DAC-Fall23-Q8Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retda-2023f-q8.md
---

Company ABC sponsors a contributory defined benefit pension plan.

You are given the following information under U.S. Accounting Standard ASC 715 (ASC 715):

| | At December 31, 2022 | At December 31, 2023 |
|---|---|---|
| Discount rate | 2.50% | 3.00% |
| Expected return on assets | 5.50% | 6.00% |
| Fair value of assets | \$18,500,000 | \$21,000,000 |
| Projected benefit obligation | \$25,000,000 | \$24,500,000 |
| Total current service cost at January 1, 2023 | \$900,000 | |
| Expected employer contributions for the following fiscal year | \$400,000 | |
| Expected employee contributions for the following fiscal year | \$325,000 | |
| Expected benefit payments for the following fiscal year | \$500,000 | |
| Expected average remaining service lifetime (EARSL) | 11.0 | |
| Average future lifetime of all participants | 20.0 | |
| Gain/loss amortization method | The company amortizes gains/losses outside of the 10% corridor | |
| Unrecognized (gain)/loss in accumulated other comprehensive income (AOCI) | \$2,750,000 | |

Contributions and benefit payments are made uniformly throughout the year.

## Part a (5 points)

Calculate the following under ASC 715:

(i) 2023 Net Periodic Pension Cost

(ii) AOCI as of December 31, 2023

Show all work.

### Explanation

From the SOA's solutions workbook, tab *DAC-Fall23-Q8Ans*:

| 2023 Net Periodic Pension Cost | Amount |
|---|---|
| Service Cost (EOY) | 597,500 |
| Interest Cost | 618,750 |
| Expected return on assets | -1,023,688 |
| Amortization of G/L | 22,727 |
| NPPC | 215,290 |

| (Gain)/loss amortization in 2023 | Amount |
|---|---|
| Unamort at Dec. 31, 2022 | 2,750,000 |
| 10% corridor 2023 | 2,500,000 |
| GL outside corridor | 250,000 |
| Amortization in 2023 | 22,727 |

| 2023 obligations roll forward | Amount |
|---|---|
| PBO Dec. 31, 2022 @ 2.5% | 25,000,000 |
| SC ER | 597,500 |
| EEC | 325,000 |
| BP | -500,000 |
| IC | 618,750 |
| PBO Dec. 31, 2023 @ 2.5% | 26,041,250 |
| DR change | -1,541,250 |
| PBO Dec. 31, 2023 @ 3.0% | 24,500,000 |

| 2023 asset roll forward | Amount |
|---|---|
| FVA Dec. 31, 2022 | 18,500,000 |
| Contributions | 725,000 |
| BP | -500,000 |
| EROA | 1,023,688 |
| FVA Dec. 31, 2023 (expected) | 19,748,688 |
| FVA Dec. 31, 2023 (actual) | 21,000,000 |
| Gain/(Loss) on assets in 2023 | 1,251,312 |

| AOCI | Amount |
|---|---|
| AOCI Dec. 31, 2022 | 2,750,000 |
| Amortization in 2023 | -22,727 |
| Gain on PBO | -1,541,250 |
| Gain on assets | -1,251,312 |
| AOCI Dec. 31, 2023 | -65,290 |

Simple interest is used in this model solution; answers that used compound interest also received credit.

### Examiner Report

This question was trying to test the candidates' ability to calculate the NPPC and AOCI for year-end purposes and also their understanding of the accounting treatment of a plan freeze. Candidates who performed well generally provided all their calculations in detail, understood how to roll forward the plan's obligations/assets, and the consistency of those underlying components with the NPPC (e.g. service cost, interest cost, EROA).

Candidates understood the components of the NPPC generally well, but the majority did not subtract the employee contributions from the service cost to only represent the employer portion.

## Part b (6 points)

Company ABC subsequently informed you that they froze the plan effective July 1, 2023 for all its active members.

You are given the following additional information:

| | At July 1, 2023 |
|---|---|
| Projected benefit obligation after freeze | \$21,500,000 |
| Fair value of assets | \$19,750,000 |
| Discount rate | 2.50% |
| Expected return on assets | 5.50% |

Assume the following:

- Employer and employee contributions are suspended effective July 1, 2023
- No change to expected benefit payments for the year

Calculate the 2023 Net Periodic Pension Cost under ASC 715.

Show all work.

### Explanation

From the SOA's solutions workbook, tab *DAC-Fall23-Q8Ans*:

| 2023 Net Periodic Pension Cost | January 1 to June 30 | July 1 to December 31 |
|---|---|---|
| Service Cost (EOY) | 293,125 | 0 |
| IC on Liability | 310,938 | 267,188 |
| IC on Assets | -510,297 | -539,688 |
| Amortization of G/L | 11,364 | 0 |
| Curtailment Gain/Loss | 0 | -1,905,129 |
| NPPC | 105,129 | -2,177,629 |

NPPC for 2023: -2,072,500

| Obligations, December 31, 2022 to July 1, 2023 | Amount |
|---|---|
| PBO Dec. 31, 2022 @ 2.5% | 25,000,000 |
| SC | 293,125 |
| EEC | 162,500 |
| BP | -250,000 |
| IC | 310,938 |
| PBO Jul 1, 2023 @ 2.5% | 25,516,562 |
| DR change | 0 |
| PBO Jul 1, 2023 @ 2.5% | 25,516,562 |
| Curtailment gain | -4,016,562 |
| PBO Jul 1, 2023 after freeze | 21,500,000 |

| Assets, December 31, 2022 to July 1, 2023 | Amount |
|---|---|
| FVA Dec. 31, 2022 | 18,500,000 |
| Contributions | 362,500 |
| BP | -250,000 |
| EROA | 510,297 |
| FVA Jul 1, 2023 (expected) | 19,122,797 |
| FVA Jul 1, 2023 (actual) | 19,750,000 |
| Gain/(Loss) on assets in 2023 | 627,203 |

| (Gain)/loss amortization in 2023 | Amount |
|---|---|
| Unamort at Dec. 31, 2022 | 2,750,000 |
| 10% corridor 2023 | 2,500,000 |
| GL outside corridor | 250,000 |
| Amortization in 2023 | 22,727 |

| AOCI | Amount |
|---|---|
| AOCI Dec. 31, 2022 | 2,750,000 |
| Amortization in 1st half of 2023 | -11,364 |
| Gain on assets | -627,203 |
| AOCI at Jul 1, 2023 | 2,111,433 |
| Curtailment Gain | -4,016,562 |
| Net Curtailment Gain | -1,905,129 |

| Interest cost, July 1 to December 31 | Amount |
|---|---|
| PBO Jul 1, 2023 after freeze | 21,500,000 |
| SC | 0 |
| BP | -250,000 |
| IC | 267,188 |

| Expected return, July 1 to December 31 | Amount |
|---|---|
| FVA Jul 1, 2023 (actual) | 19,750,000 |
| Contributions | 0 |
| BP | -250,000 |
| EROA | 539,688 |

Simple interest is used in this model solution; answers that used compound interest also received credit.

### Examiner Report

Candidates were generally able to determine the NPPC for the first half of the year and recognize the service cost is \$0 effective July 1st due to the plan freeze. However, some candidates did not properly account for the impact of the plan freeze on the NPPC (i.e. curtailment).
