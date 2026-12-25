---
id: "f2ret-an-044"
exam: "Exam F2RET"
topic: "Plan Amendment"
learning_objective: "Accounting standards"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Plan+Amendment
  - Concepts/Past+Service+Cost
  - Concepts/IAS+19
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2ret-b
  content_hash: sha256:83bd3d60e1d9073f89b8eaaf04f95cc4a2c58b0cd1bca431e17b4dc78e31a924
  sources:
    - "IAS 19, paragraphs 99, 102, 103, 120, 122A and 123A, as adopted in Commission Regulation (EU) 2023/1803, sha256:006897affd8f6f6892c479e57cd1185433b7619484514e2e7223ea4c77bd445c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ret/f2ret-an-044.md
---

An employer reports under IAS 19 with a December 31 year-end. On July 1 it improves its pension plan for past and future service. Amounts are in \$ millions.

| | January 1 | July 1, old terms | July 1, new terms |
| :--- | ---: | ---: | ---: |
| Obligation | 80.0 | 84.0 | 88.2 |
| Plan assets | 70.0 | 74.0 | 74.0 |
| Discount rate | 5.0% | 4.6% | 4.6% |

Service cost is 2.0 for the first half of the year. For the second half it is 2.3, on the new terms and the July 1 assumptions. The employer contributed 3.0 on June 30, and nothing else is paid in or out during the year. For half a year, take half of the annual rate.

## Part a (2 points)

Calculate the past service cost, and state when it is recognized.

### Answer

4.2, on July 1

### Explanation

The past service cost is the change in the obligation caused by the amendment, with both figures on July 1 assumptions: ${}88.2 - 84.0 = 4.2$. All of it is an expense when the amendment occurs. None is spread over later years.

## Part b (4 points)

Calculate the total defined benefit cost in profit or loss for the year, to two decimal places.

### Answer

9.08

### Explanation

- Service cost: ${}2.0 + 2.3 = 4.3$
- Past service cost: 4.2
- Net interest, first half: ${}(80.0 - 70.0) \times 5.0\%/2 = 0.25$
- Net interest, second half: ${}(88.2 - 74.0) \times 4.6\%/2 = 0.33$
- Total: ${}4.3 + 4.2 + 0.25 + 0.33 = 9.08$

The second half uses the net liability and the discount rate from the July 1 remeasurement. Keeping the January figures for the whole year would give net interest of 0.50 instead of 0.58.

## Part c (2 points)

Calculate the remeasurement at July 1 before the amendment, and state where it is reported.

### Answer

A loss of 0.75, in other comprehensive income

### Explanation

- Expected net liability: ${}10.0 + 2.0 + 0.25 - 3.0 = 9.25$
- Actual net liability on the old terms: ${}84.0 - 74.0 = 10.0$
- Loss: ${}10.0 - 9.25 = 0.75$

The whole loss is on the assets, which were expected to reach $70.0(1.025) + 3.0 = 74.75$. The obligation is 84.0, as expected, so other gains offset the effect of the lower discount rate. None of the loss comes from the amendment, and it must be kept out of the past service cost.

Source: IAS 19, paragraphs 99, 102, 103, 120, 122A and 123A, as adopted in [Commission Regulation (EU) 2023/1803](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803); Actuarial Notes, *Plan Amendment* and *Past Service Cost*.
