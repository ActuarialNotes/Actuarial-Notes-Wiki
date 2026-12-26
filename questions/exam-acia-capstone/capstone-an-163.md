---
id: "capstone-an-163"
exam: "Exam ACIA-CAPSTONE"
topic: "Actuarial Cost Method"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Actuarial+Cost+Method
  - Concepts/Traditional+Unit+Credit+Method
  - Concepts/Projected+Unit+Credit+Method
  - Concepts/Accrued+Benefit
  - Concepts/Normal+Cost
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:ec5049dcaf7e6043ac3992a9e9f83a5a650583a3d93521c17676a7a209e5656c
  sources:
    - "SOA, ALTAM Sample Solutions (January 2026), questions 40 and 44, sha256:3e52f41d261382185358d31d5ce2eed38ef94578f2c04dce17a3d38b50385e90 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-163.md
---

A pension plan pays 1.5% of the salary rate at retirement for each year of service, from age 65. Nothing is paid to a member who dies or leaves before 65. A member is exactly 45, has 10 years of service and has a salary rate of \$80,000.

- Her salary rate will rise by 3% on her next birthday, and it is projected to be \$140,000 at 65.
- A pension of \$1 a year from 65 has an actuarial present value today of \$4.50. This allows for interest and for the chance that she dies or leaves first.

## Part a (3 points)

Calculate the actuarial accrued liability today under traditional unit credit, in dollars.

### Answer

54000

### Explanation

Traditional unit credit uses the current salary. The accrued benefit is ${}10(0.015)(80{,}000) = 12{,}000$ a year, and the liability is ${}12{,}000 \times 4.50 = 54{,}000$.

## Part b (2 points)

Calculate the actuarial accrued liability today under projected unit credit, in dollars.

### Answer

94500

### Explanation

Projected unit credit uses the projected salary. The benefit is ${}10(0.015)(140{,}000) = 21{,}000$ a year, and the liability is ${}21{,}000 \times 4.50 = 94{,}500$.

## Part c (2 points)

Calculate the normal cost for the coming year under each method, valued today.

### Explanation

**Sample answer**

The normal cost is the present value of the increase in the member's benefit over the year.

- Traditional unit credit: next year's accrued benefit is ${}11(0.015)(82{,}400) = 13{,}596$. The increase is ${}13{,}596 - 12{,}000 = 1{,}596$, so the normal cost is ${}1{,}596 \times 4.50 = 7{,}182$ dollars.
- Projected unit credit: one more year adds ${}0.015(140{,}000) = 2{,}100$, so the normal cost is ${}2{,}100 \times 4.50 = 9{,}450$ dollars.

## Part d (2 points)

Both methods reach the same liability at 65 if the assumptions hold. State which method's normal cost rises faster as she nears 65, and explain why.

### Explanation

**Sample answer**

Traditional unit credit rises faster. It starts lower because it ignores future salary increases. Each later raise then applies to all her past service, and that service is longer every year, so the cost of each raise grows. Projected unit credit has allowed for the raises from the start.

Source: Society of Actuaries, [*ALTAM Sample Solutions*](https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf) (2026), question 40, pp. 81 to 83, and question 44, p. 89.
