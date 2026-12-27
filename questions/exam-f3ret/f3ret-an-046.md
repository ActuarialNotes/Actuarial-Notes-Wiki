---
id: "f3ret-an-046"
exam: "Exam F3RET"
topic: "Predictive Analytics"
learning_objective: "Mathematics of financial risks"
difficulty: medium
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Predictive+Analytics
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:b17e9a2abeb6dce84533eb56557a971fc5f36c02bd7996659b197f7758a7ecb0
  sources:
    - "Goldburd, Khare, Tevet and Guller, Generalized Linear Models for Insurance Rating, 2nd ed., section 4.3, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-046.md
---

Members who leave a Canadian pension plan before retirement choose between a deferred pension and a transfer of its commuted value. The plan wants to forecast next year's transfers, so that it can hold enough cash. Its actuary fits four models to the members who left in 2020 to 2023 and tests each on the members who left in 2024.

| Model | Predictors | Wrong predictions, 2020 to 2023 | Wrong predictions, 2024 |
| --- | --- | ---: | ---: |
| 1 | Age, service and salary | 24% | 25% |
| 2 | Model 1's, and 60 indicators for department and postal code | 11% | 32% |
| 3 | Model 1's, and the ratio of commuted value to salary on leaving | 20% | 21% |
| 4 | Model 1's, and the date on which the transfer form was received | 2% | 2% |

Which model should the plan use?

- A) Model 1, because it has the fewest predictors and its error rises by only one point
- B) Model 2, because it uses the most information and fits 2020 to 2023 better than Model 3
- C) Model 3, because it does best on new members with facts known before they choose
- D) Model 4, because its error on the 2024 members is the lowest by a wide margin

## Explanation

The answer is **C**. A forecast is made before the members choose, so the test that matters is the error on members the model hasn't seen, using only what is known by then. Model 3 is wrong for 21% of the 2024 members, less than Models 1 and 2. The plan can estimate each member's commuted value and salary in advance.

**Why not the others**

- **A** gives up accuracy. Model 1's error rises by one point in 2024 and so does Model 3's, but Model 3 starts lower.
- **B** is judged on the data it was fitted to. Its error goes from 11% to 32% on new members, so many of its 60 indicators learned chance results. This is overfitting.
- **D** uses a fact that exists only after the choice. A form is received from a member who has already decided to transfer. Next year's members have sent no forms when the forecast is made, so the model can't be used.

Source: Actuarial Notes, *Predictive Analytics*; Goldburd, Khare, Tevet and Guller, *Generalized Linear Models for Insurance Rating*, 2nd edition, section 4.3, https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
