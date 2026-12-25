---
id: "f2ret-an-043"
exam: "Exam F2RET"
topic: "Shared-Risk Pension Plan"
learning_objective: "Accounting standards"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Shared-Risk+Pension+Plan
  - Concepts/IAS+19
  - Concepts/Defined+Benefit+Obligation
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:56127ee0fe21799e1a4077b2e0b0ffd538c74a6a692d97bacdf41d1f9b97a125
  sources:
    - "IAS 19, paragraphs 28 to 30, 87, 88 and 91, as adopted in Commission Regulation (EU) 2023/1803, sha256:006897affd8f6f6892c479e57cd1185433b7619484514e2e7223ea4c77bd445c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ret/f2ret-an-043.md
---

An employer reports under IAS 19 and sponsors a shared-risk plan for its own employees only. The funding policy says that employer contributions rise by up to 2% of pay when assets fall short. Pensions are indexed at 2% a year when the plan can afford it, and the plan's terms set the test. The actuary's best estimate is that indexing will average 1.5% a year.

One group of pensioners will be paid for exactly 20 years, at the end of each year. The first payment is \$12.0 million, and any indexing starts with the second. The discount rate is 5%.

## Part a (3 points)

Decide whether this is a defined contribution or a defined benefit plan under IAS 19.

### Explanation

It is a defined benefit plan. A defined contribution plan has fixed contributions, and the employer has no obligation to pay more if the assets fall short. Here the funding policy makes the employer pay more in that case, up to a limit. The limit reduces the employer's risk but doesn't remove it.

## Part b (3 points)

Calculate the obligation for the group with no indexing, with the best estimate of indexing and with full indexing, in \$ millions to one decimal place.

### Answer

- None: 149.5
- Best estimate: 168.8
- Full: 176.0

### Explanation

With indexing at $g$ and a discount rate of 5%, the value of the growing payments is

$$12.0 \times \frac{1 - \left(\frac{1+g}{1.05}\right)^{20}}{0.05 - g}$$

| Indexing | Obligation |
| ---: | ---: |
| 0% | 149.5 |
| 1.5% | 168.8 |
| 2% | 176.0 |

## Part c (2 points)

The finance director wants to report the figure with no indexing, because indexing isn't guaranteed. State which figure belongs in the accounts, and why.

### Explanation

The figure is \$168.8 million. Indexing is conditional, but the condition is written in the plan's terms. IAS 19 then asks for the best estimate of its effect. Zero understates what the plan is expected to pay, and full indexing overstates it.

Source: IAS 19, paragraphs 8, 28 to 30, 87 and 88, as adopted in [Commission Regulation (EU) 2023/1803](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803); Actuarial Notes, *Shared-Risk Pension Plan*.
