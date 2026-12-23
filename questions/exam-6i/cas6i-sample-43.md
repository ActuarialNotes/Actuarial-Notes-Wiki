---
id: "cas6i-sample-43"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Loss+Component
  - Concepts/Onerous+Contract
  - Concepts/Liability+for+Remaining+Coverage
  - Concepts/Fulfilment+Cash+Flows
points: 3.75
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1bbb7f30f3f3060cd9f0fcecee88957579d2923a7c69911a05ecb5eee801d44b
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 17, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on the liability for remaining coverage, June 2022, p.21-28, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf (sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-43.md
---

You are given the following regarding a single group of contracts as at December 31, 2023.

For this group of contracts, renewals are issued two months in advance.

All amounts are in thousands of dollars (\$000s).

|  | Policies effective in 2023 | Policies effective in 2024 |
|---|---|---|
| Premium Received | 55,000 | 0 |
| Insurance Revenue | 50,000 | 0 |
| Premium Receivable | 45,000 | 16,667 |
| Adjustment for Cancellations | 0.96 | 0.94 |
| Expected Loss Ratio | 82.0% | 81.0% |
| ULAE Ratio | 14.0% | 14.0% |
| Discount Factor - Losses | 0.96 | 0.95 |
| Discount Factor - Premiums | 0.99 | 0.99 |
| Risk Adjustment (%) | 7.0% | 7.0% |
| Future Acquisition Costs (%) - Gross of Cancellations | 0.0% | 15.0% |
| Deferred Acquisition Costs - Gross of Cancellations | 7,500 | 0 |
| Proportion of Variable Acquisition Costs | 75.0% | 75.0% |
| Other Attributable Costs (%) | 6.0% | 6.0% |

Calculate the loss component as at December 31, 2023.

### Explanation

| Groups of contracts | Group A23 | Group A24 |
|---|---|---|
| Effective Year | 2023 | 2024 |
| Premium Received | 55,000 | 0 |
| Insurance Revenue | 50000 | 0 |
| Premium Receivable | 45000 | 16666.66667 |
| Direct Unearned Premium | 50,000 | 16666.66667 |
| Adjustment for cancellations | 0.96 | 0.94 |
| Direct Unearned Premium net of cancellations | 48000 | 15666.66667 |
| Expected Loss Ratio | 82.0% | 81.0% |
| ULAE Ratio | 14.0% | 14.0% |
| Discount Factor - Losses | 0.9594 | 0.9544 |
| Discount Factor - Premiums | 0.9936 | 0.9887 |
| Discounted Losses | 37762.07893 | 12111.58829 |
| Discounted ULAE | 5286.691051 | 1695.622361 |
| Discounted Losses and ULAE | 43048.76998 | 13807.21065 |
| Risk Adjustment (%) | 7.0% | 7.0% |
| Risk Adjustment (\$) | 3013.413899 | 966.5047456 |
| Future Acquisition Costs (%) - Gross of cancellations | 0.0% | 15.0% |
| Deferred Acquisition Costs - Gross of Cancellations | 7,500 | 0 |
| Proportion of acquisition costs that are variable | 75.0% | 75.0% |
| Future Acquisition Costs (\$) - Net of cancellations | 0 | 2387.5 |
| Deferred Acquisition Costs - Net of Cancellations | 7275 | 0 |
| Other Attributable Costs (%) | 6.0% | 6.0% |
| Other Attributable Costs (\$ - Discounted) | 2861.452096 | 929.3605623 |
| Premium Receivable - Discounted | 42723.06949 | 15489.3427 |
| Fullfilment Cash Flows | 5,976 | 2,601 |
| PAA LRC (Excl. Loss Component) | -2,500 | 0 |
| Loss Component | 8,476 | 2,601 |

Total Loss Component: 11,077

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CAS published it.*
>
> The answer uses discount factors with more places than the question prints: 0.9594 and 0.9544 for losses, 0.9936 and 0.9887 for premiums.
