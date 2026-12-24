---
id: "f1ret-an-150"
exam: "Exam F1RET"
topic: "Actuarial Equivalence"
learning_objective: "Retirement benefits and pension mathematics"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Actuarial+Equivalence
  - Concepts/Subsidized+Benefit
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:5275dc2d046122930d06b53dc15c5876b51513a10113feff9217661f8c4d46bf
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-150.md
---

Four plans each let a member of 60 take a pension that would otherwise start at 65. At age 60 the value of \$1 a year for life is 11.8 if it starts at 65 and 16.4 if it starts now. These factors reflect current rates and mortality.

Which plan's early pension is actuarially equivalent, to the nearest percentage point?

- A) Reduced by 6% for each year before 65
- B) Reduced by 0.25% for each month before 65
- C) Not reduced if the member has 30 years of service
- D) Reduced by 28% in total

## Explanation

The answer is **D**. The equivalent factor is ${}11.8/16.4 = 0.7195$, a reduction of 28%.

| Plan | Pension paid | Value at 60 per \$1 earned |
| :--- | ---: | ---: |
| A | 70% | ${}0.70(16.4) = 11.48$ |
| B | 85% | ${}0.85(16.4) = 13.94$ |
| C | 100% | ${}16.40$ |
| D | 72% | ${}0.72(16.4) = 11.81$ |

The pension given up is worth 11.80.

- **A** pays slightly less than the equivalent amount, so the member loses 0.32 for each \$1 earned.
- **B** takes away 15% in total, about half of the full reduction. The rest is a subsidy.
- **C** has the largest subsidy, 4.60 for each \$1 earned.

"Reduced" doesn't mean "equivalent". Only a comparison of values settles it.

Source: Actuarial Notes, *Actuarial Equivalence* and *Subsidized Benefit*.
