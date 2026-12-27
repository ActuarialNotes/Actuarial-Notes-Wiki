---
id: "f3ret-an-029"
exam: "Exam F3RET"
topic: "Predictive Analytics"
learning_objective: "Mathematics of financial risks"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Predictive+Analytics
  - Concepts/Mortality+Risk
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:b46cab314ebe54a9dbf25e74bf8fb715d637cc87832511f93241596a6d48d006
  sources:
    - "ASB, ASOP No. 56, Modeling, sections 2.4 (hold-out data) and 2.12 (overfitting), sha256:f3e159300fde3ff3f9db4198eb6b0a660f182875b2cc47a2da92c2567b7bd799 — http://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-029.md
---

A pension plan compares its pensioners' deaths over five years with the number expected from its mortality table.

| Pension size | Average pension a month | Expected deaths | Actual deaths |
| --- | ---: | ---: | ---: |
| Small | \$900 | 420 | 504 |
| Large | \$4,200 | 180 | 135 |

## Part a (2 points)

Calculate the actual to expected ratio for all pensioners, weighted by lives and then weighted by pension amount. Give each as a percentage to one decimal place.

### Explanation

- **By lives:** $(504 + 135)/(420 + 180) = 639/600 = 106.5\%$
- **By amount:** $\dfrac{504(900) + 135(4{,}200)}{420(900) + 180(4{,}200)} = \dfrac{1{,}020{,}600}{1{,}134{,}000} = 90.0\%$

## Part b (2 points)

A trustee reads the first ratio as good news for the plan's funding. Explain the error.

### Explanation

The liabilities depend on the dollars paid, and not on the number of people paid. Pensioners with large pensions are living longer than the table says: their ratio is ${}135/180 = 75\%$. They have most of the money. By amount, the deaths release 10% less liability than expected, so the plan is losing on mortality, although more people are dying than expected.

## Part c (2 points)

The actuary is considering a model that predicts mortality from age, sex, pension amount and postal code. Discuss one benefit and one danger of using it to set the plan's mortality assumption.

### Explanation

Points to make:

- The table shows that one adjustment for everyone fits neither group. A model can use several factors together.
- Pension amount and postal code both reflect income, so their effects overlap.
- With 639 deaths, many combinations of factors would have few deaths.

**Sample answer.** The benefit is that the model gives each member a rate that fits, so the liabilities are right for the group that matters most. Large pensions would get lighter mortality and small ones heavier. The danger is overfitting. With 639 deaths, a model with hundreds of postal codes would learn chance results and predict the next five years badly. I would group the codes into a few classes taken from a much larger study, test the model on deaths it hasn't seen, and compare actual with expected deaths by amount in that test.

Source: Actuarial Notes, *Predictive Analytics* and *Mortality Risk*.
