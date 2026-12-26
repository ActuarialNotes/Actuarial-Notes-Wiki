---
id: "cia-f1ila-2025s-q11"
exam: "Exam F1ILA"
topic: "Contractual Service Margin"
learning_objective: "IFRS 17 financial reporting"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Contractual+Service+Margin
  - Concepts/Onerous+Contract
  - Concepts/Fulfilment+Cash+Flows
  - Concepts/Universal+Life+Insurance
  - Concepts/Cost+of+Capital
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:8c13a0c7a0f5e1f2ba46eb3f3c589b119da3cf92eb6a1f7a56ed068d3ee84138
  sources:
    - "CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q11, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/"
    - "CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064"
    - "CIA, sample solutions workbook, sha256:d4a88e348e01f4c447adee6470e0d014777c17cf94232f7ddd0f2bd90ceaac13 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=708240&fid=708241#member=F1ILA%20Sample%20Solutions.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f1ila/cia-f1ila-2025s-q11.md
---

Your modelling team is developing a new universal life (UL) level cost of insurance (LCOI) product for KLM Life, a small-sized life insurance company in Ontario. Since this is the first time KLM Life has launched a new UL LCOI, the company does not have sufficient in-house lapse data to calculate the insurance contract liability. Your associate collects the lapse data based on the CIA's UL LCOI research report and the Society of Actuaries' UL research report and asks you which one should be used.

## Part a (1 point)

Determine which report should be used in this case based on the CIA Standards of Practice. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The associate should use the data consistent with the business environment in which the entity operates in. Given that this is a Canadian based life insurer, CIA's UL LCOI research should be used.

## Part b (1 point)

Your associate has built the model for this UL LCOI product and generated the following cash flows:

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Future cash flows | | 5,133 | 5,006 | 5,664 | 3,873 | 5,708 |
| Risk adjustment release | | 77 | 75 | 85 | 58 | 86 |
| Non-directly attributable expenses | | 20 | 20 | 20 | 20 | 20 |
| Other cash flow adjustments | 0 | 0 | 0 | 0 | 0 | 0 |
| Additional required profit margin | 0 | 0 | 0 | 0 | 0 | 0 |

| Year | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|
| Future cash flows | 3,068 | 2,046 | 1,951 | 1,930 | 1,531 |
| Risk adjustment release | 46 | 31 | 29 | 29 | 23 |
| Non-directly attributable expenses | 20 | 20 | 20 | 20 | 20 |
| Other cash flow adjustments | 0 | 0 | 0 | 0 | 0 |
| Additional required profit margin | 0 | 0 | 0 | 0 | 0 |

(Note: The data are also available in the spreadsheet.)

You are also given the following information:

- The hurdle rate is 12%.
- The earned rate on surplus and assets backing CSM is 4%.
- The discount rate is 6%.
- The own entity credit risk is 0.25%.
- The insurance risk base solvency buffer is 15.0% of the present value of future cash flows.
- The operational risk base solvency buffer is 2.0% of the present value of future cash flows.
- The market risk base solvency buffer is 5.0% of the present value of future cash flows.
- The other solvency buffers (credit risk, equity risk, ... etc.) are 5.0% of the present value of future cash flows.
- The target capital ratio is 120%.
- The diversification credit is 15%.

Your manager expects this product to be onerous.

Calculate the present value of future cash flows and the risk adjustment. Please use the "F1ILA Q11b" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

| Year | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |  |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Future cash flows |  | 5133 | 5006 | 5664 | 3873 | 5708 | 3068 | 2046 | 1951 | 1930 | 1531 |  |
| Risk adjustment release |  | 77 | 75 | 85 | 58 | 86 | 46 | 31 | 29 | 29 | 23 |  |
| Non-directly attributable expenses |  | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 20 |  |
| Other cash flow adjustments | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Additional required profit margin | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Insurance risk base solvency buffer | 4,219.71 | 3,702.94 | 3,174.22 | 2,515.07 | 2,085.02 | 1,353.92 | 974.96 | 726.56 | 477.50 | 216.65 | 0.00 | Part C |
| Operational risk base solvency buffer | 562.63 | 493.73 | 423.23 | 335.34 | 278.00 | 180.52 | 129.99 | 96.87 | 63.67 | 28.89 | 0.00 |  |
| Interest rate risk base solvency buffer | 1,406.57 | 1,234.31 | 1,058.07 | 838.36 | 695.01 | 451.31 | 324.99 | 242.19 | 159.17 | 72.22 | 0.00 |  |

| Inputs |  |
|---|---|
| Capital requirements |  |
| Insurance Risk Base Solvency Buffer | 15.0% |
| Operational Risk Base Solvency Buffer | 2.0% |
| Market Risk Base Solvency Buffer | 5.0% |
|  | 5.0% |
| Target Capital Ratio | 120.0% |
| Diversification Credit | 15.0% |
| Other Inputs |  |
| Hurdle Rate | 12% |
| Earned rate on capital | 4% |
| Discount rate | 6% |
| Own Entity Credit Risk | 0.3% |

Part B

Other Solvency Buffers (Credit Risk, Equity Risk, ...)

| Other calculated values | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PV of Future CFs | 28,131 | 24,686 | 21,161 | 16,767 | 13,900 | 9,026 | 6,500 | 4,844 | 3,183 | 1,444 |  |
| Risk Adjustment | 422 | 371 | 318 | 252 | 209 | 135 | 98 | 72 | 48 | 22 |  |
| Fulfillment Cashflows | 28,554 | 25,057 | 21,479 | 17,019 | 14,109 | 9,162 | 6,597 | 4,916 | 3,231 | 1,466 | 0 |
| Target Available Capital | 5,890 | -371 | -318 | -252 | -209 | -135 | -98 | -72 | -48 | -22 | 0 |
| Hurdle Rate | 12% | 12% | 12% | 12% | 12% | 12% | 12% | 12% | 12% | 12% | 12% |
| Cost of Capital Rate | 8% | 8% | 8% | 8% | 8% | 8% | 8% | 8% | 8% | 8% | 8% |

| Discount Factors | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Discount rate | 1 | 0.94 | 0.89 | 0.84 | 0.79 | 0.75 | 0.70 | 0.67 | 0.63 | 0.59 | 0.56 |
| Hurdle Rate | 1 | 0.89 | 0.80 | 0.71 | 0.64 | 0.57 | 0.51 | 0.45 | 0.40 | 0.36 | 0.32 |
| Fair Value Rate | 1 | 0.94 | 0.89 | 0.83 | 0.78 | 0.74 | 0.70 | 0.65 | 0.62 | 0.58 | 0.55 |

| Appraisal Value Approach |  |  |  |  |  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|---|---|
|  | PV | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|  | 1181 | 371 | 326 | 279 | 221 | 183 | 119 | 86 | 64 | 42 | 19 |
| Cost of Operational Risk Capital | 172 | 54.01 | 47.40 | 40.63 | 32.19 | 26.69 | 17.33 | 12.48 | 9.30 | 6.11 | 2.77 |
| Cost of Interest Rate Risk Capital | 430 | 135 | 118 | 102 | 80 | 67 | 43 | 31 | 23 | 15 | 7 |
| Diversification Credit | -283 | -89.12 | -78.21 | -67.04 | -53.12 | -44.04 | -28.59 | -20.59 | -15.34 | -10.08 | -4.58 |
| Other Required Profit | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Cost of Capital | 1499 | 471 | 414 | 354 | 281 | 233 | 151 | 109 | 81 | 53 | 24 |
| Risk Adjustment Release | 342 | 77 | 75 | 85 | 58 | 86 | 46 | 31 | 29 | 29 | 23 |
| Add: Own Entity Credit Risk | 227 | 71 | 63 | 54 | 43 | 35 | 23 | 16 | 12 | 8 | 4 |
| Less: NDA Expenses | -113 | -20 | -20 | -20 | -20 | -20 | -20 | -20 | -20 | -20 | -20 |
| Add: Other Profit Sources | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Future Profit [exc. CSM release] | 456 | 128 | 118 | 119 | 81 | 101 | 49 | 27 | 21 | 17 | 7 |
| CSM Under EV Approach (= CoC - Profit) | 1043 | 737 | 501 | 333 | 206 | 132 | 80 | 43 | 19 | 6 |  |

Cost of Insurance Risk Capital (net of Surplus Allowance)

Part D

From our calculation above, the CSM at issue is positive, hence the manager is wrong and the product is NOT onerous.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The capital in this worksheet leaves out the other solvency buffers, which the question sets at 5.0% of the present value of future cash flows. With them included in the same way as the operational and market risk buffers, the contractual service margin is about 1,408 and not 1,043. The conclusion that the product isn't onerous doesn't change.

## Part c (1 point)

Calculate the solvency buffers for insurance risk, operational risk and interest rate risk. Please use the "F1ILA Q11c" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

See tab [F1ILA Q11b]

## Part d (3 points)

Calculate the CSM under the appraisal value approach. Determine whether your manager is correct or not. Please use the "F1ILA Q11d" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

See tab [F1ILA Q11b]
