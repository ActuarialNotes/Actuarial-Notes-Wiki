---
id: "gh101-ghdpa-2020f-q1"
exam: "Exam GH-101"
originally_exam: "Exam GHDPA"
topic: "Health Risk Adjustment"
learning_objective: "Underwriting and Funding"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Health+Risk+Adjustment
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f056ce233172a6b8c3d0f563c99cee38125fa700c6ce25a810f3dd7cfe0b4e97
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-101/gh101-ghdpa-2020f-q1.md
---

You are evaluating a small group medical market. Insurers A and B are the only two carriers in the market.

## Part a (2 points)

Describe criteria used in risk classification schemes.

### Explanation

1. Demographics – criteria include age, gender, geographic location factors

2. Diagnosis and pharmacy codes – use CPT codes to differentiate co-morbidities

3. Biometric measurements – criteria such as height, weight, BMI are used to differentiate risks

4. Functional health status – criteria include the ability to perform activities of daily living (ADLs) such as bathing, dressing, eating and toileting

5. Perceived health status – this bases risk classification on responses to health questionnaires

6. Utilization – criteria include historical claims and utilization data. However, this is not a widely-accepted method, since this could reward insurers for historical inefficiencies.

7. Lifestyle factors – criteria include diet, exercise habits, lifestyles, substance use, smoking status

8. Combinations of the above schemes – the most common combination is combining demographics with diagnosis and pharmacy codes

### Examiner Report

This question assesses the candidate's ability to describe risk classes and the risk adjustment mechanisms allowable for health plans, as well as calculate appropriate risk relativities for an industry with two insurers of different risk profiles. The question brings these ideas together for the candidate to assess and recommend (which would require substantiation and/or reasoning for the recommendation) whether risk factors should be implemented in this simple two-insurer scenario.

The majority of candidates provided appropriate descriptions, which afforded them full credit.

## Part b (1 point)

You are given the following experience:

| Risk Class | Insurer A Members | Average Claim Cost | Risk Factor | Insurer B Members | Average Claim Cost | Risk Factor |
|---|---|---|---|---|---|---|
| Low | 400 | \$100 | 0.70 | 200 | \$100 | 0.65 |
| Average | 500 | \$150 | 0.90 | 250 | \$150 | 0.95 |
| High | 100 | \$500 | 1.10 | 50 | \$500 | 1.20 |

Calculate the normalized relative risk factors for Insurers A and B. Show your work.

### Explanation

| Members | Average Claim (Normalized to 1.00 Risk Score) |
|---|---|
| 400 | \$142.86 |
| Insurer | |
| 500 | \$166.67 |
| A | |
| 100 | \$454.55 |
| 200 | \$153.85 |
| Insurer | |
| 250 | \$157.89 |
| B | |
| 50 | \$416.67 |

A: Weighted Average Claim

| Cost (WACC) at 1.00 | \$185.93 |
|---|---|
| B: WACC at 1.00 | \$182.15 |
| Total: WACC at 1.00 | \$184.67 |

Relativity A ($\mathrm{WACC}_{A}$/$\mathrm{WACC}_{\mathrm{TOTAL}}$) 1.007 Relativity B ($\mathrm{WACC}_{B}$/$\mathrm{WACC}_{\mathrm{TOTAL}}$) 0.986

### Examiner Report

The approach described in the Group Insurance reading is to adjust the claim costs to be on a consistent risk score (in the example below, a 1.00 basis), for each insurer, and then determine the average weighted average claim cost for each insurer. The weighted average for a particular insurer is compared to the industry in order to determine the insurer's relative risk score. Many candidates were unable to recreate the calculation described in the reading, and attempted calculations that do not obtain a consistent basis for comparing risk-normalized claims (ex: calculating and comparing weighted average risk score for each insurer)

## Part c (1 point)

Describe the need for health risk adjustment.

### Explanation

1. The use of health risk adjustment reflects the desire to provide equitable payments to health insurers and health care providers and make fair comparisons among insurers and providers.

2. Risk adjustment is necessary, since the health status of enrollees can vary significantly across health insurers and health care providers.

3. Preserve choice for consumers, and have consumers pay an appropriate price for their choice of insurer or provider.

4. Allow insurers to compete on the basis of efficiency and quality, not on risk selection

### Examiner Report

Candidates who simply noted that health risk adjustment is a regulatory component of particular lines of business (ex: ACA public exchange, Medicaid) did not address the underlying need for health risk adjustment, and therefore did not receive credit.

## Part d (1 point)

Recommend whether or not to implement health risk adjustment. Justify your response.

### Explanation

Example 1:

I recommend implementing risk adjustment for Insurers A and B:

1. Although both Insurer A and B have equal amounts of insureds in each risk class, the risk factors for each risk class fluctuate. For example, the risk factor for Insurer A's low risk class is 0.7, which is higher than Insurer B's low risk class (0.65).

2. Risk adjustment should be used in order to even out expected claims and premiums between Insurer A and B due to varying morbidity risks. This is needed to ensure a competitive market that competes on quality and efficiency, not risk selection.

Example 2:

I do not recommend implementing risk adjustment for Insurers A and B:

1. The relative risk factors of the two insurers are notably similar, and the additional administrative complexity of monitoring risk and transferring funds is not practical for this scenario.

### Examiner Report

Candidates were able to receive credit for either recommending and justifying the implementation of health risk adjustment, or not implementing it. If the recommendation was clear and justification was appropriate, the candidate received full credit, which many did.
