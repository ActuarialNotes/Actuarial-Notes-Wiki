---
id: "ila101-ilalpm-2020f-q4"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Actuarial Assumptions"
learning_objective: "Assumption Development and Experience Studies"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Actuarial+Assumptions
  - Concepts/Annuity+Contract
  - Concepts/Utilization
  - Concepts/Guaranteed+Minimum+Withdrawal+Benefit
  - Concepts/Embedded+Option
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2150b13c61d7f430e8b76e04290f664c5c6b201815281d0bbfc9c3d8d34c18aa
  sources:
    - "ILA101 Questions, Fall 2020 LPM Question 4, p.8-12, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2020 LPM Question 4, p.15-20, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2020f-q4.md
---

*Parts (a), (b) are no longer on this exam and left out.*

## Part c (3 points)

XYZ has completed product development for a new Indexed Annuity product and has experience with a Variable Annuity with a Guaranteed Minimum Withdrawal Benefit (GMWB) product.

Critique the following statements:

A. The cost of adding a GMWB rider is typically higher on an Indexed Annuity than a Variable Annuity.

B. XYZ must hedge a GMWB on an Indexed Annuity using the same approach currently used on the Variable Annuity GMWB.

C. XYZ can follow basic CARVM reserving, as covered in Actuarial Guideline 33, for the Indexed Annuity.

D. Because XYZ does not have a clearly defined hedging strategy, it must use the book value of relevant hedging instruments as the basis for its reserving.

### Explanation

(A) False. Cost is usually higher on a Variable Annuity since Indexed Annuity usually has a floor of zero

(B) Not necessarily true as some companies do not hedge the GMWB on a Fixed Indexed Annuity

(C) True. XYZ does need to follow AG 33, but AG 35 also applies since the method of crediting interest to the annuity is nontraditional

(D) False. With no clearly defined hedging strategy, XYZ must use fair market value of hedging instruments.

### Examiner Report

Commentary listed underneath question component.

To receive maximum points, candidates must provide analysis of each statement beyond simply answering true/false. Most candidates received partial credit for providing supporting detail for some statements but often were not able to articulate the relevant differences between variable and indexed annuities.

## Part d (3 points)

You are asked to perform a projection of liabilities for XYZ's new Indexed Annuity product and are given:

| Indexed Annuity Assumption | Current Data Source | Current Structure (Static or Dynamic) |
|---|---|---|
| Surrenders | Company data | Dynamic |
| Withdrawals | Company data | Static |
| GLB Utilization | Company data | Static |
| Annuitizations | Company data | Dynamic |

Evaluate the appropriateness of the data source and structure for each of the above assumptions.

### Explanation

- Surrenders
  - Company data is appropriate, but credibility should be reviewed since there will be differences between the variable and indexed annuity product features
  - Dynamic structure appropriate since surrenders will be sensitive to changes in market conditions
- Withdrawals
  - Company data is appropriate, but credibility should be reviewed since there will be differences between the variable and indexed annuity product features
  - Static structure is appropriate (withdrawals won't vary much)
- GLB Utilization
  - Company data is appropriate but should consider supplementing with industry data
  - Should use dynamic structure
- Annuitizations
  - Company data is appropriate but should review due to differences between the variable and indexed annuity product features
  - Dynamic is inappropriate – should use static structure since it won't vary much.

### Examiner Report

Partial credit was given if the candidate only indicated if the source or structure were appropriate with no additional detail. For maximum points, candidates must provide an evaluation. Most candidates failed to provide additional commentary for data sources, such as credibility concerns or the use of external data. Regarding structure, many candidates struggled to indicate the correct approach, particularly for annuitizations.
