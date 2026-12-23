---
id: "cp321-ghdp-2022s-q3ace"
exam: "Exam CP-321"
originally_exam: "Exam GHDP"
topic: "Manual Rate"
learning_objective: "Manual Rates"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Manual+Rate
  - Concepts/Trend
  - Concepts/Medicare+Supplement+Insurance
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7c40cc9c229bcfaab1377b113d7e9ecfedd4261e5c7a376d8a5343b506c8a555
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 48-49, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 72-74, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO2 Q20 and LO2 A20, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghdp-2022s-q3ace.md
---

## Part a (1 point)

Describe Medicare Supplement pricing methods.

### Explanation

Issue Age: Priced for a target loss ratio or target rate of return over the lifetime of the policy; the rate an individual pays will be based upon his/her age at first issue

Attained Age: Priced to be self-sustaining at each age; rate will be based on the individual's current age, regardless of how long coverage has been in force

Community Rated: Regardless of characteristics of the member, everyone gets charged the same premium; rate increases periodically, usually annually

Modified Community Rated: Employs a limited number of variations that may be based on age, duration, or other parameters

### Examiner Report

This question assessed the candidate's knowledge of pricing techniques, including normalization of trends, application of expense ratios, and key elements of ACA and Medicare Supplement products.

This question tested candidates' knowledge of Medicare supplement pricing methods. Most candidates were able to describe most of these items in sufficient detail to earn credit. Some candidates failed to differentiate between community rating and modified community rating.

## Part b (1 point)

Compare and contrast plan design restrictions for:

(i) Affordable Care Act (ACA) individual major medical

(ii) Medicare Supplement

### Explanation

**Compare:**

- Laws and regulations require both products to become more standardized to make it easier for consumers to compare insurance plans and prices.
- Both are allowed to continue blocks of business that were in force prior to laws being passed, which have benefits that are not standardized today.

**Contrast:**

- ACA plans must include 10 essential health benefits. Each state has its own benchmark plan listing exact services that must be covered. ACA plans must meet certain average actuarial values.
- Medicare supplemental plans are entirely standardized across 10 plans at the federal level. Medicare pays as primary.

### Examiner Report

This question required candidates to synthesize commonalities and differences in regulations on plan design for ACA and Medicare supplement products. Most candidates were able to describe general similarities and differences between products, however these were frequently focused on differences in premium rating approaches, eligibility, rate review, or underwriting and not plan design restrictions.

## Part c (2 points)

You are an actuarial consultant assigned to develop manual rates for Goldfinger Medicare Supplement filings.

You are given Exhibits 1 - 3:

**Exhibit 1 – Goldfinger Medicare Supplement Experience: 1/1/Year 2 – 12/31/Year 4**

| Calendar Year | Earned Premium | Incurred Claims | Loss Ratio | Policy Count at EOY |
|---|---|---|---|---|
| Year 2 | \$998,416 | \$672,932 | 67.4% | 712 |
| Year 3 | \$1,084,103 | \$771,881 | 71.2% | 768 |
| Year 4 | \$1,140,035 | \$849,326 | 74.5% | 800 |

**Exhibit 2 – Area Factors**

| Area | Factor | Year 2 Members | Year 3 Members | Year 4 Members |
|---|---|---|---|---|
| Area 1 | 1.00 | 465 | 501 | 517 |
| Area 2 | 0.97 | 67 | 72 | 67 |
| Area 3 | 1.02 | 114 | 122 | 130 |
| Area 4 | 1.04 | 66 | 73 | 86 |

**Exhibit 3 – Gender Factors**

| Gender | Factor | Year 2 Members | Year 3 Members | Year 4 Members |
|---|---|---|---|---|
| Male | 1.045 | 332 | 347 | 361 |
| Female | 0.970 | 380 | 421 | 439 |

Calculate the annualized claims trend for the Medicare Supplement experience from Year 2 to Year 4. Show your work.

### Explanation

| Year | Claims per policy | Area Factor | Gender Factor | Claims per policy adjusted for area / gender | Annual Trend | Two Year trend |
|---|---|---|---|---|---|---|
| Year 2 | 945 | 1.0041 | 1.0050 | 936.63 | |  |
| Year 3 | 1,005 | 1.0042 | 1.0039 | 997.01 | 6.4% |  |
| Year 4 | 1,062 | 1.0050 | 1.0038 | 1,052.29 | 5.5% | 5.995% |

Formulas to use:

- Claims per policy = Incurred Claims / Policy Count
- Area Factor = SumProduct(Area Factor x Members) / Sum(Members), calculated for each year
- Gender Factor = SumProduct(Gender Factor x Members) / Sum(Members), calculated for each year
- Adjusted Claims per policy = Claims per policy / [Area Factor \* Gender Factor]
- Annual Trend = (Year 3 Adjusted Claims / Year 2 Adjusted Claims) – 1
- Annualized Trend from Year 2 to Year 4 = Sqrt (Year 4 Adjusted Claims / Year 2 Adjusted Claims) – 1

### Examiner Report

Candidates generally did well with the core trend calculation methodology. Candidates struggled most with adjustments to normalize for changes in gender and area mix, either neglecting to apply an adjustment or applying the adjustment incorrectly. Some candidates failed to normalize for changes in membership, but otherwise calculated trends appropriately. Partial credit was given in either case.

## Part e (2 points)

You are given:

- Goldfinger targets expenses and profit to be 25% of gross premiums
- Premiums did not change from Year 4 to Year 5

Calculate the Year 6 rate increase. State your assumptions. Show your work.

### Explanation

Trend is assumed to be 6% per year based on the result from part c.

| Item | Value | Working |
|---|---|---|
| Year 4 Premium Per Policy | \$1,425 | = Year 4 premium / Policy count |
| Year 4 Claims Per Policy | \$1,062 | = Year 4 claims / Policy count |
| Trend - 6% for 2 years | 1.12349 | = (1.06)^2 |
| Year 6 Projected Claims | \$1,193 | = 1062 x 1.12349 |
| Target LR (1 - expense and profit) | 75% |  |
| Required Premium | \$1,590 | = 1193/0.75 |
| Required Rate Increase | **11.6%** | = 1590 / 1425 – 1 |

### Examiner Report

Most candidates did well on this section and demonstrated an understanding of how to calculate the rate increase. Full credit was given when assumptions were stated if the assumptions were reasonable. Several candidates calculated rate increases as if year 5 premiums were being calculated, while others used normalized claims instead of actual claims without a justification for the change from year 4 enrollment. Some candidates applied the target expense ratio incorrectly. Partial credit was given in these cases.
