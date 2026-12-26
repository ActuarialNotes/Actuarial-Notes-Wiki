---
id: "capstone-an-164"
exam: "Exam ACIA-CAPSTONE"
topic: "Internal Rate of Return"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Internal+Rate+of+Return
  - Concepts/Profit+Margin
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:40e11b6379365e7e59beb2ce3b44f4493ef9398b08dc68dd548c11579c24e894
  sources:
    - "SOA, ALTAM Sample Solutions (January 2026), question 34 and p. 100, sha256:3e52f41d261382185358d31d5ce2eed38ef94578f2c04dce17a3d38b50385e90 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-164.md
---

An insurer tests the profit on a two-year term policy. The expected profits, per policy sold, are:

| Time (years) | Expected profit (\$) |
| ---: | ---: |
| 0 | -1,000 |
| 1 | 600 |
| 2 | 550 |

The premium is \$4,000, paid at the start of each year. The probability that a policy is still in force at the start of the second year is 0.95.

## Part a (3 points)

Calculate the internal rate of return, as a percentage to one decimal place.

### Answer

10.0

### Explanation

The internal rate of return makes the present value of the profits zero:

$$-1{,}000 + 600v + 550v^2 = 0$$

$$v = \frac{-600 + \sqrt{600^2 + 4(550)(1{,}000)}}{2(550)} = \frac{1{,}000}{1{,}100}$$

So $1 + j = 1.10$, and the rate is 10.0%.

## Part b (3 points)

Calculate the profit margin at a risk discount rate of 8%, as a percentage to two decimal places.

### Answer

0.36

### Explanation

The profit margin is the net present value of the profits divided by the expected present value of the premiums.

- Net present value: $-1{,}000 + 600/1.08 + 550/1.08^2 = 27.09$
- Premiums: $4{,}000 + 0.95(4{,}000)/1.08 = 7{,}518.52$
- Profit margin: ${}27.09/7{,}518.52 = 0.36\%$

## Part c (2 points)

The insurer sells a product only if it earns at least 12% a year. State whether it should sell this one, and explain how the profit margin's sign changes at 12%.

### Explanation

**Sample answer**

It shouldn't sell the product, because the internal rate of return, 10%, is below 12%. At 12% the net present value is $-1{,}000 + 600/1.12 + 550/1.12^2 = -25.83$, so the profit margin is negative. It is positive at 8% because 8% is below the internal rate of return.

Source: Society of Actuaries, [*ALTAM Sample Solutions*](https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf) (2026), question 34, pp. 69 and 70, on net present value and internal rate of return, and p. 100, on profit margin.
