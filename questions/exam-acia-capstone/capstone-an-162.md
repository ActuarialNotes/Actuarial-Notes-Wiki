---
id: "capstone-an-162"
exam: "Exam ACIA-CAPSTONE"
topic: "Retiree Group Benefits"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Retiree+Group+Benefits
  - Concepts/Projected+Unit+Credit+Method
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:dd5634c9030d8e1715a47abd2cf4c1715797798dc1ee50b1f2d3ec809d8a6132
  sources:
    - "Smart and Kennedy, GHVR-650, Supplemental Calculation Note for IAS 19 (SOA study note, 2023), sha256:526245e0f3e6563a39c5fe6606ebfdd1de80d8d8757ff37a8adee5c3fe1e7b0d — https://www.soa.org/globalassets/assets/files/edu/2024/spring/study-note/ghvr-650-f23revised.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-162.md
---

An employer pays the health claims of employees who retire at 55 or later with at least 20 years of service. An actuary spreads the cost of the promise evenly over the 20 years that end at age 55, using the projected unit credit method.

An employee is exactly 45 and was hired at 30. The present value today of all her expected retiree health claims is \$24,000. This allows for the chance that she leaves or dies first.

## Part a (2 points)

Calculate the liability for the employee today, in dollars.

### Answer

12000

### Explanation

The cost is spread from age 35 to age 55. She has completed 10 of those 20 years, so the liability is ${}24{,}000 \times 10/20 = 12{,}000$. Her service from 30 to 35 doesn't count, because only the last 20 years before 55 are needed to qualify.

## Part b (2 points)

Calculate the cost of the benefit attributed to the coming year, in dollars, valued today.

### Answer

1200

### Explanation

One of the 20 years is earned in the coming year, so the cost is ${}24{,}000/20 = 1{,}200$.

## Part c (2 points)

Another employee is 33 and was hired at 28. State his liability today, and explain it.

### Explanation

**Sample answer**

His liability is zero. The cost is spread from 35 to 55, and he is younger than 35, so none of it has been attributed to his service yet. The liability starts to build when he turns 35, if he is still employed.

Source: Smart and Kennedy, [*Supplemental Calculation Note for IAS 19*](https://www.soa.org/globalassets/assets/files/edu/2024/spring/study-note/ghvr-650-f23revised.pdf) (Society of Actuaries study note GHVR-650-F23, 2023), printed pages 1 to 3, on the attribution period and the projected unit credit method.
