---
id: "cp321-ghdpa-2020f-q7"
exam: "Exam CP-321"
originally_exam: "Exam GHDPA"
topic: "Adverse Selection"
learning_objective: "Manual Rates"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Adverse+Selection
  - Concepts/Lapse
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:910fa29e4d186d5c4542683bf13e124560f5fd2601542e2b8528ffa90a203065
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 13-13, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 16-18, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghdpa-2020f-q7.md
---

You are the pricing actuary for an individual health line of business.

## Part a (2 points)

Compare and contrast the Cumulative Antiselection (CAST) Model with the Minnesota Antiselection (MNAM) Model.

### Explanation

Compare

- Both are partition models to estimate antiselection
- Individuals are ranked by expected cost
- Models require drawing a line between healthy and unhealthy insureds

Contrast

- CAST draws the line between healthy and unhealthy by using a multiple of claims, usually between 5 and 10
- MNAM was developed to find boundary conditions on antiselection in specific situations

### Examiner Report

This question required a solid understanding of the source text and most candidates seemed to have only a surface-level understanding. Candidates had the most difficulty earning significant credit on parts (b) and (c).

This question required the candidate to list both the similarities and differences between the CAST and MNAM models. Candidates who were familiar with the source text tended to do well on this part.

## Part b (2 points)

Describe how the CAST model has improved over time.

### Explanation

- Problem: not a good fit in the 3-4 durations due to underwriting wear-off
  - Solution: apply additional UW factors
- Problem: not a good fit in later durations when only a fraction of the original population remains
  - Solution: choose a higher value of k2 and recalibrate the model
- Problem: not a good fit when a rate spiral is severe and volatile
  - Solution: use a projection with stronger terms/fit different curves to data
- Problem: causing of more level gross premium structure over time
  - Solution: if managed knowledgeably, helps offset initial steep slope of premiums

### Examiner Report

Similar to part (a), candidates who were familiar with the source text tended to do well on this part.

## Part c (2 points)

You are given the following for a closed block of individual health policies:

| Insured Population | Number of lives | Annual Rate Increase | Annual Trend | Elasticity Factor |
|---|---|---|---|---|
| Healthy lives | 223 | 7.0% | 5.0% | 1.3 |
| Impaired lives | 777 | 22.0% | 5.0% | 0.8 |

Calculate the expected number of lives remaining after the rate increase. Show your work.

### Explanation

Healthy lives shock lapse = (.07-.05)/[(.07-.05)+((1+.05)/1.3)] = 2.4%

Number of healthy lives after rate increase = healthy lives \* (1 – shock lapse) = 223\*(1-.024) = 218

Impaired lives shock lapse = (.22-.05)/[(.22-.05)+((1+.05)/.8)] = 11.5%

Number of impaired lives after rate increase = 777\*(1-.115) = 688

Total lives remaining after rate increase = 218+688 = 906

| Insured Population | Number of lives | Rate Increase | Trend | Elasticity Factor | Shock Lapse | Number of lives after Rate Increase |
|---|---|---|---|---|---|---|
| Healthy lives | 223 | 7.0% | 5.0% | 1.3 | 2.4% | 218 |
| Impaired lives | 777 | 22.0% | 5.0% | 0.8 | 11.5% | 688 |
| Total lives | 1,000 | 18.7% | 5.0% | N/A | N/A | 906 |

### Examiner Report

This question required the candidate to calculate the expected number of remaining lives using the shock lapse formula. A majority of candidates were not familiar with the shock lapse formula and appeared to make something up. Candidates who were familiar with the formula generally did well.

## Part d (2 points)

Your company has decided to maintain the overall rate increase.

Propose a rate increase scenario that minimizes lapses. Show your work. Justify your response.

### Explanation

Proposal

Healthy lives rate increase: 5.0% (in line with trend)

Impaired lives rate increase: 22.6% (to maintain overall rate increase)

| Insured Population | Number of lives | Rate Increase | Trend | Elasticity Factor | Shock Lapse | Number of lives after Rate Increase |
|---|---|---|---|---|---|---|
| Healthy lives | 223 | 5.0% | 5.0% | 1.3 | 0.0% | 223 |
| Impaired lives | 777 | 22.6% | 5.0% | 0.8 | 11.8% | 685 |
| Total lives | 1,000 | 18.7% | 5.0% | N/A | N/A | 908 |

Justification

Because healthy lives have a higher elasticity factor and therefore are more likely to lapse at a large rate increase, the proposal keeps all healthy lives by using a rate increase equal to trend. The impaired lives rate increase is adjusted to maintain the overall 18.7% increase, which is justified as impaired lives are less elastic. The resulting number of lives remaining is 908, higher than the 906 lives from the initial scenario.

### Examiner Report

This question required the candidate to propose a new rate increase for both healthy and impaired lives and provide justification that the proposal minimizes lapses.

Most candidates who attempted this question received partial credit. Those who did well in part (c)

tended to do well in this part.
