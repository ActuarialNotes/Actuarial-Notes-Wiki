---
id: "cia-f2pc-2025f-q8"
exam: "Exam F2PC"
topic: "Risk Adjustment for Non-Financial Risk"
learning_objective: "IFRS17 financial reporting"
difficulty: medium
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
  - Concepts/Cost+of+Capital
points: 4.5
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-cia
  content_hash: sha256:677987404c8749885a10afcc78172095b291a50cf55e79b69f2eaaee31a83fc5
  sources:
    - "CIA Exam F2PC Fall 2025 paper, Q8, pp. 11-13, sha256:a2172d478d41143fe7f1d606208d775b7b1cc93d3ef17b53da71490f2d6ef068 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2-2025-1-PC-EQ-EN-FR.pdf"
    - "CIA Exam F2PC Fall 2025 sample solutions, Q8, sha256:b1bc94e17224e3e05e0bde4f43beb214fb3e8d8c6c063578bb640c7932fa4aa0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/Fall%202025%20F2PC%20Exam%20Sample%20Solutions_clean.pdf"
    - "CIA Exam F2PC Fall 2025 sample solutions workbook, Q8 tabs, sha256:5dc6bc17c9247ddf0ab49092ccbb56d878a566e864d991f21c0634eb75db0a94 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2PC%20Sample%20solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/cia-f2pc-2025f-q8.md
---

GlowGuard Insurance Company (GlowGuard) is a property and casualty insurer that specializes in insurance products for the holiday lights industry. The company offers three types of niche insurance contracts:

New Lights Warranty: Warranty contracts for new holiday light systems. The warranty covers parts and labour for defects and early failure.

Refurbished Lights Warranty: Warranty contracts that cover second-hand or refurbished holiday lights.

Liability: Insurance for technicians sold to small installation businesses. Covers property damage and injury claims.

| Line of business | Contract length | Number of contracts issued | Average premium per policy | Average policy acquisition cost per policy | Expected losses | Development |
|---|---|---|---|---|---|---|
| New Lights Warranty | 24 months | 50,000 | \$120 | \$10 | \$3.8 million | Claims typically occur at 23 months and are fully paid at the end of 24 months |
| Refurbished Lights Warranty | 12 months | 50,000 | \$80 | \$6 | \$3.0 million | Claims typically occur at 11 months; 90% are paid at the end of 12 months and 10% at the end of 24 months |
| Liability | 12 months | 2,000 | \$5,000 | \$40 | \$8.5 million | Claims are paid 50% at the end of the first year, 30% at the end of the second year and the remainder at the end of the third year |

All policies are written at the same time each year. Premiums are received at the beginning of the policy year. Assume a discount rate of 5% per annum, compounded annually.

GlowGuard evaluates materiality based on 10% of total written premium and is considering the premium allocation approach for its insurance contract liabilities under IFRS 17.

**(See applicable data on page 11)**

GlowGuard uses the cost of capital approach to calculate the risk adjustment for non-financial risk (RA) under IFRS 17. Under this method, the RA is calculated as the present value of future capital charges needed to support non-financial risk over the lifetime of the obligations.

GlowGuard has estimated the following:

- Confidence level used for capital requirement: 99.5%
- Required capital as a percentage of expected claims: 20%
- Annual capital charge (cost of capital rate): 6%

## Part a (2 points)

Calculate the RA for the Refurbished Lights Warranty line using the cost of capital approach, based on the information provided. Show all steps, and determine the RA and the RA as a percentage of expected losses. Please use the "F2PC Q8a" tab in the Excel answer sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

r: 6%

claims: 3000000

| payment | 0.9 | 0.1 |
|---|---|---|
|  | 2700000 | 300000 |
| capital amount | 540000 | 60000 |
|  | 32400 | 3600 |
|  | 30857.14286 | 3265.306122 |
| RA | 34122.44898 |  |
| RA (%) | 1.14% |  |

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - Capital is held on all the claims still unpaid. In year 1 that is 20% × 3,000,000 = 600,000, not 540,000, so the capital charges are 36,000 and 3,600. Discounted, they are 34,285.71 and 3,265.31. The risk adjustment is 37,551, or 1.25% of expected losses, not 34,122 and 1.14%.

## Part b (2 points)

Explain the implications of the calculated risk adjustment for GlowGuard's insurance contracts. In your response:

**(i)** (0.5 points) Briefly describe what the RA represents under IFRS 17 for GlowGuard's Refurbished Lights Warranty business.

**(ii)** (1 point) Discuss how a change in the cost of capital rate and a change in the risk capital requirement would affect the size of the RA.

**(iii)** (0.5 points) Comment on whether GlowGuard's approach aligns with the nature and risk profile of the Refurbished Lights Warranty product.

Please use the textbox in Brightspace to provide your answers to part (b).

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** RA represents the compensation required to bear the uncertainty about the timing and the amount of cash flows that arises from non-financia risks.

**(ii)** Reducing the capital requirement would reduce the RA since less compensation would be required and increasing the cost of capital rate would increase the RA if we follow the formulas given in the educational note.

**(iii)** The cost of capital approach has the advantage of being close to the true definition of the RA, it aligns with the nature and risk profile of the warranty product for that reason.

## Part c (0.5 points)

Besides the cost of capital approach, briefly describe an alternative technique that GlowGuard could use to determine RA and the data that GlowGuard would need to use this alternative technique. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

An alternative approach would be the quantile approach using the VaR. To use this approach we would need a distribution of future cash flows that is well skewed for our insurance data like log-normal or gamma. We would derive the Var using a chosen % and the RA would be the Var minus the mean of the future cash flows.
