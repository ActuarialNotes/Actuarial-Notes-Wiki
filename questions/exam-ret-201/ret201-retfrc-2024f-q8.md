---
id: "ret201-retfrc-2024f-q8"
exam: "Exam RET-201"
originally_exam: "Exam RETFRC"
topic: "Actuarial Assumptions"
learning_objective: "Actuarial Assumptions"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Actuarial+Assumptions
  - Concepts/Mortality
  - Concepts/Experience+Study
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:62135202c63be32b2fd4e25d331c9121430e636603268fa947baa5bd5cbccd4e
  sources:
    - "Exam RET 201 curated past exam questions, pp. 55-56, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 102-106, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retfrc-2024f-q8.md
---

## Part a (3 points)

Describe the considerations in setting the base mortality assumption for a going concern valuation of a defined benefit pension plan

### Explanation

To set a base mortality assumption, the actuary should consider the following:

- The base mortality assumption should reflect best estimate of current mortality level
- Plan experience, if available, should be used if credibility is sufficient
- Without sufficient credibility of the plan experience, published mortality table should be used, and could be adjusted to reflect plan's characteristic and experience such as:
  - collar type
  - industry
  - pension size
  - private vs public sector
- When adjusting for multiple factors, caution should be used to not understate or overstate relationship between each factors
- Reasonable approach is to look at it separately

### Examiner Report

Commentary listed underneath question component.

This portion was well answered. Candidates were able to identify multiple considerations when setting the base mortality. Most mentioned the importance of assessing the credibility of the experience. However, only a few candidates mentioned that it needs to reflect a best estimate assumptions.

## Part b (3 points)

Describe the assumptions needed to establish a mortality improvement scale for a going concern funding valuation of a defined benefit pension plan.

### Explanation

For mortality improvement scale is composed of 3 elements:

1) A short-term improvement rate

2) An ultimate long-term improvement rate

3) A transition from short-term to the ultimate improvement rates over a certain period and based on particular pattern

The short-term improvement rate should be based on recently observed improvement rates and may be smoothed to reflect historical data set based on ages and date of birth (cohorts)

The ultimate long-term improvement rate is considered largely judgmental and may reflect historical trends, expert opinions or surveys for forward-looking life expectancy.

The transition period represent the length of time until the ultimate long-term improvement rate is attained and may be based on judgment. Historical data should be considered and different transition period could be used by age cohorts

### Examiner Report

This portion was not well answered. Most candidates did not provide the 3 items (short-term, long-term, transition). Many candidates copied the answer of a) and changed the base table for improvement table. While we were not asking for considerations, most candidates read the question as the same as a)

## Part c (3 points)

You are performing the January 1, 2024 going concern valuation for a defined benefit pension plan for high earning professionals. The mortality assumption used for the prior valuation was 100% of the CPM2024Priv table. You have been provided with mortality experience study results for the plan. A summary of the experience study results, as well as the expected deaths based on the CPM2014Priv table, is provided below:

| Age groups | Number of lives | Benefit amount (\$) | Actual deaths (lives) | Actual deaths (\$ benefit amount) | Expected Deaths (lives) | Expected Deaths (\$ benefit amount) |
|---|---|---|---|---|---|---|
| &lt;50 | 525 | 69,483,834 | - | 0 | 1 | 173,779 |
| 50-59 | 5,374 | 583,586,749 | 20 | 2,231,949 | 26 | 2,840,836 |
| 60-69 | 3,278 | 372,712,744 | 20 | 2,187,214 | 47 | 5,171,926 |
| 70-79 | 990 | 165,064,022 | 14 | 2,308,197 | 37 | 5,924,877 |
| 79+ | 567 | 90,072,179 | 54 | 8,701,415 | 86 | 13,849,314 |
| Total | 10,734 | 1,280,919,528 | 108 | 15,428,775 | 197 | 27,960,732 |

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2024f-q8-1.png)

Describe the considerations for adjusting the base mortality assumption for the January 1, 2024 going concern valuation.

### Explanation

The expected mortality curved in the graph seems to adequately reflect the shape actual mortality curved. A downward scaling adjustment might be appropriate since the actual curve is in general under the expected mortality. A credibility factor should be considered when applying an adjustment.

Collar type and pension size also support a lesser mortality than the CPM-2014. When adjusting for collar type and pension size, caution should be used as they may influence each other.

Finally, adjustment by sub-group (age, gender) could also be considered but adjusted for credibility.

### Examiner Report

In general, candidates mentioned that the experience was lower than the base table and mentioned the credibility in some way. Few candidates mentioned the subtility about being an executive plan, with high earners. Not many candidates mentioned the possibility to look at it by sub-group.
