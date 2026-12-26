---
id: "ret201-retrpirm-2024f-q1"
exam: "Exam RET-201"
originally_exam: "Exam RETRPIRM"
topic: "Asset-Liability Management"
learning_objective: "Retirement Plan Investment and Risk Management"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Asset-Liability+Management
  - Concepts/Pension+Risk+Transfer
  - Concepts/Duration
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d86803ce836fe0011757422eba85d960b73c5436177bfb85865913a13f16f01e
  sources:
    - "Exam RET 201 curated past exam questions, p. 117, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, p. 210, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "Exam RET 201 curated past exam workbook, tabs RPIRM-Fall24-Q1 and RPIRM-Fall24-Q1Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retrpirm-2024f-q1.md
---

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx), tab *RPIRM-Fall24-Q1*.

## Part a (2 points)

Compare and contrast the following pension risk transfer solutions

(i) Annuity buy-in

(ii) Annuity buy-out

### Explanation

From the SOA's solutions workbook, tab *RPIRM-Fall24-Q1Ans*:

Compare:

- Both allow the full responsibility of pension benefit costs to be transferred from the plan sponsor to an insurer for a single premium
- Both effectively remove longevity risk from the plan for all participants covered under the contract
- Both most-commonly cover retirees-only, but may include TVs and (usually in the case of plan termination) active participants as well
- Both often require a premium payment to an insurer at the time the contract is executed

Contrast:

| Buy-Out | Buy-In |
|---|---|
| May trigger an accounting settlement under US GAAP accounting | Typically does not trigger settlement accounting as the assets are still considered to be in the plan and contract generally contains a surrender provision so that it is not irrevocable |
| Completely removes lives/liability from the plan for PBGC purposes | Lives and liability remain in the plan from PBGC perspective, and will require payment of premiums |
| Removes responsibility for participant administration for covered participants | Plan may still be responsible for administration of benefits/fees for covered participants |
| Fiduciary responsibility is transferred to the insurer | Fiduciary responsibilities remain with the sponsor |

### Examiner Report

Candidates generally did well on this question , which was aiming to test their understanding of risk transfer strategies (buy-ins and buy-outs). In part a), many candidates failed to compare (show similarities) and contrast (show differences) the two strategies, but rather described them. In part b), we accepted effective duration calculations with different differential ranges (i.e. 1bp, 50bps, 100bps, etc.) as long as the proper formula was used (Effective duration = (P(1) - P(2)) / (2 x P(0) x Y)).

## Part b (2 points)

You are given the following mid-year cash flows for Company XYZ's frozen defined benefit pension plan:

[Cash flows are provided in Excel: the SOA's workbook linked above, by year for the active, deferred vested and retired members]

Company XYZ is considering completing an annuity buy-out for all the existing retirees in the plan.

You are given the following yield curve information as of the annuity purchase date:

[Yield curve is provided in Excel: the same tab, annual spot rates from year 0.5 to year 29.5 and later]

Calculate the plan's effective duration.

(i) before the buy-out transaction; and

(ii) after the buy-out transaction

### Explanation

From the SOA's solutions workbook, tab *RPIRM-Fall24-Q1Ans*:

Each year's cash flow is discounted at the spot rate for the middle of the year, and again with every spot rate moved up and down by 1 basis point.

| Liability | Active | Deferred vested | Retiree | Total before the buy-out | Total after the buy-out |
|---|---|---|---|---|---|
| Baseline | 19,560,279 | 29,338,791 | 50,955,595 | 99,854,665 | 48,899,070 |
| +1bps | 19,527,266 | 29,289,277 | 50,914,813 | 99,731,357 | 48,816,544 |
| -1bps | 19,593,367 | 29,388,419 | 50,996,435 | 99,978,220 | 48,981,786 |

Effective duration = (P(-1bp) - P(+1bp)) / (2 × P(0) × 0.01%)

(i) Before the buy-out: 12.36 years

(ii) After the buy-out: 16.89 years

## Part c (2 points)

As the plan is preparing to complete the annuity buy-out, the yield curve experiences a parallel shift of 100 basis points down.

Using the duration measures calculated in part (b), calculate the liability.

(i) before the buy-out transaction; and

(ii) after the buy-out transaction.

### Explanation

From the SOA's solutions workbook, tab *RPIRM-Fall24-Q1Ans*:

(i) Before the buy-out: 99,854,665 × (1 + 12.36%) = 112,197,857

(ii) After the buy-out: 48,899,070 × (1 + 16.89%) = 57,161,180
