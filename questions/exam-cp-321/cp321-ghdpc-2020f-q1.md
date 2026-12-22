---
id: "cp321-ghdpc-2020f-q1"
exam: "Exam CP-321"
originally_exam: "Exam GHDPC"
topic: "Manual Rate"
learning_objective: "Manual Rates"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Manual+Rate
  - Concepts/Medicare+Supplement+Insurance
  - Concepts/Loss+Ratio
points: 8
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f920850d6eab0ade5a8f5a47a1318093470ed4b817f72fb8c8906b4f87e017c9
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghdpc-2020f-q1.md
---

## Part a (2 points)

List and describe factors that impact Medicare Supplement pricing.

### Explanation

1. Morbidity - Industry studies can be a good source for developing expected claims.

2. Mortality - Not a significant assumption, included with persistency as a single decrement.

3. Persistency (lapsation) - Should be based on the company's experience for similar products.

4. Investment Earnings - Can be credited to the claim reserve

5. Selection Factors/ Underwriting - can be used to modify the claim costs for the first one to three years.

6. Age/Sex Distribution - It is preferable to use the company's own experience if available

7. Smoker/Non-smoker consideration - An adjustment to the claim costs for the insured population that will be smokers. Smokers have higher claims than non-smokers.

8. Area Factors - Claim costs vary by geographic area, generally by 3-digit zip codes or by county.

9. Expenses & Taxes - Includes acquisition and maintenance expenses, and premium and income tax

### Examiner Report

Eight items with descriptions were required for full credit. Additional items beyond the list below were given credit if they related to Medicare Supplement products.

## Part b (1 point)

Describe the different loss ratio standards which must be met as part of a Medicare Supplement annual filing.

### Explanation

1. Lifetime Loss Ratio - The accumulated value of past plus present value of future claims, divided by the accumulated value of past plus present value of future premium, must meet or exceed the applicable loss ratio standard.

2. Future Loss Ratio - The present value of future claims, divided by the present value of future premium, must meet or exceed the applicable loss ratio standard.

3. The expected third year loss ratio must meet or exceed the applicable standard.

The applicable standard is either the company's original expected loss ratio, or the statutory minimum, whichever is greater.

### Examiner Report

No credit was given if the loss ratio standards were listed without a description. Full credit required the candidate to describe the loss ratios, and how each relates to the applicable loss ratio standard.

## Part c (1 point)

Explain how insurers are prevented from recouping past Medicare Supplement losses.

### Explanation

The loss ratio standards, specifically the future loss ratio, prevent a company that has had poor experience from recouping losses. Increasing premiums to offset poor prior experience will result in the future loss ratio being too low.

### Examiner Report

Candidates who did well explained the specific mechanism that prevented recouping of losses: the future loss ratio standard.

## Part d (4 points)

You are given the following rating assumptions for Medicare Supplement policies. All policies in this book of business were issued to 80-year-old male non-smokers.

| Policy Year | Attained Age | Lapse Rate | Mortality Rate | Survivors | Unadjusted Claim Cost per Life | Sex Adjustment Factor | Smoker/ Non-Smoker Adjustment Factor |
|---|---|---|---|---|---|---|---|
| 1 | 80 | 18% | 0.098 | 1,000 | \$1,600 | 0.077 | -0.03 |
| 2 | 81 | 15% | 0.107 | 740 | \$1,650 | 0.080 | -0.03 |
| 3 | 82 | 15% | 0.118 | 560 | \$1,690 | 0.082 | -0.03 |

- Discount rate: 5%
- Premiums are paid at the beginning of the policy year
- Claims are paid in the middle of the policy year
- Active life reserves and investment income are excluded from the calculation

Assess whether or not a \$2,400 annual premium satisfies the 65% loss ratio requirement for each of the loss ratio standards. Show your work.

### Explanation

Adjusted Incurred PV PV

years

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp321-ghdpc-2020f-q1-1.png)

Policy

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp321-ghdpc-2020f-q1-2.png)

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp321-ghdpc-2020f-q1-3.png)

- Adjusted Claim Cost = Unadjusted Claim Cost \* Sex Adj \* Smoker Adj
- Incurred Claims = Adjusted Claim Cost \* Survivors
- Premium Income = \$2,400 \* Survivors
- PV Future Premium = The present value, at time of issue, of all premium income, using a 5% discount factor.
- Example Policy Year 2 = \$1,691,429 = \$1,776,000 \* (1/1.05)^1
- PV Future Claims = The present value, at time of issue, of all premium income, using a 5% discount factor.
- Example Policy Year 2 = \$879,226 = \$993,285 \* (1/1.05)^1.5
- Loss Ratio #1 = Loss Ratio #2 (since these are rating assumptions, assume no actual/past

experience has been observed) = PV Future Claims / PV Future Premium = 69.7%)

Loss Ratio #3 = 73.9% (Incurred Claim Cost in Year 3 / Premium Income in Year 3, no PV)

- All loss ratios exceed 65% with a \$2,400 annual premium. This premium satisfies the 65% requirement.

### Examiner Report

Candidates generally did poorly on this part. Full credit required the candidates to show their work. Common issues with this exercise were a misapplication of the survivor counts, lapse or mortality rates; applying the smoker or sex factor to the premium; and a failure to weight policy years by survivors.
