---
id: "gh201c-ghvrc-2024f-q6"
exam: "Exam GH-201C"
originally_exam: "Exam GHVRC"
topic: "IFRS"
learning_objective: "Financial Statements"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/IFRS
  - Concepts/IFRS+17
  - Concepts/Contractual+Service+Margin
  - Concepts/Financial+Statements
points: 13
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:df607b9f657d8eae93e9b46c60da1d94142c2fee9a6024860fae95eb12d1ee82
  sources:
    - "SOA Exam GH 201-C curated past questions, GH VRC, Fall 2024, Q6, pp. 82-84, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2024, Q6, pp. 156-160, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 24 #6, GH VRC Fall 24 #6 DATA, GH VRC Fall 24 #6 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
  open_findings: 2
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghvrc-2024f-q6.md
---

You are a valuation manager at XYZ Insurance Company, which specializes in selling term life insurance products. The year is 2022 and you are playing a pivotal role in leading XYZ's transition to IFRS 17.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Fall 24 #6*, *GH VRC Fall 24 #6 DATA*.

## Part a (2 points)

i. Describe the concept of Contractual Service Margin (CSM).

ii. Define the three "building blocks" used in the measurement of insurance contract liabilities under the General Measurement Approach (GMA).

iii. Describe how each "building block" under the GMA compares to the Canadian Asset Liability Method (CALM).

### Explanation

(i) The CSM represents the unearned profit from a group of insurance contracts. At contract inception, if the FCF including all cash flows of the contract (i.e., including acquisition expenses and all premiums) is less than zero, the CSM is established to offset that negative amount so there is no front-ending of profit. The CSM is then released into income as insurance contract services are provided.

(ii) Three building blocks:

- The estimated future cash flows laying within the boundary of the contract, based on the "expected value (i.e., the probability-weighted mean) of the full range of possible outcomes" and reflecting "conditions existing at the measurement date" (that is, there is no lock-in of assumptions).
- The impact of discounting for the time value of money.
- Risk adjustment to reflect "the compensation that the entity requires for bearing the uncertainty about the amount and timing of the cash flows".

(iii) General Measurement Approach (GMA) vs CALM:

- Present value of future cash flows: Conceptually, this is similar to the current CIA liability PfADs. Projected cashflows may be different under IFRS17 due to level of aggregation, contract boundary, and the concept of probability weighted cashflows.
- Risk adjustment for non-financial risk: Conceptually, this is similar to current CIA PfADs for non-economic risk. Under IFRS17 there are no asset related MfADs, such as asset default, investment expenses, or reinvestment risk (C3). Diversification of risks may be viewed differently.
- Contractual service margin (CSM): CSM is a new concept versus current CIA standards, which allow front-ending of profit at issue.

### Examiner Report

This question was testing candidates general understanding of IFRS 17 and how to construct financial statements. Most candidates demonstrated a strong understanding of the concept of CSM and how to calculate CSM. However, many candidates fell short in demonstrating an understanding of other components of the IFRS reporting. Part (g), where candidates were asked to apply their knowledge was not done particularly well.

Candidates generally did well in this section. Not all the details in the solution were required for full credit.

## Part b (3 points)

In the Excel spreadsheet, you are provided with the following information:

- A summary of projections for term life business to be issued in 2023
- Valuation assumptions

XYZ's term life block of business will be assessed using the GMA.

Calculate the components of the liability on initial recognition as of January 1, 2023. State any assumptions and show your work.

2023 term life business, in \$ million CAD:

| Year | Sum insured | Expected premiums | Expected claims |
|---|---|---|---|
| 2023 | 151 | 45 | 1 |
| 2024 | 121 | 36 | 15 |
| 2025 | 100 | 30 | 18 |
| 2026 | 95 | 29 | 25 |
| 2027 | 87 | 26 | 30 |
| 2028 | 85 | 26 | 30 |
| 2029 | 75 | 23 | 26 |
| 2030 | 63 | 19 | 34 |
| 2031 | 50 | 15 | 22 |
| 2032 | 21 | 6 | 10 |

| Valuation assumption | Value |
|---|---|
| 2023 discount rate | 4.50% |
| Commissions | 5% of premium |
| Mortality risk adjustment | 1.50% of sum insured |
| Asset earned rate | 5.50% |
| Acquisition expense | None |

Premiums are assumed to be paid at the beginning of each year, and claims at the end of each year.

### Explanation

In \$ million:

| Component | Amount |
|---|---|
| PV Premiums | 221.2091 |
| PV Claims | -162.7977 |
| PV Commissions | -11.0605 |
| PV Risk Adjustment CFs | -11.0393 |
| **CSM at initial recognition** | **36.3117** |
| Liability on Initial Recognition | 0 |

The opening balances are BEL -47.3510, risk adjustment 11.0393 and CSM 36.3117.

The SOA's full working is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Fall 24 #6 SOLUTION*.

### Examiner Report

This part of the question explicitly asked candidates to calculate the components of the liability on initial recognition, not only the CSM. Candidates needed to show their work, and label the initial BEL (PV Premiums, PV Claims, PV Commissions) and PV RA cash flows for full credit.

## Part c (2 points)

Construct the CSM Amortization Schedule for years 2023 to 2032. State any assumptions and show your work.

### Explanation

Assume total sum insured used as coverage units. As this is a 2023 cohort, the 2023 interest rate is used, the CSM locked-in rate. In \$ million:

| Year | Coverage units | Amortization | CSM beginning of year | Interest | CSM amortization | CSM end of year |
|---|---|---|---|---|---|---|
| 2023 | 151 | 17.81% | 36.31 | 1.63 | -6.76 | 31.19 |
| 2024 | 121 | 17.36% | 31.19 | 1.40 | -5.66 | 26.93 |
| 2025 | 100 | 17.36% | 26.93 | 1.21 | -4.89 | 23.26 |
| 2026 | 95 | 19.96% | 23.26 | 1.05 | -4.85 | 19.46 |
| 2027 | 87 | 22.83% | 19.46 | 0.88 | -4.64 | 15.69 |
| 2028 | 85 | 28.91% | 15.69 | 0.71 | -4.74 | 11.65 |
| 2029 | 75 | 35.89% | 11.65 | 0.52 | -4.37 | 7.81 |
| 2030 | 63 | 47.01% | 7.81 | 0.35 | -3.84 | 4.32 |
| 2031 | 50 | 70.42% | 4.32 | 0.19 | -3.18 | 1.34 |
| 2032 | 21 | 100.00% | 1.34 | 0.06 | -1.40 | 0.00 |

The SOA's full working is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Fall 24 #6 SOLUTION*.

### Examiner Report

Candidates did generally well on this question and demonstrated they were able to construct the CSM amortization schedule. Full credit was awarded where errors were carried forward from part (b).

## Part d (1 point)

Calculate the components of the Insurance Financial Expense for the year 2023. State any assumptions and show your work.

### Explanation

In \$ million:

| Component | Calculation | Amount |
|---|---|---|
| IFE on Best Estimate Liabilities | (-47.3510 + 45 - 2.25) x 4.5% | -0.2070 |
| IFE on Risk Adjustment | 11.0393 x 4.5% | 0.4968 |
| IFE on Contractual Service Margin | 36.3117 x 4.5% | 1.6340 |
| **Insurance Finance Expense** |  | **1.9238** |

The SOA's full working is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Fall 24 #6 SOLUTION*.

### Examiner Report

This question asked candidates to calculate the components. Candidates needed to show their work and label each component for full credit. Partial credit was given if the candidate only did a calculation for IFIE

## Part e (2 points)

Construct the Statement of Expected Profit or Loss for the year 2023. State any assumptions and show your work.

### Explanation

Expected profit or loss for 2023, in \$ million:

| Item | Amount |
|---|---|
| **Insurance Service Revenue** |  |
| Release of CSM | 6.7569 |
| Release of Risk Adjustment | 2.2650 |
| Expected Claims | 1.0000 |
| Expected Expenses | 2.2500 |
| Recovery of Acquisition Cash Flows | 0.0000 |
| **Insurance Service Revenue** | **12.2719** |
| **Insurance Service Expense** |  |
| Claims Incurred | 1.0000 |
| Expenses Incurred | 2.2500 |
| Amortization of Acquisition Cash Flows | 0.0000 |
| **Insurance Service Expense** | **3.2500** |
| Other expenses | 0.0000 |
| **Financial Gain/Loss** |  |
| Investment Income | 2.2963 |
| Insurance Financial Expense | -1.9238 |
| **Financial Gain/Loss** | **0.3725** |
| **Expected Profit or Loss** | **9.3944** |

The SOA's full working is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Fall 24 #6 SOLUTION*.

> [!note] Editor's note
> Claims are paid at the end of the year, so the whole \$42.75 million of premium less commission earns 5.5%. That is \$2.3513 million, and the profit is \$9.4494 million, not \$9.3944 million.

### Examiner Report

Most candidates recognized how to calculate Insurance Service Result (Insurance Service Revenue and Insurance Service Expense) but were challenged to complete the other sections of the statement. All components (even those with 0 values) were required to be disclosed in the statement for full credit.

## Part f (1 point)

In 2024, XYZ plans to diversify its portfolio by introducing medical and stop-loss drug insurance products. To attract customers, it is anticipated that some of the policies will be offered at significantly discounted prices.

Explain how insurance companies need to segment their insurance contracts according to IFRS 17.

### Explanation

Under IFRS 17, contracts considered to be similar risk must be managed together. A group of contracts:

- Contain contracts issued in one issue year only.
- Contain contracts that are in a similar product line.

Furthermore, insurer should divide a portfolio of insurance contracts issued into at least the following:

- A group of contracts that are onerous at initial recognition, if any.
- A group of contracts that at initial recognition have no significant possibility of becoming onerous subsequently, if any.
- A group of the remaining contracts in the portfolio, if any.

### Examiner Report

Most candidates did well in recalling this information. Not all the points below were required for full credit.

## Part g (2 points)

Recommend portfolios XYZ should include in their 2024 accounting disclosure according to IFRS 17. Justify your response.

### Explanation

Company XYZ would need to have at least the following portfolios:

- 2024 Group Term business portfolio. Assuming Company XYZ continues to sell Term life business, the new business will need to be set up in a separate cohort from the existing 2023 cohort.
- Separate portfolios for 2024 Group Term, 2024 Medical & 2024 Drug cohorts. These are distinctly different product lines.
- Furthermore, there is a good chance that the medical and drug business being sold heavily discounted will be onerous at initial recognition. Therefore, the 2024 medical & 2023 drug cohorts will need to be split into an "onerous group" as well as a "no significant possibility of becoming onerous" group. These contracts would need be in its own separate portfolio with a loss component.
- 2023 Group Term business portfolio (established earlier).
- Depending on how long Company XYZ has been in business (we only know the company has been established before Jan 1, 2023), there will likely also be 2022, 2021, 2020, etc. Group Term business portfolio. Each year must be in its own cohort.

### Examiner Report

Although candidates were able to explain the considerations needed for grouping contracts in part (f), most candidates had difficulties in apply the concepts in this question. Candidates needed to recognize that Company XYZ needed to have different cohort years for business in 2023 and 2024, as well as different cohorts for different lines of business (i.e. life, medical, etc.) A proposed set up of cohorts was required for full credit. Partial credit was not awarded for re-iterating what was mentioned in part (f). Various answers were accepted, as long as the proposal was justified. This level of detail below was not required for full credit.
