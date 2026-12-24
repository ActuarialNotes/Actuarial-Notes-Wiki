---
id: "f1ret-an-167"
exam: "Exam F1RET"
topic: "Sensitivity Analysis"
learning_objective: "Professionalism and standards of practice relative to plan funding"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Sensitivity+Analysis
  - Concepts/Going-Concern+Valuation
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:9b472b0d18b2750cabc77fa7f15fb6f4a460b22b3c1238dbf7f1f2262e1135dc
  sources:
    - "CIA, Standards of Practice (April 1, 2026), para. 3260.07, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-167.md
---

A pension plan's going-concern valuation uses a discount rate of 5.75%. For this question, each group's benefits are treated as one payment at an average date:

| | Payment (\$ millions) | Years until payment |
| :--- | ---: | ---: |
| Pensioners, accrued liability | 260 | 9 |
| Active members, accrued liability | 300 | 21 |
| Active members, service cost for the year | 14 | 22 |

Assets are \$240 million.

## Part a (3 points)

Calculate the percentage increase in the total accrued liability, and in the service cost, for the discount rate sensitivity required by the CIA's Standards of Practice.

### Answer

13.8% for the liability; 23.2% for the service cost

### Explanation

The standards ask for a rate 1.0% lower, 4.75%.

| (\$ millions) | 5.75% | 4.75% |
| :--- | ---: | ---: |
| Pensioners | 157.20 | 171.23 |
| Active members | 92.73 | 113.21 |
| Accrued liability | 249.93 | 284.44 |
| Service cost | 4.092 | 5.044 |

The liability rises by 13.8% and the service cost by 23.2%.

## Part b (2 points)

Explain why the two percentages differ, and what would happen to the liability's sensitivity if the plan closed to new members.

### Explanation

The effect of a rate change grows with the time to payment. The service cost is for active members only, and their benefits are 22 years away. The accrued liability also includes pensioners, whose payments are 9 years away on average.

After closure, pensioners and older members would become a larger share of the liability. Its sensitivity in percentage terms would slowly fall.

## Part c (2 points)

A trustee concludes: "If rates fall by 1%, our deficit grows by \$34.5 million." Identify two flaws in this reading.

### Explanation

**Sample answer**

1. The test changes the liability only. If market yields fell, the plan's bonds would gain value and offset part of the increase.
2. The test is on the actuary's discount rate, which reflects expected returns on all the assets and may include a margin. It doesn't have to move by 1% when bond yields do.

The figure also says nothing about how likely a 1% change is. It shows how much the result depends on one assumption.

Source: Canadian Institute of Actuaries, [Standards of Practice](https://www.cia-ica.ca/publications/226011e/) (April 2026), paragraph 3260.07; Actuarial Notes, *Sensitivity Analysis*.
