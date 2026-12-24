---
id: "gh301-ghspc-2021s-q1"
exam: "Exam GH-301"
originally_exam: "Exam GHSPC"
topic: "Care Management Program"
learning_objective: "Disease Management"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Care+Management+Program
  - Concepts/Study+Design
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:05b910fd2c31e2a67d980ab0d534fa43072b1b4a70a0a4af21455ffa8dded457
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 57-59, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 88-91, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghspc-2021s-q1.md
---

You have been asked to describe key attributes in valuing care management vendors.

## Part a (2 points)

Describe how care management vendors can impact medical costs.

### Explanation

**Utilization management**

- The vendor manages a specific set of medical procedures, often delineated by listed procedure codes
- Management may impact utilization based on medical necessity, appropriateness of the procedure for a specific diagnosis, medically redundant combinations of procedures or other scenarios
- Changes in average utilization are measured in units per thousand members, but in the case of inpatient admissions, can also be measured in average length of stay; in the latter case, bundling claims, where a decrease in length of stay may not provide any dollars savings, should also be considered

**Site of care**

- A vendor may shift specified types of care to less expensive venues
- For example, if a certain procedure could be performed just as well at home or in the physician's office as in a hospital setting, management of that procedure could shift utilization from the most expensive place (the hospital) to one of the less expensive places

**Diagnosis or patient type**

- Some vendor arrangements identify and manage patients receiving a certain type of care as determined by diagnosis, such as end-stage renal disease, pain management, medical/behavioral health comorbidity and so on
- Savings are often measured based on all covered care provided to persons under management rather than for a limited set of specific procedures or diagnoses
- The goal of these services is often to reduce unnecessary inpatient admissions or emergency department visits

**Severity/downcoding**

- Some types of medical treatment are coded by severity levels, with higher payment made for greater severity
- A vendor might identify and verse inappropriate upcoding or "code creep," leading to a utilization shift from severe/expensive procedures to those that are less so

**Descriptions of the following from Duncan Chapter 3 - Care Management Programs and Interventions were also acceptable responses**

- pre-authorization
- concurrent review
- case management
- demand management
- disease management
- specialty case management
- population health management
- patient center medical home
- accountable care organizations (ACOs)
- non-traditional provider intervention and care settings
- gaps in care and quality improvement programs
- telehealth, telemedicine, and automated monitoring systems
- bundled payment initiatives

### Examiner Report

Most candidates realized that Valuation of Care Management Vendors, Health Watch, May 2020, was the source reading material for this question. Some candidates referenced Chapter 3, Care Management Programs and Interventions, Duncan in answering Part A.

Many candidates were able to list and describe the 6 methods in answering Part C.

## Part b (1 point)

Describe how to measure the effect of a medical savings initiative.

### Explanation

- Take one group of people affected by the initiative and another group of people not affected by the initiative
- Measure the difference in total claim expenditures
- All else being equal, the difference between the two groups is your savings
- Methods used often depend on what data are available
- Measure the difference in the effect being targeted, that is, reduced admissions and the savings is the number of admissions avoided

## Part c (4 points)

Describe the methods of various complexity to measure medical savings.

### Explanation

**Pre-/Post-analysis**

- A comparison of experience under the vendor arrangement (experience period) to a period of time before implementation (base period). In its most direct form, simple averages are calculated for each period, with an adjustment for trend between the periods.
- The primary shortcoming of this method of analysis is that adjustments for trend and other differences between the base period and the experience period introduce cumulative uncertainty over time, resulting in decreased confidence in measurements with each passing time period

**Participating/Nonparticipating analysis**

- Some initiatives do not affect all plausibly defined members. For example, some enrollment or opt-in process may be required, which not all members or groups will pursue. Other initiatives may be limited by region or some other category that does not affect members' risk or cost expectation
- In this case one can define the control and test populations according to who is and who is not affected by the initiative
- Again, in its most direct form, simple averages are used, and since both populations are measured in the same time period, trend is not an issue

**Regression/trend line analysis**

- A more complex form of pre-/post-analysis in which a control population can be used to generate a formula, as with a regression formula
- Projected values are then compared to actual values and the difference between the two represents the savings

**Matched cohort analysis**

- A more complex form of participating/nonparticipating analysis in which a number of variables that are expected to affect claims totals is generated and then used to match members of the test population to risk-equivalent members of the control population
- The difference in costs between each matched pair represents the savings

**Propensity score matching**

- A more advanced method of matching test and control members that estimates the predicted probability that each member receives a treatment based on observed characteristics
- Bias from confounding variables is reduced and dropped observations are minimized
- However, a large sample size is required, and the selection of variables can affect the outcome

**Coarsened exact matching**

- In this matching method, defining variables are coarsened into ranges or bins; this allows a greater degree of exact matches between test and control populations
- The selection of variables is once again critical to the outcome of the exercise
