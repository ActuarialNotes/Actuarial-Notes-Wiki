---
id: "f1ret-an-147"
exam: "Exam F1RET"
topic: "Attained Age Normal Cost Method"
learning_objective: "Retirement benefits and pension mathematics"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Attained+Age+Normal+Cost+Method
  - Concepts/Normal+Cost
  - Concepts/Actuarial+Gain+and+Loss
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:9a742937d0fbf63ea69ce81e5cfea49afb1acd5ddfae0dc8ea0edbc96a8c556f
  sources:
    - "SOA, Exam RET 201 curated past exam solutions, RETFRC Fall 2021 Q6, pp. 16-19 (attained age normal), sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-147.md
---

A new pension plan gives credit for past service. It is funded by the attained age normal method, with the past service liability paid by 15 level annual payments. All contributions are made at the start of the year, and the interest rate is 6%.

| (\$ millions) | January 1, 2026 | January 1, 2027 |
| :--- | ---: | ---: |
| Present value of projected benefits | 40.0 | 43.0 |
| Unit credit liability | 14.0 | 16.4 |
| Assets, before the year's contribution | 0.0 | 4.2 |
| Present value of future pay | 200.0 | 202.0 |
| Payroll | 16.0 | 16.5 |

## Part a (2 points)

Calculate the total contribution for 2026, in \$ millions to two decimal places.

### Answer

3.44

### Explanation

- Normal cost rate: $(40.0 - 14.0)/200.0 = 13.0\%$. Normal cost: ${}0.130(16.0) = \$2.08$ million.
- Past service: the annuity-due for 15 years at 6% is ${}10.2950$, so the payment is ${}14.0/10.2950 = \$1.360$ million.
- Total: \$3.44 million.

An answer of \$3.20 million leaves the past service in the numerator, which is the aggregate method. It would be charged again through the 15 payments.

## Part b (3 points)

Calculate the normal cost for 2027, in \$ millions to two decimal places.

### Answer

2.07

### Explanation

The amount left to spread is what isn't covered by the assets or by the past service payments still to come.

- Balance of the original past service liability: $(14.0 - 1.360)(1.06) = \$13.399$ million.
- Rate: $(43.0 - 4.2 - 13.399)/202.0 = 12.575\%$.
- Normal cost: ${}0.12575(16.5) = \$2.07$ million.

The unit credit liability of \$16.4 million for 2027 isn't used. It is worked out only once, when the past service cost is set.

## Part c (2 points)

In 2027 the assets fall by 10%. State which parts of the 2028 contribution change, and why this can mislead a reader who looks only at the remaining past service balance.

### Explanation

**Sample answer**

Only the normal cost changes. Lower assets leave more to spread over future pay, so the rate rises. The past service payment follows its original 15-year schedule.

The balance therefore looks like an unfunded liability but doesn't move with gains and losses. A plan with heavy investment losses would report the same balance as one with large gains. The reader needs the unit credit or another accrued liability compared with the market value of the assets.

Source: Actuarial Notes, *Attained Age Normal Cost Method*.
