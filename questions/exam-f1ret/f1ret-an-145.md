---
id: "f1ret-an-145"
exam: "Exam F1RET"
topic: "Aggregate Cost Method"
learning_objective: "Retirement benefits and pension mathematics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Aggregate+Cost+Method
  - Concepts/Normal+Cost
points: 6
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6125e032351767dc9135e6723d5378713738dbdb0b7eb085b8cf146eb2da3aeb
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-145.md
---

A pension plan sets its contributions by the aggregate cost method. All contributions are made at the start of the year, and salaries are the basis for spreading the cost.

| At January 1 (\$ millions) | 2026 | 2027 |
| :--- | ---: | ---: |
| Present value of projected benefits, all members | 60.0 | 62.4 |
| Assets | 36.0 | 37.2 |
| Present value of future pay | 240.0 | 240.0 |
| Payroll | 30.0 | 31.0 |

## Part a (2 points)

Calculate the contribution for 2026 and for 2027, in \$ millions.

### Answer

3.000 for 2026; 3.255 for 2027

### Explanation

The rate is the unfunded value of all future benefits divided by the present value of future pay.

- 2026: $(60.0 - 36.0)/240.0 = 10.0\%$, so the contribution is ${}0.100(30.0) = \$3.000$ million.
- 2027: $(62.4 - 37.2)/240.0 = 10.5\%$, so the contribution is ${}0.105(31.0) = \$3.255$ million.

Dividing by payroll instead of the present value of future pay gives 80%, which would pay for the members' whole careers in one year.

## Part b (2 points)

On January 1, 2027 the plan is improved. The improvement raises the present value of projected benefits by \$4.8 million, of which \$3.0 million is for past service. Calculate the revised 2027 contribution, and explain what happens to the cost of past service.

### Answer

3.875

### Explanation

The rate becomes $(62.4 + 4.8 - 37.2)/240.0 = 12.5\%$, and the contribution is ${}0.125(31.0) = \$3.875$ million.

The method makes no separate liability for the \$3.0 million of past service. It goes into the same rate as everything else and is paid over the current members' remaining careers. A contribution of 11.25% leaves the past service out, and one that adds a special payment to 12.5% charges it twice.

## Part c (2 points)

The plan is registered in Ontario. Describe the extra information that its valuation report needs because contributions are set this way, and why.

### Explanation

**Sample answer**

The report has to give the contribution rate and the normal cost from the plan's own method. It must then give the usual results, including the going-concern liability and the normal cost, on a benefit allocation method such as unit credit.

The aggregate method never shows an accrued liability, so a reader can't tell from it how well the plan is funded today. The rules on special payments also start from a going-concern unfunded liability, and this method doesn't produce one.

Source: Actuarial Notes, *Aggregate Cost Method*; Ontario [Regulation 909](https://www.ontario.ca/laws/regulation/900909), subsection 13(2.1).
