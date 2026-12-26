---
id: "f3ret-an-028"
exam: "Exam F3RET"
topic: "Predictive Analytics"
learning_objective: "Mathematics of financial risks"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Predictive+Analytics
  - Concepts/Demographic+Risk
  - Concepts/Data+Issues
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:f788f560453547f5bd7feb4059e1ea4f986fd6c656954f380f9b5e788227a592
  sources:
    - "ASB, ASOP No. 23, Data Quality, section 3, sha256:784c57a1379b189b234452dc7fe18d391ae86e7f5fb8815d14d35400eb3e7bdf — http://www.actuarialstandardsboard.org/wp-content/uploads/2017/01/asop023_185.pdf"
    - "ASB, ASOP No. 56, Modeling, sections 2.4 (hold-out data) and 2.12 (overfitting), sha256:f3e159300fde3ff3f9db4198eb6b0a660f182875b2cc47a2da92c2567b7bd799 — http://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-028.md
---

A large plan fits a logistic model to predict whether an active member aged 55 to 64 retires in the next year. For a member's probability of retiring $p$,

$$\ln\frac{p}{1 - p} = -2.2 + 0.12\,(\text{age} - 55) + 1.4\,U$$

where $U$ is 1 if the member can retire with an unreduced pension, and 0 if not.

## Part a (2 points)

Calculate the probability that a member aged 60 with an unreduced pension retires in the next year, as a percentage to one decimal place.

### Answer

45.0

### Explanation

The right side is $-2.2 + 0.12(5) + 1.4 = -0.2$, so

$$p = \frac{1}{1 + e^{0.2}} = \mathbf{45.0\%}$$

## Part b (2 points)

There are 200 members aged 60. The plan is amended so that all 200 can now retire with an unreduced pension at that age. Before the amendment, none of them could. Calculate the change in the expected number of retirements, and state the assumption your answer relies on.

### Explanation

Without an unreduced pension the right side is $-1.6$, and $p = 1/(1 + e^{1.6}) = 16.8\%$.

- Before: ${}200 \times 16.8\% = 33.6$
- After: ${}200 \times 45.0\% = 90.0$

The expected number rises by about **56**. This treats the coefficient of 1.4 as the effect of the amendment. In the data, members with an unreduced pension also had longer service, so part of the 1.4 may come from service and not from the pension.

## Part c (3 points)

The model was fitted to five years of data. In one of the five years, the employer paid a cash bonus to anyone who retired. Assess how this affects the model, and recommend what to do before the plan uses it to set its retirement assumption.

### Explanation

Points to make:

- Retirements in the bonus year are higher than normal and may be followed by a year that is lower than normal.
- The bonus isn't in the model, so its effect is spread over the other coefficients.
- The model should be tested on data it hasn't seen.

**Sample answer.** The bonus year overstates how many members retire without one. If mostly members with unreduced pensions took the bonus, the 1.4 is too high as well. The year after may be too low, because people who would have retired then had already gone. I would add an indicator for the bonus year, or remove that year and the next, and fit the model again. Then I would check it on a year that wasn't used in the fit, comparing expected with actual retirements by age and by type of pension. The plan should also compare the result with its current assumption, and move part of the way if the data is thin. Retiring early on an unreduced pension raises the plan's cost, so an error here changes the liabilities.

Source: Actuarial Notes, *Predictive Analytics*, *Demographic Risk* and *Data Issues*.
