---
id: "gh301-ghspc-2022f-q5"
exam: "Exam GH-301"
originally_exam: "Exam GHSPC"
topic: "Health Risk Adjustment"
learning_objective: "Healthcare Risk Adjustment"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Health+Risk+Adjustment
  - Concepts/Medicare
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:99096b485648208247d0671b6eb450de675bb2752a15ce858f9912a6d883147a
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 91-93, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 145-147, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 curated questions workbook, tabs LO3 Q9 and A9, sha256:55c73e42b342bbceb1f124e2d76bf657dd4a7129d30f169f037e0ee8b1cbcf3f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghspc-2022f-q5.md
---

As documented in the article Changing with the Times: The past and future of ACA Risk Adjustment, to understand the broad impacts of the HHS-HCC model changes, risk scores were tracked over time by holding everything constant for a fixed sample population except for the HHS-HCC model changes each year from 2015 to 2020.

## Part a (4 points)

(i) Describe the prominent patterns in risk score changes that were observed and the significance of each pattern to issuers.

(ii) Describe the potential areas of improvement to the HHS-HCC risk adjustment model.

### Explanation

(i)

- The "condition" component (i.e., HCC plus RxC) is an increasing proportion of the total.
  - This makes risk scores more responsive to documented conditions
  - Issuers have been able to increasingly influence their own risk transfers by focusing on 1) medical coding accuracy, 2) member pharmaceutical adherence and 3) EDGE submission practices.
  - It also implies conditions have become a larger predictor of claim costs and, therefore, will be the largest differentiator of risk scores among issuers.
- Composite risk scores have shrunk over time.
  - This suggests that the morbidity of the calibration population is moving closer to the average overall morbidity of ACA markets.
  - This shift affects each issuer to varying degrees, which can present challenges predicting average market-wide risk scores and transfers.

(ii)

- Changing HCC/RxC values and categorizations to leverage the precision of ICD-10 codes
- Refreshing the CSR-induced utilization factors
- Introducing a nonlinear model to the calibration process
- Reflecting additional factors in the transfer calculation, including issuer network characteristics or issuer premium levels, among others
- Incorporating other factors with predictive power, such as social determinants of health and other socioeconomic data (such as credit scores)
- Updating governance procedures to allow either the incorporation of more up-to-date information or more time for issuers to understand a model change
- Enhancing risk adjustment data validation to better align ultimate risk transfers with program goals and/or to minimize disruptive effects
- Incorporating network differences
- Incorporating nonlinearities in model plan liabilities
- Updating risk adjustment factors to include CSR-induced utilization
- China has explored use of a "social credit score," used to track individuals' trustworthiness, though privacy concerns in the United States could present roadblocks to adoption of any similar measure.

### Examiner Report

Most candidates struggled with part (i) and oftentimes did not provide a description. Full credit was given if changes were provided along with a complete description and significance of each change. Candidates generally performed well on part (ii).

## Part b (3 points)

You are given the following:

| Member | Age and Gender | Status | Months in Base Period | Diagnoses |
|---|---|---|---|---|
| A | 71 Male | Community, non-dual, aged | 12 | Diabetes without complications and multiple sclerosis |
| B | 73 Male | Community, non-dual, aged | 12 | Two diabetes diagnoses (without complications and neuropathy) and multiple sclerosis |
| C | 65 Female | Non-Medicaid, not originally disabled | 6 | None |

Age/Gender Risk Factors

| Gender | Age Group | New to Medicare | Community Members |
|---|---|---|---|
| Male | 65 – 69 | 0.6 | 0.4 |
| Male | 70 – 74 | 0.7 | 0.5 |
| Female | 65 – 69 | 0.7 | 0.6 |
| Female | 70 – 74 | 0.8 | 0.7 |

Disease-Related Risk Factors

| Disease | HCC Factors |
|---|---|
| Diabetes without complications | 0.1 |
| Diabetes with acute complications | 0.4 |
| Multiple sclerosis | 0.7 |

- Annual risk score trend is 1.1%
- Annual population change factor is 0.5%
- Adjustment for the CMS Fee for Service Normalization factor is 1/1.03
- CMS Coding Adjustment from base year to bid year is 0.98

An analyst has calculated an average plan risk score of 1.1 for the base period. The analyst has also calculated the Part C contract year risk score as shown below for the Medicare Advantage bid.

Part C contract year risk score = 1.0634 = 1.1 \* 1.011 \* 1.005 \* 1/1.03 \* 0.98

Critique the analyst's calculations. Show your work. Justify your response.

### Explanation

Member A Risk Score: 0.5 age/gender + 0.1 diabetes without complications + 0.7 multiple sclerosis = 1.3

Member B Risk Score: 0.5 Age/gender + 0.0 Diabetes without complications + 0.4 Diabetes with complications + 0.7 Multiple sclerosis = 1.6

Justification: This calculation should use diabetes with complications and should not use diabetes without complications. Weights for condition categories are calculated hierarchically—this means that if a member has a diagnosis of uncomplicated diabetes as well as a diagnosis of diabetes with complications only the weight of the more severe HCC enters the calculation, and the weight of the less-severe HCC is superseded.

Member C Risk Score: 0.7 age/gender = 0.7

Sum the risk scores weighted by months in base year: 1.3\*(12/12)+1.6\*(12/12)+0.7\*(6/12) = 1.3+1.7+0.3 = 3.25

The average risk score is the sum of the risk scores weighted by months in the base year divided by member months in the base period: 3.25/(12/12 + 12/12 + 6/12) = 3.25/2.5 = 1.3

Part C Contract year risk score:

1.30 \* 1.011^2 \* 1.005^2 \* 1/1.03 \* .98 = 1.2769

Annual trend/population change should be squared because there are two years between the base and projection, and it is an annual trend.

> [!note] Editor's note
> The sum should read $1.3 + 1.6 + 0.35 = 3.25$. The total is right.

### Examiner Report

Candidates performed well on this part of the question. The most common mistake was not trending for two years.
