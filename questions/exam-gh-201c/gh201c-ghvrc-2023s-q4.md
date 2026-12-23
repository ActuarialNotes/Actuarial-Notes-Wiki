---
id: "gh201c-ghvrc-2023s-q4"
exam: "Exam GH-201C"
originally_exam: "Exam GHVRC"
topic: "IFRS"
learning_objective: "Financial Statements"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/IFRS
  - Concepts/Contractual+Service+Margin
  - Concepts/Claim+Reserve
  - Concepts/Actual+vs+Expected+Analysis
  - Concepts/Disability+Income+Insurance
points: 11
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:965e450d984b583e35a1cd50ee1aad4f36c93b126a960819ca0262e0b8737638
  sources:
    - "SOA Exam GH 201-C curated past questions, GH VRC, Spring 2023, Q4, pp. 34-36, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2023, Q4, pp. 54-59, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tab GH VRC Spring 23 #4, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
  open_findings: 3
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghvrc-2023s-q4.md
---

You are the appointed actuary at XYZ insurance company. Recently, XYZ acquired a closed block of individual long-term disability (LTD) business from ABC insurance company (ABC). The closed block is composed entirely of disabled individuals.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Spring 23 #4*.

## Part a (1 point)

Identify the types of liabilities that XYZ would need to hold for the acquired block from ABC. Justify your response.

### Explanation

- Due & Unpaid (D&U) Liabilities – liabilities for claims that have been reported, adjudicated and processed, but for which final payment has not been recorded as of the valuation date.
- Loss Adjustment Expense (LAE) – liability for admin costs associated with the adjudicated of unpaid claims.
- Outstanding Accounting Feeds – amounts which have been acknowledged as payments, but for which no check has yet been cut as of the valuation date.
- Present Value of Amounts Net Yet Due – covers claims that were incurred on or before the valuation date which have not accrued as of valuation date.

### Examiner Report

This question tested candidates' knowledge on insurance reserving. Overall, candidates did well on part (a) and (b), but had difficulties with subsequent sections. Partial credit was awarded if the LRC or LIC calculation was not fully complete, or simplifying assumptions were made to continue to subsequent sections.

Partial credit was awarded to identify the type of liabilities, but justifications were required for full credit. Only items pertaining to disabled or in payment claims were applicable. No credit was awarded for other reserves, such as incurred but not reported reserve, policy reserve or unearned premium reserve.

## Part b (1 point)

You are provided with the following sample policyholder data as a model representative point for the acquired block of ABC:

| | Sample Policyholder A |
|---|---|
| Status | Disabled |
| Valuation date | December 31, 2022 |
| Date of birth | December 31, 1967 |
| Date of disability | June 30, 2016 |
| Elimination Period | 6 months |
| Benefit termination age | 65 |
| Annual benefit payment after Elimination Period | \$30,000, paid annually on December 31 |
| Cost of Living Adjustment (COLA) | 2%, applied annually at the beginning of each calendar year |
| Contractual Service Margin (CSM) balance as at the valuation date | \$25,000 |

| | Valuation assumptions |
|---|---|
| Locked-in discount rate | 4.0% per annum |
| Asset earned rate | 4.5% per annum |
| CSM accretion rate | 3.0% per annum |

**2022 Claims Termination Rate Study**

| Claims Duration | Year 1 | Year 2 | Year 3 | Year 4+ |
|---|---|---|---|---|
| Expected Termination (per 1,000 lives) | 500 | 150 | 75 | 200 |
| Actual Terminations (per 1,000 lives) | 350 | 200 | 100 | 150 |

Calculate a best estimate tabular claim reserve for Policyholder A as of the valuation date. State any assumptions and show your work.

### Explanation

Formula for tabular reserve: sum payment (benefit\*continuance\*interestdiscount)

Assumptions made:

- Given this is a best estimate reserve, actual asset earned rate should be used to reflect market rates. Without indicating rationale for why actual terminations are different from expected, we assume expected terminations (current assumptions) hold.

| Date of Payment | | 30/06/2016 | 31/12/2017 | 31/12/2018 | 31/12/2019 | 31/12/2020 | 31/12/2021 | 31/12/2022 | | | | |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Age | | | 50 | 51 | 52 | 53 | 54 | 55 | | | | |
| Annual Benefit | | | \$ 30,000 | \$ 30,600 | \$ 31,212 | \$ 31,836 | \$ 32,473 | \$ 33,122 | | | | |
| Expected Termination per 1,000 lives | | | 500 | 150 | 75 | 200 | 200 | 200 | | | | |
| Actual Termination per 1,000 lives | | | 350 | 200 | 100 | 150 | 150 | 150 | | | | |
| Calculate Reserve: | | Claim Duration | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| | | 12/31/2022 | 12/31/2023 | 12/31/2024 | 12/31/2025 | 12/31/2026 | 12/31/2027 | 12/31/2028 | 12/31/2029 | 12/31/2030 | 12/31/2031 | 12/31/2032 |
| Age of claimant | | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 |
| Benefit | 2.00% | \$ 33,122 | \$ 33,785 | \$ 34,461 | \$ 35,150 | \$ 35,853 | \$ 36,570 | \$ 37,301 | \$ 38,047 | \$ 38,808 | \$ 39,584 | \$ 40,376 |
| Asset Earn rate | 4.50% | 1.0000 | 0.9569 | 0.9157 | 0.8763 | 0.8386 | 0.8025 | 0.7679 | 0.7348 | 0.7032 | 0.6729 | 0.6439 |
| Continuance | 0.20 | 1.0000 | 0.8000 | 0.6400 | 0.5120 | 0.4096 | 0.3277 | 0.2621 | 0.2097 | 0.1678 | 0.1342 | 0.1074 |
| Discounted & Prob weighted cash flows | | \$ - | \$ 25,864 | \$ 20,196 | \$ 15,770 | \$ 12,315 | \$ 9,616 | \$ 7,509 | \$ 5,863 | \$ 4,578 | \$ 3,575 | \$ 2,792 |
| Best Estimate Reserve | | \$ 108,078 | | | | | | | | | | |

### Examiner Report

Candidates did fairly well on this section. Stating the formula and/or a properly labelled table was required for full credit as part of showing work. An assumption on which interest to use was required. Candidates needed to provide a reasonable explanation for their assumption selection.

## Part c (2 points)

As IFRS 17 became effective for the period beginning on January 1st, 2023, XYZ is exploring the different IFRS 17 approaches for the recognition of future revenues on the acquired block of business.

Compare and contrast the following approaches for revenue recognition under IFRS 17:

(i) Liability for Incurred Claims (LIC) approach

(ii) Liability for Remaining Coverage (LRC) approach

### Explanation

Unique for LIC approach:

- Coverage units would be the same regardless of whether the contract holder was in active life status or in disabled life status
- Views the insured event as the uncertain event that a policyholder becomes disabled, and the annuity payments are simply settlement of the claim
- Faster amortization pattern than the LIC approach
- CMS amortization based on PV of future payments
- Coverage unit calculated as:

$$CU_t = PV(\text{Annuity Payments})_t \times {}_tp_x$$

Unique for LRC approach

- No coverage for contract holders while in disabled life status
- Actuary would consider how recoveries from disability and return to active life status would affect the projection of coverage units
- Considers the insured events as both the uncertain event of the policyholder becoming disabled, and also remaining disabled and eligible to claim.
- Slower amortization pattern than the LIC approach
- Coverage unit calculated as:

$$CU_t = (\text{Annualized Annuity Payment})_t \times {}_tp_x$$

Similarities between LIC and LRC approaches:

- These approaches are applied to health products that have annuity payments, such as individual disability, GLTD or LTC.
- The approach is used for determining amortization pattern of CSM
- Both approaches deemed valid interpretations of IFRS 17
- Judgement is involved by the actuary in determining which approach is used

### Examiner Report

In general, candidates did not score well on this section. Most candidates did not mention any similarities between the two approaches. Not all points listed below was required for full credit.

## Part d (4 points)

Construct the CSM amortization schedule as of the valuation date under the following approaches, using Policyholder A as a representative point for the acquired block of business:

(i) LIC approach

(ii) LRC approach

State any assumptions and show your work.

### Explanation

| | | \*\*\* LIC APPROACH \*\*\* | | | | | | | | | | |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Year beginning | | 12/31/2022 | 12/31/2023 | 12/31/2024 | 12/31/2025 | 12/31/2026 | 12/31/2027 | 12/31/2028 | 12/31/2029 | 12/31/2030 | 12/31/2031 | 12/31/2032 |
| Benefit Payments | | | \$ 33,785 | \$ 34,461 | \$ 35,150 | \$ 35,853 | \$ 36,570 | \$ 37,301 | \$ 38,047 | \$ 38,808 | \$ 39,584 | \$ 40,376 |
| PV of Future Benefits | | | \$ 109,991 | \$ 84,003 | \$ 63,612 | \$ 47,613 | \$ 35,060 | \$ 25,210 | \$ 17,483 | \$ 11,419 | \$ 6,662 | \$ 2,929 |
| Probabilty of Survival | | 1.0000 | 0.8000 | 0.6400 | 0.5120 | 0.4096 | 0.3277 | 0.2621 | 0.2097 | 0.1678 | 0.1342 | 0.1074 |
| discounting @ locked-in discounting rate | 4.00% | 1.0000 | 0.9615 | 0.9246 | 0.8890 | 0.8548 | 0.8219 | 0.7903 | 0.7599 | 0.7307 | 0.7026 | 0.6756 |
| Current service | | | 87,993 | 53,762 | 32,569 | 19,502 | 11,488 | 6,609 | 3,666 | 1,916 | 894 | 314 |
| current + future service | | | 218,714 | 130,721 | 76,959 | 44,390 | 24,888 | 13,400 | 6,791 | 3,124 | 1,209 | 314 |
| CSM amortization factor | | | 40.2% | 41.1% | 42.3% | 43.9% | 46.2% | 49.3% | 54.0% | 61.3% | 74.0% | 100.0% |
| BoY CSM | | | 25,000.00 | 15,390.28 | 9,332.53 | 5,544.49 | 3,201.85 | 1,775.57 | 926.84 | 439.23 | 175.00 | 46.90 |
| Interest accredition | 3.00% | - | 750.00 | 461.71 | 279.98 | 166.33 | 96.06 | 53.27 | 27.81 | 13.18 | 5.25 | 1.41 |
| CSM with interest accretion | | | 25,750.00 | 15,851.98 | 9,612.51 | 5,710.82 | 3,297.90 | 1,828.84 | 954.64 | 452.40 | 180.25 | 48.31 |
| CSM Amortization | | - | 10,359.72 | 6,519.45 | 4,068.02 | 2,508.98 | 1,522.33 | 902.00 | 515.42 | 277.40 | 133.35 | 48.31 |
| EoY CSM | | 25,000.00 | 15,390.28 | 9,332.53 | 5,544.49 | 3,201.85 | 1,775.57 | 926.84 | 439.23 | 175.00 | 46.90 | - |

| | | \*\*\* LRC APPROACH \*\*\* | | | | | | | | | | |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Year beginning | | 12/31/2022 | 12/31/2023 | 12/31/2024 | 12/31/2025 | 12/31/2026 | 12/31/2027 | 12/31/2028 | 12/31/2029 | 12/31/2030 | 12/31/2031 | 12/31/2032 |
| Benefit Payments | | | \$ 33,785 | \$ 34,461 | \$ 35,150 | \$ 35,853 | \$ 36,570 | \$ 37,301 | \$ 38,047 | \$ 38,808 | \$ 39,584 | \$ 40,376 |
| Probabilty of Survival | | 1.0000 | 0.8000 | 0.6400 | 0.5120 | 0.4096 | 0.3277 | 0.2621 | 0.2097 | 0.1678 | 0.1342 | 0.1074 |
| Current service | | | 27,028 | 22,055 | 17,997 | 14,685 | 11,983 | 9,778 | 7,979 | 6,511 | 5,313 | 4,335 |
| current + future service | | | 127,664 | 100,637 | 78,582 | 60,585 | 45,900 | 33,917 | 24,138 | 16,159 | 9,648 | 4,335 |
| CSM amortization factor | | | 21.2% | 21.9% | 22.9% | 24.2% | 26.1% | 28.8% | 33.1% | 40.3% | 55.1% | 100.0% |
| BoY CSM | | | 25,000.00 | 20,298.46 | 16,325.49 | 12,964.25 | 10,116.49 | 7,699.60 | 5,644.17 | 3,891.80 | 2,393.41 | 1,107.72 |
| Interest accredition | 3.00% | - | 750.00 | 608.95 | 489.76 | 388.93 | 303.49 | 230.99 | 169.33 | 116.75 | 71.80 | 33.23 |
| CSM with interest accretion | | | 25,750.00 | 20,907.41 | 16,815.26 | 13,353.18 | 10,419.98 | 7,930.59 | 5,813.49 | 4,008.55 | 2,465.21 | 1,140.95 |
| CSM Amortization | | - | 5,451.54 | 4,581.91 | 3,851.01 | 3,236.69 | 2,720.38 | 2,286.42 | 1,921.69 | 1,615.14 | 1,357.50 | 1,140.95 |
| EoY CSM | | 25,000.00 | 20,298.46 | 16,325.49 | 12,964.25 | 10,116.49 | 7,699.60 | 5,644.17 | 3,891.80 | 2,393.41 | 1,107.72 | - |

> [!note] Editor's note
> In (i), the LIC schedule weights by survival twice, because the present values of \$109,991 and so on already include it. Without the second weighting, 27.2% of the CSM, or \$7,011, is released in 2023, not \$10,359.72. LIC still releases the CSM faster than LRC.

### Examiner Report

Candidates did not score well on this question and had difficulties with the practical application of LIC and LRC in calculations.

## Part e (1 point)

Recommend an approach for XYZ for revenue recognition of the acquired block of business. Justify your answer.

### Explanation

I would recommend using the LRC approach due to the following reasons:

- This block has disabled life only, so LIC would be difficult to implement (uncertain event that the policyholder becomes disabled has already passed)
- LRC is more reasonable since the insured event is on the eligibility of the remaining disabled
- LRC has a slower amortization pattern of the CSM than the LIC approach, which may be favorable to XYZ.

Also, XYZ is looking to acquire this business.

- Under IFRS 17, liability for settlement of a claim is to be established as a LRC rather than an LIC. On acquisition of obligations in the claim settlement period, the liability established by the acquirer would be LRC rather than LIC, regardless of how the entity from which the obligations were acquired accounted for the obligations. So, if acquired, XYZ would be required to set this up under LRC eventually under IFRS17 accounting policy.

### Examiner Report

A recommendation was required for full mark. Alternative answers were accepted if they were justified.

## Part f (1 point)

You have concerns over the recent claims termination experience at ABC insurance company.

Critique the 2022 claims termination rate study based on actual-to-expected (A/E) ratios. State any assumptions and show your work.

### Explanation

| Claims Duration | 1.00 | 2.00 | 3.00 | 4+ |
|---|---|---|---|---|
| Expected Termination (Rate per 1,000 lives) | 500 | 150 | 75 | 200 |
| Actual Terminations (Rate per 1,000 lives) | 350 | 200 | 100 | 150 |
| Calculate A/E | 0.70 | 1.33 | 1.33 | 0.75 |

Assuming the inforce block is similar to model point provided, the block is running at a 0.75 A/E ratio. Overall, there are less terminations than expected. For disability, this means that termination experience was worse than expected. The expected terminations may need to be adjusted for future reserve calculations.

### Examiner Report

Only partial credit was awarded for calculating the A/E ratios. For full credit, a critique or conclusion was needed to be provided based on the information derived.

## Part g (1 point)

Propose questions that XYZ should ask to ABC in order to get a deeper understanding of their 2022 experience study results.

### Explanation

- How was credibility defined and was there sufficient data used for the study? If the study was supplemented by industry table, which industry table was used?
- What types of terminations were included? Is it largely recovery or deaths driving terminations?
- What are the exposure characteristics?
- Voluntary Claims Settlements - how they were treated in the study?
- How did the most recent experience study result compare to prior experience studies, such as 2019 or prior?
- What was the source of the raw data used to calculate?
- Was there a claim runoff study also completed?
- Were there any other grouping splits, other than duration, considered? Such as age, COLA indicator, diagnosis, more granular duration bucketing, etc.

### Examiner Report

Most candidates did well on this section. Most candidates recognized that information around how the experience study results were calculated need to be reviewed. Not all the considerations listed below was required for full credit.
