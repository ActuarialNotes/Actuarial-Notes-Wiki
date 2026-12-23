---
id: "ila201u-ilalfmu-2021s-q5"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Commissioners Reserve Valuation Method"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Commissioners+Reserve+Valuation+Method
points: 13
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f94b002ce6540ce3f1f23fee1bd88c026dc8653c14f036915ff8f24b28fcc321
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 151-153, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 228-232, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2021s-q5.md
---

You are given the following for a single premium fixed deferred annuity that has a guaranteed living withdrawal benefit (GLWB) rider:

- The death benefit is the current account value.
- No partial withdrawals are allowed outside of GLWB election.
- The GLWB amount is equal to the GLWB % times the account value at the beginning of the year of election.
- All GLWB payments are made at the end of the policy year.
- There are no policy fees for the rider.

You are also given:

| Premium | 100,000 |
|---|---|
| Interest Guarantee Period | 5 years |
| Initial Interest Rate | 2.00% |
| GLWB % | 4% |
| Annual contract charge | 50 |
| Valuation Rate – Elective Benefits | 3.00% |
| Valuation Rate – Non-Elective Benefits | 3.50% |
| Surrender Charges (as a percent of account value) | First year: 6%; Second year: 4%; Third year: 3%; Fourth year: 2%; Fifth year: 1% |

## Part a (3 points)

You are given:

- 5-year CMT rate is 2.00%
- No premium taxes
- The GLWB is elected in the first policy year

Calculate the NAIC nonforfeiture value for the first 5 years. Show all work.

### Explanation

Standard Non Forfeiture Law (SNFL) i = MIN(3%, MAX(1%, 5yr CMT - 1.25%)), rounded to the nearest 1/20th of 1%

$\mathrm{SNFL}_{t}$ = ($\mathrm{SNFL}_{t-1}$ + 87.5% considerations – contract charge - premium tax) \* (1+i) - policy loans and withdraws

SNFL i = MIN(3%, MAX(1%, 2% - 1.25%)) = 1.00%

GLWB payment = $\mathrm{AV}_{0}$\*GLWB % = 100,000\*4% = 4,000

| Year | Premium | Annual Contract Charge | GLWB Payment | SNFL |
|---|---|---|---|---|
| 1 | 100,000 | 50 | 4,000 | 84,324.50 |
| 2 | | 50 | 4,000 | 81,117.25 |
| 3 | | 50 | 4,000 | 77,877.92 |
| 4 | | 50 | 4,000 | 74,606.20 |
| 5 | | 50 | 4,000 | 71,301.76 |

### Examiner Report

This question tested the candidates' knowledge of U.S. Statutory valuation principles and methods. The question was generally well done. Many candidates received at least partial credit for each part of the question and demonstrated a general knowledge of the concepts being tested. Common errors were not providing justification for a response and miscalculations.

Candidates generally did well on this part of the question. Candidates were generally able to correctly identify and apply the formulas. The GLWB amount was often miscalculated and, in many cases, omitted altogether.

## Part b (2 points)

You have been asked to consider the implications of the Standard Nonforfeiture Law interest rate floor changing to 0.15%.

(i) Justify why this could be an appropriate measure for insurers.

(ii) Evaluate the change in the interest rate floor from the policyholder perspective.

### Explanation

(i) A lower floor is appropriate for insurers as they may not be able to invest appropriately to back a 1% interest rate guarantee. Insurers may face solvency issues if they cannot afford a 1% guarantee.

(ii) The decrease in interest rate floor will negatively affect the policyholder by decreasing the guaranteed minimum nonforfeiture value. The SNFL is in place to protect policyholders who surrender their policies and maintain equity between those who surrender and those who remain. Lowering the interest rate floor could create an inequality between these groups.

### Examiner Report

Generally, candidates could identify one reason/consequence for each of part (i) and part (ii) but very few candidates provided justification.

## Part c (2 points)

Describe how the Commissioners Annuity Reserve Valuation Method (CARVM) would be performed on this type of GLWB policy.

### Explanation

Step 1: Project the fund value on a guaranteed basis and determine all future guaranteed benefits. Guaranteed benefits in this case include death benefits, annuitization benefits, GLWB payments and surrender benefits.

Step 2: Calculate the present value for each future guaranteed benefit stream using the prescribed valuation rates. Rates can vary by elective and non-elective benefits. Non-elective benefits for this policy are death benefits. Elective benefits include annuitization, GLWB payments and surrender benefits. The projected payment streams for each benefit will be integrated together. For elective benefits all possible incidence rates between 0%-100% must be considered. All future election points for annuitization must be tested to determine the greatest present value.

Step 3: The greatest present value of all integrated benefit streams will be used for the CARVM reserve.

### Examiner Report

Generally, candidates defined CARVM as a worst-case scenario and received partial credit, although few candidates provided detail on how to perform the full process.

## Part d (4 points)

Calculate the maximum present value of each of the following 4 CARVM benefit streams individually over the first 5 years of the policy assuming no mortality:

(i) Surrender benefits assuming GLWB election in the first policy year

(ii) Surrender benefits assuming GLWB election in the fifth policy year

(iii) GLWB payment stream assuming election in the first policy year

(iv) GLWB payment stream assuming election in the fifth policy year

### Explanation

i = 2.00%

AV End of Year (EOY) = (AV Beginning of Year + Premium) \* (1+ i) – Annual Contract Charge – GLWB payment

CSV = AV EOY \* (1 – Surrender Charge)

CARVM Discount rate = 3.00%, surrender and GLWB are elective

(i) GLWB payment = $\mathrm{AV}_{0}$\*GLWB % = 100,000\*4% = 4,000

| Year | Premium | Annual Contract Charge | GLWB Withdrawal | Guaranteed AV EOY | Surr Chg | CSV | Disc CSV |
|---|---|---|---|---|---|---|---|
| 1 | 100,000 | 50 | 4,000 | 97,950.00 | 6% | 92,073.00 | 89,391.26 |
| 2 | | 50 | 4,000 | 95,859.00 | 4% | 92,024.64 | 86,742.05 |
| 3 | | 50 | 4,000 | 93,726.18 | 3% | 90,914.39 | 83,199.55 |
| 4 | | 50 | 4,000 | 91,550.70 | 2% | 89,719.69 | 79,714.78 |
| 5 | | 50 | 4,000 | 89,331.72 | 1% | 88,438.40 | 76,287.74 |

Max(Disc CSV) = 89,391.26

(ii) GLWB payment = $\mathrm{AV}_{4}$\*GLWB % = 108,037.14\*4% = 4,321.49

| Year | Premium | Annual Contract Charge | GLWB Withdrawal | Guaranteed AV EOY | Surr Chg | CSV | Disc CSV |
|---|---|---|---|---|---|---|---|
| 1 | 100,000 | 50 | | 101,950.00 | 6% | 95,833.00 | 93,041.75 |
| 2 | | 50 | | 103,939.00 | 4% | 99,781.44 | 94,053.58 |
| 3 | | 50 | | 105,967.78 | 3% | 102,788.75 | 94,066.26 |
| 4 | | 50 | | 108,037.14 | 2% | 105,876.39 | 94,069.80 |
| 5 | | 50 | 4,321.49 | 105,826.39 | 1% | 104,768.13 | 90,373.91 |

Max(Disc CSV) = 94,069.80

(iii) GLWB payment = $\mathrm{AV}_{0}$\*GLWB % = 100,000\*4% = 4,000

| Year | Premium | Annual Contract Charge | GLWB Withdrawal | Disc GLWB | Sum Disc GLWB |
|---|---|---|---|---|---|
| 1 | 100,000 | 50 | 4,000 | 3,883.50 | 3,883.50 |
| 2 | | 50 | 4,000 | 3,770.38 | 7,653.88 |
| 3 | | 50 | 4,000 | 3,660.57 | 11,314.45 |
| 4 | | 50 | 4,000 | 3,553.95 | 14,868.39 |
| 5 | | 50 | 4,000 | 3,450.44 | 18,318.83 |

Max(Sum Disc GLWB) = 18,318.83

(iii) GLWB payment = $\mathrm{AV}_{4}$\*GLWB % = 108,037.14\*4% = 4,321.49

| Year | Premium | Annual Contract Charge | GLWB Withdrawal | Disc GLWB | Sum Disc GLWB |
|---|---|---|---|---|---|
| 1 | 100,000 | 50 | | | |
| 2 | | 50 | | | |
| 3 | | 50 | | | |
| 4 | | 50 | | | |
| 5 | | 50 | 4,321.49 | 3,727.75 | 3,727.75 |

Max(Sum Disc GLWB) = 3,727.75

### Examiner Report

This part of the question was generally done well. Common errors include miscalculating or forgetting the GLWB payment and missing the annual contract charge.

## Part e (2 points)

Combine the 4 individual benefit streams in part (d) into 2 appropriately integrated benefit streams.

Identify the election timing option which should be used to set the CARVM reserve. Justify your answer.

### Explanation

Integrating (i) and (iii), election in year 1:

| Disc CSV | Sum Disc GLWB | Integrated Stream |
|---|---|---|
| 89,391.26 | 3,883.50 | 93,274.76 |
| 86,742.05 | 7,653.88 | 94,395.93 |
| 83,199.55 | 11,314.45 | 94,514.00 |
| 79,714.78 | 14,868.39 | 94,583.18 |
| 76,287.74 | 18,318.83 | 94,606.57 |

Max (Integrated Stream) = 94,606.57

Integrating (ii) and (iv), election in year 5:

| Disc CSV | Sum Disc GLWB | Integrated Stream |
|---|---|---|
| 93,041.75 | | 93,041.75 |
| 94,053.58 | | 94,053.58 |
| 94,066.26 | | 94,066.26 |
| 94,069.80 | | 94,069.80 |
| 90,373.91 | 3,727.75 | 94,101.66 |

Max (Integrated Stream) = 94,101.66

The CARVM reserve for this policy should be based on election in year 1 as this creates the greatest present value of the integrated benefit stream.

### Examiner Report

Few candidates recognized they were to fully integrate the benefit streams. Many candidates had an improper summation of CARVM results from part (d) which received partial credit. Credit was not lost for an error carried over from part (d).
