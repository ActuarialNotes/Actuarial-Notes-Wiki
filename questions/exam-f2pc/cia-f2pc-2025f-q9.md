---
id: "cia-f2pc-2025f-q9"
exam: "Exam F2PC"
topic: "IFRS 17 Discount Rates"
learning_objective: "IFRS17 financial reporting"
difficulty: hard
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/IFRS+17+Discount+Rates
  - Concepts/Liability+for+Incurred+Claims
  - Concepts/Fulfilment+Cash+Flows
points: 9.5
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-cia
  content_hash: sha256:04819beec9c30f799e6049a2f3f023cef631ea4b6f578c9f6b27ffe94cfe42a7
  sources:
    - "CIA Exam F2PC Fall 2025 paper, Q9, pp. 11-14, sha256:a2172d478d41143fe7f1d606208d775b7b1cc93d3ef17b53da71490f2d6ef068 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2-2025-1-PC-EQ-EN-FR.pdf"
    - "CIA Exam F2PC Fall 2025 sample solutions, Q9, sha256:b1bc94e17224e3e05e0bde4f43beb214fb3e8d8c6c063578bb640c7932fa4aa0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/Fall%202025%20F2PC%20Exam%20Sample%20Solutions_clean.pdf"
    - "CIA Exam F2PC Fall 2025 sample solutions workbook, Q9 tabs, sha256:5dc6bc17c9247ddf0ab49092ccbb56d878a566e864d991f21c0634eb75db0a94 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2PC%20Sample%20solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/cia-f2pc-2025f-q9.md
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

For year-end valuation, GlowGuard has determined that discounting may be required for its insurance contracts based on the pattern of cash flows. GlowGuard realizes that the 5% per annum discount rate is incorrect and would like to determine an appropriate yield curve for discounting. GlowGuard would like to use the bottom-up approach to construct discount curves and base its risk-free rates on the Fiera Capital yield curve. A uniform illiquidity premium of 0.60% across all durations will be added.

The relevant forward rates from the Fiera Capital curve are:

| Time | Risk-free forward rate |
|---|---|
| 0-1 year | 3.20% |
| 1-2 years | 3.80% |
| 2-3 years | 3.40% |

The measurement of the liability for incurred claims (LIC) must reflect the expected present value of future cash flows associated with past insured events.

## Part a (1.5 points)

Explain how GlowGuard would measure LIC for each of its three lines of business. In your response, comment on the nature of the insurance contracts, the timing of the cash flows and your proposed approach for discounting (including whether to discount and, if so, the assumptions with respect to the undiscounted liability, expected payment pattern, timing of future payments and yield curve). Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

To compute LIC, the expected unpaid losses must be discounted to current value. For new lights, all claims occur at 23 months, and are paid at 24 months. Hence discounting would not be matieral for LIC (no claims after year 1, and all claims in year 2 are paid by end of that second year). For Refurbished, howver, since claims occur at 11 months and are fully paid only by the end of 24 months, discounting will need to be done, for LIC at the end of year 1, to account for the unpaid claims on occurred event. It must be discounted using proper rate (single curve, or discount rate curve, whatever is provided) and according to the payment pattern stated. Similarly for Libaility. Disocunting is even more important for Liability had losses takes as long a 3 years to be fully paid.

## Part b (2 points)

Please use the textbox in Brightspace to provide your answers to the following questions:

**(i)** (1 point) Briefly explain the top-down and bottom-up approaches to constructing discount curves under IFRS 17, including a description of how each treats the illiquidity premium.

**(ii)** (1 point) Provide four justifications for the use of the bottom-up approach based on the characteristics of GlowGuard's insurance contracts and CIA guidance.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** Top-down: Starts with a reference portfolio of assets whose cash flows match the liabilities. The discount rate is the yield on this portfolio, adjusted downward to remove factors not relevant to the liability. The liability's illiquidity premium is implicitly included.

Bottom up: starts with a risk free yield curve. The discount rate is this risk free curve adjusted upward by adding an illiquidity premium that reflects the illiquid characteristics of the insurance liabilities.

**(ii)** No reference portfolio: GlowGuard's niche warranty and liability risks are unlikely to have a deep, liquid market of traded assets with matching CF avoids complexity: bottom-up approach avoids the complex and subjective adjustments for default risk and other dissimilarities required by the top down approach explicit illiquidity: estimate the illiquidity premium based on the liability's characteristics.

CIA Guidance: CIA supports the bottom up approach as a practical alternation when a reliable top down reference portfolio is not available.

## Part c (1 point)

Calculate the present value of the projected cash flows using the appropriate adjusted discount rates. Please use the "F2PC Q9c" tab in the Excel answer sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

| tiME | 1 | 2 | 3 |
|---|---|---|---|
| Risk free rate (forward) | 3.20% | 3.80% | 3.40% |
| Risk free rate | 3.20% | 3.50% | 3.47% |
| Illiquidity prmeium | 0.60% | 0.60% | 0.60% |
| Disocunt rate | 3.80% | 4.10% | 4.07% |

| Liaability | 12 | 24 | 36 |  |  |
|---|---|---|---|---|---|
| Expected losses | 4250000 | 2550000 | 1700000 |  |  |
|  |  |  |  | Total |  |
| PV Disc | 4,094,412 | 2,353,111 | 1,508,404 | 7,955,927 | Liability only; lack of time |

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The answer covers only the liability line, and that figure is right. New Lights adds 3,506,596 and Refurbished 2,877,993, which makes the present value for all the business 14,340,516.

## Part d (4 points)

Outline four key disclosures under IFRS 17 for the use of the bottom-up approach. For each disclosure, reference a relevant area of CIA standards or guidance in supporting your assumptions. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Yield curve inputs: disclose the specific risk free curve used and the rationale for its selection. the CIA requires the curve to be appropriate and consistent with market data

Illiquidity Premium Methodology: Disclose the methodology and inputs used to derive the 0.6% IP. The CIA educational note discounting under IFRS 17 discusses the high degree of judgment in this estimate.

Liability-Based IP rationale: Disclose that the IP reflects the illiquid characterizes of the insurance liabilities, not the entity's assets. CIA guidance emphasizes this distinction.

Judgment and Sensitivity: disclose the significant judgment applied in determining the discount rates and a sensitivity analysis showing the impact of reasonably possible changes in the discount curve on net income and equity. This aligns with CIS regarding disclosure of significant assumption and uncertainty.

## Part e (1 point)

Describe a method to estimate the illiquidity premium and a potential limitation of that method. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Method: Spread Analysis. Compare yields on a portfolio of illiquid assets to yields on liquid risk-free assets. The spread is adjusted for differences in credit/default risk and other factors. The residual unadjusted spread is an estimate of the illiquidity premium. Limitation: It is difficult to accurately isolate the pure illiquidity component from other embedded risks in the observed market spread making the estimate highly subjective.
