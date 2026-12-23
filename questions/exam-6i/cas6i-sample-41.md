---
id: "cas6i-sample-41"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/IFRS+17+Discount+Rates
points: 1.75
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d9c198834efce245d7115a266c22e25327b938abffb8753bbbfe8660adc59b5c
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 15, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on discount rates and cash flows, October 17, 2025 edition, p.13, 15-17, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628504&fid=628505 (sha256:ba5d55e4e3429fa74681b03719336d5e186a812856f0445a5c4f8438fec5c4dc)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-41.md
---

A federally regulated property and casualty insurance company is determining an IFRS 17 discount rate with the following information available for its valuation as at December 31, 2023:

|  | July 1, 2023 | Dec. 31, 2023 |
|---|---|---|
| Risk free rate | 4.00% | 4.25% |
| Credit risk | 0.50% | 0.75% |
| Market risk | 0.75% | 1.00% |
| Reference portfolio rate | 6.00% |  |

## Part a (0.75 points)

Calculate the IFRS 17 discount rate using a combined (hybrid) approach.

### Explanation

(CIA Discount Rates pg.15; 17-18)

IFRS 17 top down = Reference Portfolio rate - credit risk as of 01-July-22 - Market risk as of 01-July-22

IFRS 17 top down = 4.75%

Reference Portfolio Liquidity Premium = Top down discount rate - risk free rate as of 01-July-22

Reference Portfolio Liquidity Premium = 0.75%

IFRS 17 Discount Rate = 5.00%

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CAS published it.*
>
> The formulas are dated 01-July-22. The question's date is July 1, 2023.

## Part b (0.5 points)

Briefly describe one advantage and one disadvantage of the top down approach.

### Explanation

(CIA Discount Rates pg.15)

Advantage: does not require the explicit derivation of a liquidity premium

Disadvanrage: complexity of the derivation of a reference portfolio rate and applicable adjustments.

## Part c (0.5 points)

Briefly describe two adjustments other than credit risk and market risk that may need to be applied to a reference portfolio .

### Explanation

(CIA Discount Rates pg.16-18)

Any 2 of the followings, 0.25 for identification of the risk and 0.25 for brief explanation or example

liquidity

Liquidity premium can be expressed as a fixed percentage of asset reference portfolio spread over risk-free rates and an additional constant adjustment to reflect the difference between the liquidity characteristics of the insurance contract and the asset reference portfolio.

timing

assess the consistency of the timing of payments between the assets in the reference portfolio and the insurance contract liabilities

currency risk

select a reference portfolio made up of investments denominated in the same currency as the insurance contracts

Another approach is to use currency swaps
