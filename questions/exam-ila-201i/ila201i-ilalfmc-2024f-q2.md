---
id: "ila201i-ilalfmc-2024f-q2"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "Mortality Risk"
learning_objective: "International Financial Reporting Requirements"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Mortality+Risk
  - Concepts/Life+Insurance
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:50ca43c390cda6a23a3c17aacc490905e40958fb7f460c1d0a1acdce8d7cd0b2
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 132–133, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 235–240, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2024f-q2.md
---

*Part (a) is no longer on this exam and left out.*

## Part b (6 points)

DEF Life sells two 10-year renewable term products:

- Basic Term:
  - Maximum face amount of 500,000
  - Guaranteed issue
  - Renewal premium = 800% of the initial premium
  - Grace period of 30 days
- Premium Term
  - Maximum face amount of 2,000,000
  - Full underwriting
  - Renewal premium = 300% of the initial premium
  - Grace period of 100 days

Critique the following statements regarding selective lapsation and mortality deterioration for these products:

A. Selective lapses occur only at renewal and are highly skewed towards the end of policy year 10 and beginning of policy year 11.

B. Policies with larger premium increases at renewal will have higher lapse rates. It is appropriate to assume that lapse rates increase linearly with the size of the premium increases.

C. Mortality, mortality deterioration, and lapse assumptions should be set together for the entire term portfolio to increase credibility. Differences in product features are not expected to have a material impact on lapse rates or mortality.

D. Deaths during the grace period can be ignored when calculating mortality deterioration.

E. The underlying base mortality table used to calculate mortality deterioration should be based on experience data from the term products.

F. The shape of the underlying base mortality table does not affect how quickly the excess mortality wears off.

### Explanation

Statement A

- The first part of the sentence is incorrect: selective lapses may occur at time other than renewal.
- The second part of the sentence is true: lapses for renewable Term are highly skewed around the premium jump.

Statement B

- While lapse rates do increase with the premium jump, it is not appropriate to assume that they increase linearly.
- Lapse rates increase very quickly at the lowest premium jumps, begin to level off as jumps begin to increase, and then level off at the highest premium jump levels.

Statement C

- It is not appropriate to set the same assumptions for the entire term portfolio.
- Both lapse and mortality (including mortality deterioration) assumptions should reflect the product differences.
- Provide at least one example of how assumptions could differ between the products:
  - Mortality rates increase significantly as the premium jump ratio increases.
  - Level period mortality will vary between the two products due to only one being underwritten.
  - Difference in lapsation due to differences in face amounts, which will also impact mortality and mortality deterioration.

Statement D

- It is not true that deaths during the grace period are insignificant unless lapse rates are small.
- If lapse rates are low, modelling deaths during the grace period is insignificant. This is not the case when excess lapses are very high.
- The mortality add-on for the grace period can be added to the persister cohort mortality.
- All mortality deterioration methods assume no grace period.

Statement E

- Incorrect
- All methods of calculating mortality deterioration are based on underlying base mortality tables that do not contain experience from products exhibiting high lapses (and associated mortality) resulting from an increase in premiums.
- It would not be appropriate to construct the underlying base mortality table from Term data.

Statement F

- Incorrect
- A consequence of all the methods is that the level and run-off pattern of the excess mortality is highly dependent on the shape of the underlying mortality table.
- An unusual run-off pattern may be observed where there are discontinuities in the shape of the table. This means that it is important to ensure that the base mortality table is appropriately selected.

### Examiner Report

The question tested the candidates' knowledge of determining mortality deterioration assumptions and their application.

Candidates generally did well critiquing statements A, B, and C. For statement D, many candidates failed to mention that the impact of grace period deaths is minimal if lapse rates are low. For statement E, many candidates incorrectly stated that the basis of the assumptions should be term products from the company and/or industry experience. For statement F, most candidates correctly identified that the shape of the underlying base mortality table does affect how quickly the excess mortality wears off; however, for full credit candidates had to discuss that unusual run-off pattern may occur if there are discontinuities in the shape of the table.
