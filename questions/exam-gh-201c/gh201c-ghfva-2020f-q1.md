---
id: "gh201c-ghfva-2020f-q1"
exam: "Exam GH-201C"
originally_exam: "Exam GHFVA"
topic: "Claim Reserve"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Claim+Reserve
  - Concepts/Seasonality
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ccbfc767d998f3526b607d161c7a5c5e578b293713e83a8fefe9e956a1334c52
  sources:
    - "SOA Exam GH 201-C curated past questions, GH FVA, Fall 2020, Q1, p. 7, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH FVA, Fall 2020, Q1, pp. 5-7, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghfva-2020f-q1.md
---

You are a consulting actuary specializing in calculating claim reserves for comprehensive medical benefit plans.

## Part a (2 points)

Describe considerations for establishing claim reserves for short-term benefits.

### Explanation

- Company's internal practices, which may cause lags to be faster or slower than normal which can be significant.
- Consider External environmental influences, such as epidemics, governmental mandates or new laws
- The types of benefits, utilization incentives or disincentives, claim sizes in general, and other policy provisions
- Insurance characteristics such as new insured difference in utilization or a complicated new benefit.
- Consider each homogenous category of business. The drawback of increasing the number or reserve cells is that the estimation error may be increased for cells that are too small (credibility of data for each cell)
- Managed care initiatives or discounts including changes in utilization levels and impacts on larger sized claims.
- Claims may increase or decrease significantly at various times of the year (seasonality).
- Recessions (economic conditions) will affect claims for elective treatments, but cause an increase in incidences and durations of claim where people fear the loss of coverage
- Reserve bases, reconciliation, trends and claims administrative expense factors are also important

### Examiner Report

The Question was testing the basis for short-term benefit reserves. The key to the question was identifying the information from the syllabus and applying the knowledge to parts (b) and (c).

## Part b (1 point)

Describe ways you can check the reasonability of your claim reserve calculation.

### Explanation

- Reserve comply with ASOPs?
- Does the final amount make sense?
- How does it compare with the prior year?
- How does it compare to the industry?

## Part c (1 point)

A client expressed interest in increasing its medical plan's deductible from \$100 to \$2,000.

Explain the effects this change could have on your client's year-end claim reserves.

### Explanation

- Higher deductible plans have greater seasonality differences causing later quarter claim liabilities to be higher than earlier quarters. This could make their year-end liability greater despite the reduction in benefit.
- A new plan will likely impact utilization in the first year as employees get used to the new plan design.
- An announcement of a plan reduction could lead to increased utilization in the prior year in the form of a benefit rush.
- Changes in service mix (inpatient, outpatient, professional, drug)

## Part d (2 points)

Another client inquired about the use of stochastic reserve methods.

(i) List and describe four stochastic modeling techniques.

(ii) List considerations for applying stochastic modeling to estimating reserves.

### Explanation

(i) Monte Carlo Sampling and Simulation: Significant practical value when trying to combine results from any of the other stochastic models

Parametric Distribution –Works best when the process being modeled is stationary over time

Ordinary Least Squares Regression: Used when we want to investigate the effects of specific explanatory variables, such as time or seasonality.

Generalized Linear Models: Best to use when a dependent variable is either bounded or not normally distributed

Stochastic Time Series: Useful for handling situation where values are correlated across time

(ii)

- Availability of data
- Appropriateness of data
- Access to statistical software
- Validation of results
- Covariance between model inputs
- Advantages vs. disadvantages
