---
id: "gh201c-ghfvc-2021f-q5"
exam: "Exam GH-201C"
originally_exam: "Exam GHFVC"
topic: "IFRS"
learning_objective: "Financial Statements"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/IFRS
  - Concepts/IFRS+17
  - Concepts/Financial+Statements
  - Concepts/Contractual+Service+Margin
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0ba99176c7ec08fa5508a855b0d365cc825888334adffabeef226aae51e0f197
  sources:
    - "SOA Exam GH 201-C curated past questions, GH FVCC, Fall 2021, Q5, p. 54, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH FVCC, Fall 2021, Q5, pp. 95-100, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tab GH FVCC Fall 21 #5, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
  open_findings: 2
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghfvc-2021f-q5.md
---

You are the actuary responsible for the implementation of the International Financial Reporting Standards (IFRS) 17 at XYZ Life Insurance Company (XYZ) in Canada.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH FVCC Fall 21 #5*.

## Part a (1 point)

List the key differences in comparing a valuation under IFRS 17 to the current valuation practice under Canadian GAAP.

### Explanation

- IFRS 17 requires a base calculation of a present value of future cash flows, which is clearly an actuarial calculation that the actuary will perform but this calculation must use an unbiased estimate of future experience and a discount rate that is consistent with IFRS 17 requirements.
- A separable risk adjustment must be added to the base present value, but the strength of that risk adjustment is intended to reflect the compensation that the entity requires for accepting the risk of uncertainty of the non-financial assumptions alone and thus is not solely determined by the actuary.
- The explicit risk adjustment allowed is restricted to reflecting non-financial risk. The calculation of the present value of future cash flows is intended to reflect a market consistent provision for financial risk, without additional margins.
- The derivation of the discount rate used in the base valuation as defined in the IFRS 17 standard reflects current yields in the market and is independent of both assets actually held and reinvestment strategies planned. Accordingly, the risk of asset and liability mismatch, including the assessment of the intention and ability of the entity to actually earn the assumed discount rate, is not addressed in the valuation.
- Future expenses not directly attributable to the costs of administering the business in force and settling claims are not included in the projected future cash flows.
- The valuation of policy liabilities is calculated without recognition of future deferred taxes.

### Examiner Report

In general, candidates performed better on parts a and c while part b, d and e needed more work.

This question was designed to test the understanding of how IFRS 17 compares to Canadian GAAP. In general, this question was well answered by many candidates. Candidates were required to have 4 of the 6 items listed below to receive full credit.

## Part b (1 point)

Describe how IFRS 17 will impact the role of the appointed actuary.

### Explanation

- The actuarial valuation performed for Canadian GAAP reporting has for years been the sole valuation needed in Canada for public and regulatory reporting purposes and the methods and assumptions have until now been left up to the profession to define in its SOP.
  - Also left to our SOP was the wording of the opinion on the valuation that the actuary should include in any report to the policyholders, shareholders, and regulator.
- Under IFRS 17, the actuary will be tasked for the first time to perform a valuation where the methodology and the approach to assumptions, and the overall accounting framework driving the financial statements, is controlled by an independent standard-setting party.
- The new accounting framework incorporates at its core an approach to valuation that is fundamentally different from existing accepted actuarial practice in Canada.
  - This valuation approach was developed specifically for international GAAP reporting and not for regulatory monitoring or solvency assessment purposes, which are outside their purview.
  - Under IFRS 17, the accounting profession in Canada is no longer ceding control over the valuation to the actuarial profession, as this measurement is specifically addressed by the IFRS 17 Standard and is intended to be universally applied among adopting national jurisdictions.
- Yet the formal role of the Appointed Actuary in Canada as defined in the ICA will still require a report and presumably a standard opinion on the results of the valuation as well as opinions related to other components of the actuary's role, and the CIA still requires that the valuation of policy liabilities be in accordance with accepted actuarial practice.
  - Accordingly, fundamental questions have to be answered about how to continue this historic multifaceted role under IFRS 17 and most urgently, how the responsibility of the actuary for the total policy liabilities is construed given these changes.

### Examiner Report

This question was designed to test the understanding of how IFRS 17 will impact the role of appointed actuary. In general, this question was not well answered by most candidates.

## Part c (2 points)

XYZ offers individual term life insurance products and fully insured group insurance products (Life, Short Term Disability, Long Term Disability, Health and Dental).

Propose an appropriate measurement method for each of XYZ's products. Justify your answer.

### Explanation

Type of measurement method under IFRS 17:

- PAA: premium allocation approach
- GMA: general measurement approach (or BBA: building block approach)
- VFA: variable fee approach

Traditional Term life product

- Traditional life product is subject to GMA since this product has long term liabilities, with the coverage period expanded to multiple years.

Group insurance

- Product with short term liabilities (Life, Health and Dental) less than a year are eligible for PAA.
- For products with coverage period longer than a year (e.g. LTD, group annuities), one should consider if the LRC calculated under the PAA would not be materially different than that under the GMA.
  - If at inception of the group an entity expects significant variability in the cash flows that would affect the measurement of the liability then this would lead to a response of 'No', not eligible for PAA.

Special considerations should be given to the following situations:

- New business rate guarantees beyond one-year period.
  - Depending on the wording of the group contract, if XYZ has obligation to provide insurance coverages during the guaranteed period and has no right to cancel the contract, GMA should be applied.
  - Otherwise, it is eligible for PAA.
- Treatment of Disability claims.
  - LTD claims can be treated as Liability for Incurred Claim (LIC) or Liability for Remaining Coverage (LRC).
  - If LTD is treated as LIC, LTD contracts are eligible for PAA.
  - If treated as LRC, check LRC calculated under PAA vs. GMA.

### Examiner Report

This question was designed to test the application of choosing appropriate measurement methods for various products of an insurance company. In general, this question was well answered by many candidates.

## Part d (2 points)

The individual pricing team of XYZ is planning to launch a renewable 10-year term individual life insurance product in 2022. The expected cash flows and assumptions for the base scenario are provided in the Excel spreadsheet.

Create the reconciliation of:

(i) (1 point) Risk Adjustment

(ii) (1 point) Contractual Service margin

State any assumptions and show your work.

### Explanation

(i) Reconciliation of Risk Adjustment (entire table is not shown)

| Entry | Time 1 | Time 2 | ... | Time 20 |
|---|---|---|---|---|
| Opening | 0 | 115,637 | ... | 7,402 |
| Changes Related to Future Services: New Business | 118,882 | 0 | ... | 0 |
| Change Related to Future Services: Assumptions | 0 | 0 | ... | 0 |
| Expected Cash Inflows | 0 | 0 | ... | 0 |
| Expected Cash Outflows | 0 | 0 | ... | 0 |
| Insurance Finance Expense | 4,755 | 4,625 | ... | 296 |
| Changes Related to Current Services: Experience | 0 | 0 | ... | 0 |
| Changes Related to Current Services: Release | (8,000) | (7,597) | ... | (7,698) |
| Closing | 115,637 | 112,666 | ... | 0 |

- Changes related to future services: new business @ time 1 = NPV(expected risk adjustment CFs at 4% discounting)
- Insurance finance expense = (opening balance + changes related to future services: new business) x discount rate of 4%
- Changes related to current services: release = actual risk adjustment CFs
- Closing = sum of column

(ii) Reconciliation of Contractual service margin (entire table is not shown)

| Entry | Time 1 | Time 2 | ... | Time 20 |
|---|---|---|---|---|
| Opening | 0 | 65,696 | ... | 1,544 |
| Changes Related to Future Services: New Business | 70,830 | 0 | ... | 0 |
| Change Related to Future Services: Assumptions | 0 | 0 | ... | 0 |
| Expected Cash Inflows | 0 | 0 | ... | 0 |
| Expected Cash Outflows | 0 | 0 | ... | 0 |
| Insurance Finance Expense | 2,833 | 2,628 | ... | 62 |
| Changes Related to Current Services: Experience | 0 | 0 | ... | 0 |
| Changes Related to Current Services: Release | (7,967) | (7,868) | ... | (1,605) |
| Closing | 65,696 | 60,456 | ... | 0 |

- Changes related to future services: new business @ time 1 = CSM at initial recognition
- Insurance finance expense = (opening balance + changes related to future services: new business) x locked in CSM rate of 4%
- Changes related to current services: release = sum of (opening, changes related to future service: new business, changes related to future service: assumptions, expected cash inflows, expected cash outflow, insurance finance expense, changes related to current services: experience) x coverage units reconciliation opening balance / sum of (coverage units reconciliation opening balance for all remaining periods)
- Closing = sum of column

### Examiner Report

Most candidates had difficulties answering the question, either not understanding the question was asking for a reconciliation or not understanding how to apply knowledge of risk adjustment and contractual service margin.

## Part e (2 points)

Construct a mock-up of a Profit and Loss statement under IFRS 17 for XYZ without providing any numbers.

### Explanation

**Statement of Profit or Loss**

**Insurance Service Revenue**

Release of CSM

Release of Risk Adjustment

Expected Claims

Expected Expenses

Recovery of Acquisition Cash Flows

**Total**

**Insurance Service Expense**

Claims Incurred

Expenses Incurred

Amortization of Acquisition Cash Flows

**Total**

**Other Expense**

**Financial Gain/Loss**

Investment Income

Insurance Financial Expense

**Total**

**Profit or Loss**

### Examiner Report

Most candidates were not able to identify how a profit and loss statement will look under IFRS 17.
