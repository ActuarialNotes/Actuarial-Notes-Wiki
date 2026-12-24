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
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:6125e032351767dc9135e6723d5378713738dbdb0b7eb085b8cf146eb2da3aeb
  sources:
    - "SOA, Exam RET 201 curated past exam solutions, RETFRC Spring 2023 Q5, pp. 39-40 (aggregate), sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "Ontario Regulation 909 under the Pension Benefits Act, ss. 13(2.1) and 14(8.1), sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909"
  open_findings: 1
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
