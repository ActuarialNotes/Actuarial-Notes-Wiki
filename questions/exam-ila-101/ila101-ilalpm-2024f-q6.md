---
id: "ila101-ilalpm-2024f-q6"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Life Insurance"
learning_objective: "Individual Life and Annuity Product Design and Pricing"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Life+Insurance
  - Concepts/Non-Guaranteed+Element
  - Concepts/Mortality
  - Concepts/Lapse
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9ae39fda1901da8993e1f9588801124928890400fc7381ea3570b4da8c95a86b
  sources:
    - "ILA101 Questions, Fall 2024 LPM Question 6, p.163-166, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2024 LPM Question 6, p.293-299, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
    - "https://www.soa.org/globalassets/assets/files/edu/2024/fall/exams/2024-fall-ilalpm-exam.xlsx, tab Question 6 (b), sha256:9577260bd15578b6b49934eb9df1908c624e6e310bd55411d950f28f74fce2e1 — https://www.soa.org/globalassets/assets/files/edu/2024/fall/exams/2024-fall-ilalpm-exam.xlsx"
    - "https://www.soa.org/globalassets/assets/files/edu/2024/fall/case-study/ilalpm.xlsx, tab Whole Life Product, sha256:d061f1e269d52663cac1e98c9e079b155cd195fe79462e98b2f8a9afa5738dfd — https://www.soa.org/globalassets/assets/files/edu/2024/fall/case-study/ilalpm.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2024f-q6.md
---

**Questions 6 and 7 pertain to the Case Study.**

You have been asked to reprice TTPD's 20-pay whole life product with competitive premiums and a return of premium rider to be marketed in the qualified market using an assumption of 60% male and 40% female.

## Part a (4 points)

Critique each of the following statements:

A. There is no reason to worry about the product being lapse supported because it's a limited-pay whole life product.

B. To determine relevant characteristics of the product, only the chief operating officer and chief actuary were interviewed on how the product will be administered. They were asked about limitations in administrative or valuation systems that could impact the product design or pose operational risks. There was no reason to interview the chief marketing officer.

C. For a non-participating whole life product, cash values are fixed at issue, making current interest rates irrelevant to the consumer.

### Explanation

(a) A – False:

- All limited pay policies have a degree of lapse support, but most are purely technical and will not cause problems for the company.
- Adding a ROP rider will result in backloaded pay out and convert the policy to be lapse supported.
- It is the cash values (which are benefits paid early) that help lower the degree of lapse support.
- Unrealistic lower initial premiums along with high ultimate lapse rates can cause the product to be lapse supported.

B – First sentence is true but second is false for the following reasons since chief marketing officer would know:

- What's the intended design objectives of the product
- What's the intended market, anticipated sales, and the competitive alternatives to the product
- How the product will be sold, for example, underwriting, distribution, and marketing

C – First part is true but second part is false:

- Interest rates affect the nonforfeiture values required by the states
- Interest rates may affect sales since consumer may want higher cash values/ lower premiums from a UL policies the reflects current interest rate environment
- Interest rates also affect the premium that is charged since pre-tax income would increase/decrease with higher/lower interest

### Examiner Report

This question tested candidates' knowledge and understanding about "lapse-supported" insurance, the criteria of the actuary's principle and the relevant characteristics of product, and life insurance product feature and finance. The candidates are expected to demonstrate how to analyze the data and establish the appropriate assumptions commonly used in actuarial pricing and product development. The candidates are also expected to describe nonguaranteed elements (NGEs) and apply requirements of applicable ASOPs.

In general, most candidates were able to articulate 20-pay limited pay may cause lapse-supportedness and adding the ROP can make the product more lapse-supported. However, most struggled with explaining why a product is lapse-supported (i.e. not paying the fair assets share or cash surrender value and competitive pricing are the drivers for lapse-supportedness). Most candidates did reasonably well in part (B) and articulate that the CMO is important in the designing and marketing of the products. Candidates did not do as well on part (C) as they did not articulate how interest rate change can impact the company's earnings and well non-forfeiture values but most able to articulate the disintermediation risk from lapse/surrender.

## Part b (3 points)

Calculate the duration 20 mortality rate for issue age 45 using the mortality rates provided in the case study (see the Excel spreadsheet.) Show all work.

Mortality assumptions from Case Study:

| Age | Male | Female |
|---|---|---|
| 45 | 1.87 | 0.86 |
| 46 | 1.99 | 0.96 |
| 47 | 2.11 | 1.08 |
| 48 | 2.25 | 1.21 |
| 49 | 2.40 | 1.35 |
| 50 | 2.56 | 1.50 |
| 51 | 2.74 | 1.65 |
| 52 | 2.95 | 1.81 |
| 53 | 3.17 | 1.97 |
| 54 | 3.42 | 2.14 |
| 55 | 3.71 | 2.32 |
| 56 | 4.02 | 2.50 |
| 57 | 4.37 | 2.71 |
| 58 | 4.76 | 2.93 |
| 59 | 5.20 | 3.18 |
| 60 | 5.71 | 3.46 |
| 61 | 6.28 | 3.78 |
| 62 | 6.92 | 4.14 |
| 63 | 7.64 | 4.56 |
| 64 | 8.46 | 5.04 |
| 65 | 9.39 | 5.61 |
| 66 | 10.44 | 6.25 |
| 67 | 11.63 | 7.00 |
| 68 | 12.97 | 7.87 |
| 69 | 14.47 | 8.88 |
| 70 | 16.17 | 10.03 |

### Explanation

$$\text{Male } L_{45} = \text{Female } L_{45} = 100{,}000$$

$$\text{Blended } L_{45} = 60\% \times \text{Male } L_{45} + 40\% \times \text{Female } L_{45} = 100{,}000$$

$$L_{x+1} = L_x \times (1 - Q_x/1000)$$

$$\text{Blended } L_{x+1} = 60\% \times \text{Male } L_{x+1} + 40\% \times \text{Female } L_{x+1}$$

$$\text{Blended } Q_x / 1{,}000 = \left(1 - \frac{\text{Blended } L_{x+1}}{\text{Blended } L_x}\right) \times 1{,}000$$

| Age | Blended Qx | Male lx | Female lx | 60% Male lx | 40% Female lx | Blended lx | Qx / 1,000 |
|---|---|---|---|---|---|---|---|
| 45 | 1.47 | 100,000.00 | 100,000.00 | 60,000.00 | 40,000.00 | 100,000.00 | 1.47 |
| 46 | 1.58 | 99,813.00 | 99,914.00 | 59,887.80 | 39,965.60 | 99,853.40 | 1.58 |
| 47 | 1.70 | 99,614.37 | 99,818.08 | 59,768.62 | 39,927.23 | 99,695.86 | 1.70 |
| 48 | 1.83 | 99,404.19 | 99,710.28 | 59,642.51 | 39,884.11 | 99,526.62 | 1.83 |
| 49 | 1.98 | 99,180.53 | 99,589.63 | 59,508.32 | 39,835.85 | 99,344.17 | 1.98 |
| 50 | 2.13 | 98,942.49 | 99,455.18 | 59,365.50 | 39,782.07 | 99,147.57 | 2.13 |
| 51 | 2.30 | 98,689.20 | 99,306.00 | 59,213.52 | 39,722.40 | 98,935.92 | 2.30 |
| 52 | 2.49 | 98,418.79 | 99,142.15 | 59,051.28 | 39,656.86 | 98,708.13 | 2.49 |
| 53 | 2.69 | 98,128.46 | 98,962.70 | 58,877.07 | 39,585.08 | 98,462.15 | 2.69 |
| 54 | 2.91 | 97,817.39 | 98,767.74 | 58,690.43 | 39,507.10 | 98,197.53 | 2.91 |
| 55 | 3.15 | 97,482.85 | 98,556.38 | 58,489.71 | 39,422.55 | 97,912.26 | 3.15 |
| 56 | 3.41 | 97,121.19 | 98,327.73 | 58,272.72 | 39,331.09 | 97,603.81 | 3.41 |
| 57 | 3.70 | 96,730.77 | 98,081.91 | 58,038.46 | 39,232.76 | 97,271.22 | 3.70 |
| 58 | 4.02 | 96,308.05 | 97,816.11 | 57,784.83 | 39,126.44 | 96,911.27 | 4.02 |
| 59 | 4.38 | 95,849.63 | 97,529.51 | 57,509.78 | 39,011.80 | 96,521.58 | 4.38 |
| 60 | 4.80 | 95,351.21 | 97,219.36 | 57,210.72 | 38,887.74 | 96,098.47 | 4.80 |
| 61 | 5.27 | 94,806.75 | 96,882.98 | 56,884.05 | 38,753.19 | 95,637.24 | 5.27 |
| 62 | 5.79 | 94,211.37 | 96,516.77 | 56,526.82 | 38,606.71 | 95,133.53 | 5.79 |
| 63 | 6.39 | 93,559.42 | 96,117.19 | 56,135.65 | 38,446.87 | 94,582.53 | 6.39 |
| 64 | 7.07 | 92,844.63 | 95,678.89 | 55,706.78 | 38,271.56 | 93,978.33 | 7.07 |
| 65 | 7.85 | 92,059.16 | 95,196.67 | 55,235.50 | 38,078.67 | 93,314.17 | 7.85 |
| 66 | 8.73 | 91,194.73 | 94,662.62 | 54,716.84 | 37,865.05 | 92,581.88 | 8.73 |
| 67 | 9.73 | 90,242.65 | 94,070.98 | 54,145.59 | 37,628.39 | 91,773.98 | 9.73 |
| 68 | 10.87 | 89,193.13 | 93,412.48 | 53,515.88 | 37,364.99 | 90,880.87 | 10.87 |
| 69 | 12.16 | 88,036.30 | 92,677.32 | 52,821.78 | 37,070.93 | 89,892.71 | 12.16 |
| 70 | 13.63 | 86,762.41 | 91,854.35 | 52,057.45 | 36,741.74 | 88,799.19 | 13.63 |

The duration 20 mortality rate for issue age 45 (per 1,000) = Blended $l_{65}$ / Blended $l_{64}$ = (1-93.314.17/93.978.33) x 1,000= 7.07

### Examiner Report

Many candidates didn't do well on this calculation question. A common mistake was to calculate the duration 20 mortality rate by taking the weighted average of male and female mortality at attained age 65. A few candidates were able to receive the full credit by correctly calculating the blended lx and then duration 20 mortality rate.

## Part c (3 points)

The chief actuary has proposed using indeterminate premiums in the product design to reduce the product's risk.

(i) Explain how the proposal will reduce risk.

(ii) Describe three elements of ASOP 2, "Nonguaranteed Elements for Life Insurance and Annuity Products", that TTPD should consider in developing an indeterminate premium whole life product.

### Explanation

(i)

Indeterminate premiums: Some typically older term and permanent traditional products specify a guaranteed premium scale and a nonguaranteed premium scale (the indeterminate premium). The current premium scale may be guaranteed for some period of time.

- Levels of these NGEs are set at the time of product pricing based on anticipated future experience at the time. Once issued, contract language allows insurers to revise these elements and defines a guaranteed maximum or guaranteed minimum level for each element. Charges cannot be increased higher, and credits cannot be decreased lower than guaranteed levels, though the insurer typically enjoys broad discretion on adjustments within those guaranteed limits.
- From the insurer's perspective, product performance depends on how well the NGEs align with anticipated experience. At the time of product pricing, levels of NGEs are set based on anticipated experience factors to meet the insurer's profit objectives. In the future, if experience emerges differently than originally anticipated, the insurer, in accordance with the provisions in the policy form and insurance laws and regulations, may revise NGEs to reflect new anticipated experience factors

(ii)

ASOP 2 provides guidance for the practicing actuary to consider when determining NGEs for life insurance and annuity policies written on individual policy forms, where NGEs may vary at the discretion of the insurer.

- Determination applies to both the initial NGE determination at product pricing or issue, and subsequent NGE determinations for inforce business at dates after issue.
- ASOP 2 introduces the concept of an NGE Framework, which is defined as a combination of the company's determination policy, method by which the insurer defines a policy class, and any other relevant criteria or principles that are used to determine NGEs.
- The determination policy reflects the insurer's governing principles or objectives for determining NGEs. The policy could be a single document or a collection of documents. It includes profitability and capital objectives, along with requirements for and frequency of reviews of NGEs. Per ASOP 2, while a specific cadence is not prescribed, the company should declare a "maximum time period" that is not exceeded between successive reviews of NGEs.
- Each of these reviews affords the actuary the opportunity to assess whether the existing NGE scale can be revised given the currently anticipated experience factors applicable to the inforce business in question.
- Policy classes are policies that are grouped together when determining NGEs. The methodology for defining classes for both future sales and inforce policies is included in the NGE framework. Different NGEs can have different class definitions, as long as they are appropriately reflective of differences within anticipated experience factors.
- Class definition is not expected to change after issue but if necessary, it can be redefined or combined if new information supports the change.

### Examiner Report

In general, most candidates struggled with this question. Most candidates were able to articulate how indeterminate premium structure helps with risk mitigation and competitiveness of the product design. However, most did not articulate the indeterminate framework and ASOP 2 requirements well. Candidates will receive bonus credit by commentating that a premium adjustment cannot be used to recoup past losses or distribute past gains.
