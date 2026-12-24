---
id: "cas6i-sample-37"
exam: "Exam 6C"
topic: "Liability for Incurred Claims"
learning_objective: "Canadian Financial Reporting, Solvency, and Professional Responsibility"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/Liability+for+Incurred+Claims
  - Concepts/Excess+(Deficiency)+Ratio
  - Concepts/IFRS+17+Discount+Rates
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
points: 2
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:71dafdd33c9175c972607c9d50601614afd72c8b899aecdb33b6179122c08e89
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6c/cas6i-sample-37.md
---

The following information is available for a federally regulated property and casualty insurance company as at December 31, 2023. All amounts are in thousands of dollars (\$000s).

Incremental paid claims:

| Accident Year | 12 | 24 | 36 |
|---|---|---|---|
| 2021 | 13,000 | 6,000 | 4,000 |
| 2022 | 17,000 | 8,000 |  |
| 2023 | 20,000 |  |  |

Undiscounted ultimate claims:

| Accident Year | 12 | 24 | 36 |
|---|---|---|---|
| 2021 | 35,000 | 38,000 | 41,000 |
| 2022 | 39,000 | 41,000 |  |
| 2023 | 53,000 |  |  |

The incremental payment pattern for accident years 2023 and prior to be used as at year-end 2023:

| Year | 2024 | 2025 | 2026 | 2027 |
|---|---|---|---|---|
| Expected future cash flows | 40% | 25% | 20% | 15% |

Discount curve information

| Maturity (Years) | 0.5 | 1.5 | 2.5 | 3.5 |
|---|---|---|---|---|
| Discount curve | 4.40% | 4.50% | 4.60% | 4.80% |

Other information :

- The company started writing business on January 1, 2021.
- Claims payments are assumed to occur in the middle of each year.
- To comply with IFRS 17, the insurer calculates the liability for incurred claims (LIC) by discounting unpaid claims and using a 5% risk adjustment factor of discounted claims.

- There is no reinsurance.

## Part a (1.25 points)

Calculate the liability for incurred claims (LIC) as at December 31, 2023.

### Explanation

CIA Discount Rates pg. 12-13

| Accident Year | Undiscounted future cash flows |
|---|---|
| 2021 | 18,000 |
| 2022 | 16,000 |
| 2023 | 33,000 |
| Total | 67,000 |

| Timing | 0.5 | 1.5 | 2.5 | 3.5 | Total |
|---|---|---|---|---|---|
| Disc Rate | 4.40% | 4.50% | 4.60% | 4.80% |  |
| Disc Factor | 0.9787 | 0.9361 | 0.8937 | 0.8487 |  |
| FCF | 26,800 | 16,750 | 13,400 | 10,050 | 67,000 |
| PV FCF | 26,229 | 15,680 | 11,975 | 8,529 | 62,413 |
| PV RA | 1,311 | 784 | 599 | 426 | 3,121 |

LIC: 65,534

## Part b (0.75 points)

Calculate the undiscounted excess (deficiency) amount of unpaid claims during calendar year 2023 for accident years 2022 and prior.

### Explanation

CIA Runoff Page 3

| Undiscount unpaid for AY 2021 and 2022 for CY 2022 | 41,000 |
|---|---|
| Undiscount unpaid for AY 2021 and 2022 for CY 2023 | 34,000 |
| Paid in CY 2023 for prior AYs | 12,000 |
| Excess (deficiency) amount | -5000 |

Alternative solution:

| Emergence in CY2023 with respect to accident years 2021 | -3,000 |
|---|---|
| Emergence in CY2023 with respect to accident years 2022 | -2,000 |
| Excess (deficiency) amount | -5000 |
