---
id: "capstone-an-158"
exam: "Exam ACIA-CAPSTONE"
topic: "Equity-Linked Insurance"
learning_objective: "A3. Business, economics, and finance"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Equity-Linked+Insurance
  - Concepts/Replicating+Portfolio
points: 12
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:496f688c7d80c6f1b769ed7a85f8937e12aae46c1f885de0fe3736c71f45045c
  sources:
    - "SOA, ALTAM Sample Solutions (January 2026), questions 56 and 61, sha256:3e52f41d261382185358d31d5ce2eed38ef94578f2c04dce17a3d38b50385e90 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-158.md
---

A two-year equity-linked policy has a single premium of \$100,000, which is invested in a stock fund. In each year the fund's value is multiplied by 1.15 or by 0.90. A policyholder who is alive at the end of year 2 receives the greater of the fund and the premium. The risk-free rate is 3% a year, effective, and there are no charges and no surrenders. The probability of surviving two years is 0.97.

## Part a (4 points)

Calculate the value today of the option that the guarantee gives a policyholder who is certain to survive, to the nearest dollar.

### Answer

4126

### Explanation

- The risk-neutral probability of a rise is ${}\frac{1.03 - 0.90}{1.15 - 0.90} = 0.52$.
- The fund ends at \$132,250, \$103,500 or \$81,000. The guarantee pays only in the last case, and pays \$19,000.
- The value is ${}\frac{0.48^2(19{,}000)}{1.03^2} = 4{,}126.31$.

## Part b (4 points)

The insurer replicates that option with the fund and a risk-free asset. Calculate the amount held in the fund today, to the nearest dollar. Use a minus sign for a short position.

### Answer

-35417

### Explanation

- After a fall in year 1, the option is worth ${}0.48(19{,}000)/1.03 = 8{,}854.37$. After a rise, it is worth nothing.
- The fund would be worth \$90,000 or \$115,000, so the number of units per \$1 of fund is ${}\frac{0 - 8{,}854.37}{115{,}000 - 90{,}000} = -0.354175$.
- The position is ${}-0.354175(100{,}000) = -35{,}417$, with \$39,544 in the risk-free asset. The two add to the option's value, \$4,126.

## Part c (4 points)

The insurer sells 5,000 of these policies. Calculate the cost of the hedge per policy with mortality allowed for, and explain which of the insurer's risks the hedge covers and which it doesn't.

### Explanation

**Sample answer**

- The cost per policy is ${}0.97(4{,}126.31) = \$4{,}002.52$.
- The hedge covers the fall in the fund. That risk hits every policy at the same time, so selling more policies doesn't spread it.
- The hedge assumes that exactly 97% of the policyholders survive. With 5,000 independent lives, the actual share should be close to 97%, so pooling takes care of most of that risk.
- The hedge also depends on the model. If the fund moves by more than the two assumed amounts, or the insurer can't rebalance at the end of year 1, the portfolio won't match the guarantee.

Source: Society of Actuaries, [*ALTAM Sample Solutions*](https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf) (2026), question 56, pp. 111 and 112, and question 61, pp. 117 and 118, on hedging maturity and death guarantees. The two-step model and its figures are the solution's own.
