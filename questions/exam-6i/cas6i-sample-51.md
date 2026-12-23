---
id: "cas6i-sample-51"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Liability+for+Incurred+Claims
  - Concepts/Onerous+Contract
points: 2.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2fa2ad2d31097b97dcfacae672a3b4f4abeeb8bb2c4aded77f25e2a898e3addf
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 25, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on the liability for remaining coverage, June 2022, p.28, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf (sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-51.md
---

The following information is available for a federally regulated property and casualty insurance company as at December 31, 2024.

The company offers 12-month policies, and expected premium receipts are allocated on the basis of the passage of time.

| Number of policies sold from January 1, 2024 to December 31, 2024 | 365,000 |
|---|---|
| Premium per policy | \$358 |
| Expected loss cost per policy | \$250 |

No policies are sold before 2024.

Policies are written uniformly throughout the year.

Claim payment pattern:

| Years | 0.5 | 1.5 | 2.5 | 3.5 |
|---|---|---|---|---|
| % Paid | 52.0% | 20.0% | 20.0% | 8.0% |

| Paid indemnity losses and ALAE in 2024 | \$30,000,000 |
|---|---|
| Ultimate Losses and ALAE for accident Year 2024 | \$58,000,000 |
| Unallocated loss adjustment expenses (% of losses) | 6.0% |
| Risk adjustment (% of discounted losses and LAE) | 5.0% |
| Discount rate, which is flat for all maturities | 4.5% |

## Part a (1.5 points)

Calculate the liability for incurred claims.

### Explanation

CIA IFRS 17 – Actuarial Considerations Related to Liability for Remaining Coverage in P&C Insurance Contracts

.25 for payment pattern remaining

|  | 0-12months | 12 months-24 months | 24 months-36 months | 36 months-48 months | 48 months-ultimate |
|---|---|---|---|---|---|
| % paid incremental | 52% | 20% | 20% | 8% | 0% |
| % paid incremental remaining |  | 42% | 42% | 17% | 0% |
| .25 for unpaid |  |  |  |  |  |

The question mentions that the company expects losses to be paid in accordance with the industry payment pattern.

| paid | \$30,000,000 |  |  |  |  |
|---|---|---|---|---|---|
| ultimate | \$58,000,000.00 |  |  |  |  |
| unpaid | \$28,000,000 |  |  |  |  |
| .25 for payments remaining |  |  |  |  |  |
|  |  | 0.5 | 1.5 | 2.5 | 3.5 |
| expected payments remaining |  | 11,666,667 | 11,666,667 | 4,666,667 | 0 |

.25 for discounted payments remaining

| discount | 1.000 | 0.978 | 0.936 | 0.896 | 0.857 |
|---|---|---|---|---|---|
| discounted payments remaining | 0 | 11,412,706 | 10,921,250 | 4,180,383 | 0 |
| discounted unpaid | 26,514,339 |  |  |  |  |
| .25 for discounted unpaid & ULAE |  |  |  |  |  |
| discounted LC & ULAE | 28,105,200 |  |  |  |  |

.25 for discounted loss cost & ULAE & RA

discounted LC & ULAE & RA: 29,510,460

## Part b (1 point)

Without calculating the loss component, determine whether the policies are likely onerous.

### Explanation

CIA IFRS 17 – Actuarial Considerations Related to Liability for Remaining Coverage in P&C Insurance Contracts

| written premium | \$130,670,000 |
|---|---|
| .25 for earned premium |  |
| earned premium | \$65,335,000 |
| .25 for observed, Loss ratio |  |
| ultimate | \$58,000,000 |
| observed loss ratio | 89% |

.25 for initial expected loss ratio

expected loss ratio: 70%

.25 to say the policies are likely onerous

Since the observed loss ratio is much larger than the initial expectation, the policies are likely onerous.
