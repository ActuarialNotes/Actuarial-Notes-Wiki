---
id: "cas6i-sample-48"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Contractual+Service+Margin
  - Concepts/Liability+for+Remaining+Coverage
  - Concepts/Insurance+Service+Result
  - Concepts/Coverage+Units
points: 3.75
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:cef8683ea8db9ee8f9e3ed7136ff40bc8091c85a647a72bfb0d90a37b2da7d28
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 22, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on the liability for remaining coverage, June 2022, p.18, 22-26, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf (sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-48.md
---

A federally regulated property and casualty insurance company is preparing financial statements under IFRS 17 as at December 31, 2024. All amounts are in thousands of dollars (\$000s).

The company issues a group of insurance contracts on January 1, 2024 with the following characteristics.

| Description | Total Amount | Timing |
|---|---|---|
| Expected premiums | 2,500 | Received at inception |
| Directly attributable acquisition expenses | 250 | Paid at inception |
| Directly attributable maintenance expenses | 70 | Incurred in 2023 |
| Non-directly attributable acquisition expenses | 40 | Paid at inception |
| Non-directly attributable maintenance expenses | 60 | Equal amount each year |

| Number of years of the coverage period : | 2 |
|---|---|
| Expected loss ratio and LAE over the coverage period : | 65% |
| Risk adjustment | 10% |

No claims are incurred in 2024.

Expected premium receipts are allocated on the basis of the passage of time.

Acquisition costs are deferred and amortized over 2-year coverage period.

There is no discounting.

The insurer expects the group of contracts to be non-onerous.

From Core Financial Statement page 20.14 :

Current Year

| Insurance revenue | A |
|---|---|
| Incurred claims and other insurance service expenses | B |
| Amortization of insurance acquisition cash flows | C |
| Insurance service expenses | D |
| Insurance service result | E |

## Part a (1 point)

Calculate the Liability for Remaining Coverage (LRC) balance and the Contractual Service Margin (CSM) for the group of contracts at initial recognition.

### Explanation

Excel illustration in the IFRS 17 Discount Rates and Cash Flow Considerations for Property and Casualty Insurance Contracts

CIA IFRS 17 – Actuarial Considerations Related to Liability for Remaining Coverage in P&C Insurance Contracts page 22-23

| Premium receivable : | 2,500 |  |
|---|---|---|
| Losses and LAE : | 1625 |  |
| Total expenses : | 320 | .25 for expenses |
| Risk adjustment : | 162.5 | .25 for RA |

| LRC | 2,500 | .25 for LRC |
|---|---|---|
| CSM | 393 | .25 for CSM |

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CAS published it.*
>
> The question says the maintenance expenses are incurred in 2023, before the contracts are issued. The answer uses them in 2024.
>
> The liability at initial recognition is 2,250, not 2,500, because the acquisition costs of 250 are paid at once. It is made up of claims of 1,625, maintenance expenses of 70, the risk adjustment of 162.5 and the CSM of 392.5.

## Part b (1.25 points)

Calculate the amounts in letters A, B, C, D and E for the year ended December 31, 2024 on page 20.14.

### Explanation

CIA IFRS 17 – Actuarial Considerations Related to Liability for Remaining Coverage in P&C Insurance Contracts page 25

.25 for each letter

A

| 1250 | = Premium at inception / number of years |
|---|---|
| B |  |
| 70 | = Directly attributable maintenance expenses |
| C |  |
| 125 | = Directly attributable acquisition expenses amortized over the term |
| D |  |
| 195 | = B + C |
| E |  |
| 1,055 | = A - D |

## Part c (0.5 points)

Calculate the LRC balance for the group of contracts at the end of 2024 using premium allocation approach (PAA).

### Explanation

CIA IFRS 17 – Actuarial Considerations Related to Liability for Remaining Coverage in P&C Insurance Contracts page 26

.25 for acquisition costs that are yet to be expensed

125

.25 for LRC

1,125

## Part d (1 point)

Describe two key principles in the determination of the coverage unit to use for the recognition of the CSM in profit and loss in a reporting period.

### Explanation

CIA IFRS 17 – Actuarial Considerations Related to Liability for Remaining Coverage in P&C Insurance Contracts page 18

.25 for each line

Key principle #1: Quantity of benefits would generally not be based on expected claims or release of risk adjustment. The quantity of benefits provided under a contract is related to the amount that can be claimed by the policyholder and not the expected costs to be incurred by the entity. The different levels of service across periods need to be reflected in the determination of coverage units. The expected contract duration considers expected lapses and cancellations.

not be based on expected claims or release of risk adjustment

is related to the amount that can be claimed by the policyholder

Key principle #2: It is optional to use discounting in the calculation of quantity of benefits provided under a contract. If the actuary has opted to use discounting, the selection of discount rates to be used for that purpose would be based on judgment, but applied consistently, as IFRS 17 is silent on this topic.

optional to use discounting

the selection of discount rates to be used for that purpose would be based on judgment, but applied consistently

Key principle #3: The coverage period extends to the end of the period in which insurance contract services are provided and would not extend to the period over which claims are settled (unless claims in settlement are included in LRC rather than LIC).

coverage period extends to the end of the period in which insurance contract services are provided

would not extend to the period over which claims are settled

Other elements that could give 0.25

give a reasonable proxy like straight line allocation reflecting the expected number contracts in the group, use of maximum contract cover in each period, use of cover amounts for which the policyholder could validly claim, and use of premiums if determined to approximate the quantity of benefits

defining the coverage unit like determined by considering for each contract the quantity of the insurance contract services provided under a contract and its expected coverage duration
