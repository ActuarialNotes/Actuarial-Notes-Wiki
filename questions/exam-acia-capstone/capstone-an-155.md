---
id: "capstone-an-155"
exam: "Exam ACIA-CAPSTONE"
topic: "Traditional Unit Credit Method"
learning_objective: "A4. Actuarial mathematics"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Traditional+Unit+Credit+Method
  - Concepts/Service+Table
  - Concepts/Accrued+Benefit
  - Concepts/Salary+Scale
points: 14
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:53bd4283d077e501f79c4b4b00f15f8379e34ce46a930dd916d6afe1f28a6094
  sources:
    - "SOA, ALTAM Sample Solutions (January 2026), questions 40 and 42, sha256:3e52f41d261382185358d31d5ce2eed38ef94578f2c04dce17a3d38b50385e90 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-155.md
---

A pension plan pays 1.8% of the salary rate at retirement for each year of service. A pension that starts before 65 is reduced by 4% for each year before 65, with part years counted in proportion. Nothing is paid on death in service. A member is exactly 62, has 20 years of service and has a salary rate of \$80,000.

| Age $x$ | In service ${}l_x$ | Retirements ${}r_x$ | Deaths ${}d_x$ |
| ---: | ---: | ---: | ---: |
| 62 | 1,000 | 100 | 5 |
| 63 | 895 | 150 | 6 |
| 64 | 739 | 180 | 6 |
| 65 | 553 | 553 | |

Retirements at 62, 63 and 64 happen half-way through the year of age, and the others at exactly 65. The interest rate is 5%. A pension of 1 a year is worth 14.90 at 62.5, 14.60 at 63.5, 14.30 at 64.5 and 14.15 at 65.

## Part a (2 points)

Calculate the member's accrued benefit on the current salary, payable from 65, in dollars a year.

### Answer

28800

### Explanation

The accrued benefit is ${}20(0.018)(80{,}000) = 28{,}800$ a year. Service after the valuation date is left out.

## Part b (2 points)

Calculate the probability that the member retires before 65.

### Answer

0.43

### Explanation

The probability is ${}(100 + 150 + 180)/1{,}000 = 0.43$. The member dies in service with probability 0.017 and reaches 65 in service with probability 0.553, and the three add to 1.

## Part c (5 points)

Calculate the accrued liability by the traditional unit credit method, to the nearest thousand dollars.

### Answer

352000

### Explanation

The value at 62 of an accrued pension of 1 a year is

| Retires at | Probability | Discount factor | Reduced pension times annuity | Value |
| ---: | ---: | ---: | ---: | ---: |
| 62.5 | 0.100 | 0.97590 | ${}0.90(14.90) = 13.410$ | 1.3087 |
| 63.5 | 0.150 | 0.92943 | ${}0.94(14.60) = 13.724$ | 1.9133 |
| 64.5 | 0.180 | 0.88517 | ${}0.98(14.30) = 14.014$ | 2.2329 |
| 65 | 0.553 | 0.86384 | ${}14.15$ | 6.7595 |
| Total | 0.983 | | | 12.2143 |

The accrued liability is ${}28{,}800(12.2143) = 351{,}773$, or \$352,000 to the nearest thousand.

## Part d (3 points)

Salary rates grow by 3% a year, continuously through the year. Calculate the accrued liability by the projected unit credit method, to the nearest thousand dollars.

### Answer

378000

### Explanation

Each value in part c is multiplied by the growth in salary to that retirement date: 1.01489, 1.04534, 1.07670 and 1.09273. The new total is ${}1.3282 + 2.0001 + 2.4041 + 7.3863 = 13.1186$. The accrued liability is ${}28{,}800(13.1186) = 377{,}816$, or \$378,000 to the nearest thousand.

## Part e (2 points)

Explain what happens to the difference between the two liabilities as the member nears 65.

### Explanation

**Sample answer**

The difference is the value of future salary growth on service already worked. Less growth is left each year, so the difference shrinks, and it is zero when the member retires. The traditional method recognizes the growth later, through higher normal costs as the salary rises.

Source: Society of Actuaries, [*ALTAM Sample Solutions*](https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf) (2026), question 40, from p. 80, and question 42, from p. 86, on the two unit credit methods. The plan and the table are the solution's own.
