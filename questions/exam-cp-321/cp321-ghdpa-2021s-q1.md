---
id: "cp321-ghdpa-2021s-q1"
exam: "Exam CP-321"
originally_exam: "Exam GHDPA"
topic: "Credibility"
learning_objective: "Manual Rates"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Credibility
  - Concepts/Claim+Reserve
  - Concepts/Disability+Income+Insurance
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e35e92e8442f3779193b468aa6f49fc091d82b61046f6c610b34a43c8d331680
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 21-22, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 31-33, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO2 Q8 and LO2 A8, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghdpa-2021s-q1.md
---

## Part a (3 points)

Explain how each of the following complicate the application of traditional credibility models to Long Term Disability (LTD) Coverage:

(i) Non-independence of claims

(ii) Heterogeneous risk classes

(iii) Claim duration

### Explanation

Non-Independence of Claims - LTD exposures, which are often measured in terms of claims, are not believed to be completely independent despite this assumption in most credibility models. For instance, external factors such as work conditions or the state of the economy can affect many if not all of the members of a group, and these factors are correlated with disability incidence.

Heterogeneous Risk Classes - The underlying assumption is that claims experience will emerge similarly as it had in the past. There are a number of reasons why this assumption may not be true: Changes in the demo mix of employees, external factors like economic recessions, changes in underwriting or claim management practices, changes in plan design.

Claim Duration - LTD claim durations can range from one year to several decades long, depending on diagnosis, definition of disability, limitations and many other factors. This in and of itself creates challenges with applying credibility in LTD. On top of this, LTD claim experience tends to be more volatile in the early durations of claims due to reasons of changing definitions from own occupation to any occupation, other revenue sources, limits on mental health diagnoses, and early durations being dominated by recoveries versus death.

### Examiner Report

This question evaluated candidates' understanding of the unique issues associated with credibility and the application of the 2012 GLTD valuation standard to address volatility within Group Long-Term Disability Insurance. Candidates generally did well on this question.

For part A, candidates needed to explain how each item complicated credibility, and what specific characteristics of LTD coverage created the complexity to earn full credit.

## Part b (2 points)

You a reserving actuary for Insurer ABC. You are given:

| LTD Claim Duration | Selected Variance Factor |
|---|---|
| 4-24 Months | 4.0 |
| 25-60 Months | 3.0 |
| 61-120 Months | 2.5 |
| Greater Than 120 Months | 2.0 |

| Duration Year | Expected Claim Terminations | Policy A Experience Rate | Manual Rate |
|---|---|---|---|
| 1 | 3,450 | \$50,000 | \$45,000 |
| 2 | 3,500 | \$52,500 | \$45,200 |
| 3 | 2,750 | \$52,500 | \$49,900 |
| 4 | 2,250 | \$55,000 | \$42,900 |
| 5 | 1,750 | \$35,000 | \$34,000 |
| 6 | 1,500 | \$35,000 | \$33,300 |
| 7 | 1,250 | \$35,000 | \$32,600 |
| 8 | 1,000 | \$35,000 | \$31,500 |
| 9 | 850 | \$30,000 | \$30,100 |
| 10 | 800 | \$27,500 | \$25,200 |
| 11 | 750 | \$22,500 | \$24,300 |
| 12 | 650 | \$20,000 | \$23,400 |
| 13 | 600 | \$17,500 | \$23,100 |
| 14 | 550 | \$15,000 | \$20,600 |
| 15 | 500 | \$12,500 | \$19,800 |

Calculate the Credibility Adjusted Reserve for Policy A. Show your work.

### Explanation

1. Assign given variance factors to each durational year

2. Calculate the expected number of terms needed for full credibility for each year: =Variance Factor\*(1.44/0.05)^2

3. Calculate the Credibility Factor for each year: = min(100%, (Expected number of Claim Terms/Needed Number of Claim Terms)^0.5)

4. Calculate the needed reserve for each year: = Cred Factor\*Comp Experience + (1-Cred Factor)\*Manual Rate

5. Sum for a total reserve: \$501,310

| Duration Year | Expected Claim Terminations | Policy A Experience Rate | Manual Rate |
|---|---|---|---|
| 1 | 3,450 | \$50,000 | \$45,000 |
| 2 | 3,500 | \$52,500 | \$45,200 |
| 3 | 2,750 | \$52,500 | \$49,900 |
| 4 | 2,250 | \$55,000 | \$42,900 |
| 5 | 1,750 | \$35,000 | \$34,000 |
| 6 | 1,500 | \$35,000 | \$33,300 |
| 7 | 1,250 | \$35,000 | \$32,600 |
| 8 | 1,000 | \$35,000 | \$31,500 |
| 9 | 850 | \$30,000 | \$30,100 |
| 10 | 800 | \$27,500 | \$25,200 |
| 11 | 750 | \$22,500 | \$24,300 |
| 12 | 650 | \$20,000 | \$23,400 |
| 13 | 600 | \$17,500 | \$23,100 |
| 14 | 550 | \$15,000 | \$20,600 |
| 15 | 500 | \$12,500 | \$19,800 |

| Variance Factor (1) | Expected Claim Terminations for Full Credibility (2) | Credibility (3) | Reserve (4) |
|---|---|---|---|
| 4.0 | 3,318 | 100% | \$50,000 |
| 4.0 | 3,318 | 100% | \$52,500 |
| 3.0 | 2,488 | 100% | \$52,500 |
| 3.0 | 2,488 | 95% | \$54,406 |
| 3.0 | 2,488 | 84% | \$34,839 |
| 2.5 | 2,074 | 85% | \$34,746 |
| 2.5 | 2,074 | 78% | \$34,463 |
| 2.5 | 2,074 | 69% | \$33,931 |
| 2.5 | 2,074 | 64% | \$30,036 |
| 2.5 | 2,074 | 62% | \$26,629 |
| 2.0 | 1,659 | 67% | \$23,090 |
| 2.0 | 1,659 | 63% | \$21,272 |
| 2.0 | 1,659 | 60% | \$19,732 |
| 2.0 | 1,659 | 58% | \$17,376 |
| 2.0 | 1,659 | 55% | \$15,792 |

(5) Total Reserve \$501,310

### Examiner Report

For part B, while partial credit was given for correct steps and knowledge of formulas/process, many candidates calculated the correct reserve and earned full credit.

## Part c (1 point)

Explain the risks associated with reserve setting if credibility is not properly considered.

### Explanation

An incorrect application of credibility creates a risk that the reserve is over/under funded, both of which will have consequences for rate setting. An under application of credibility on experience will result in too high of premiums for a favorable group which in turn may choose to seek coverage elsewhere, and too low of premiums for unfavorable groups which will stay leading to insufficient reserves and a potential death spiral.

### Examiner Report

For part C, candidates who earned full credit demonstrated an understanding of the downstream risks of applying too much/too little credibility to experience and commented on the impacts of both over and underfunding a reserve. Credit was also given for other valid explanations of risks/impacts.
