---
id: "capstone-an-157"
exam: "Exam ACIA-CAPSTONE"
topic: "Universal Life Insurance"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Universal+Life+Insurance
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:0ba75b60f0160eb57d75505d5a74e9a2a87302728bde0d2340b997e938cbac07
  sources:
    - "SOA, ALTAM Sample Solutions (January 2026), questions 51 and 54, sha256:3e52f41d261382185358d31d5ce2eed38ef94578f2c04dce17a3d38b50385e90 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-157.md
---

A Type B universal life policy pays the account value plus an additional death benefit of \$300,000 at the end of the year of death. The account value is \$18,000 at the start of a policy year. The insurer deducts 5% of each premium and an expense charge of \$90 at the start of the year. It credits interest at 4.5% a year.

The cost of insurance is deducted from the account at the start of the year. It is the present value, at the credited rate, of the cost of insurance rate times the additional death benefit. The rate is 4.80 per 1,000 this year.

## Part a (3 points)

The owner pays a premium of \$6,000 at the start of the year. Calculate the account value at the end of the year, to the nearest dollar.

### Answer

23232

### Explanation

The cost of insurance at the start of the year is ${}0.0048(300{,}000)/1.045$, which is worth \$1,440 at the end of it. So

$$
\left(18{,}000 + 0.95(6{,}000) - 90\right)(1.045) - 1{,}440 = 23{,}232.45
$$

## Part b (3 points)

Next year, the cost of insurance rate is 5.40 per 1,000 and nothing else changes. Calculate the premium at the start of next year that keeps the account value at \$23,232 at the end of that year, to the nearest dollar.

### Answer

673

### Explanation

$$
\left(23{,}232.45 + 0.95P - 90\right)(1.045) - 1{,}620 = 23{,}232.45
$$

This gives ${}P = 673.47$.

## Part c (2 points)

The owner asks whether paying nothing next year would end the policy. Answer the question, and explain how this differs from a traditional whole life policy.

### Explanation

**Sample answer**

- It wouldn't end the policy next year. The account value of \$23,232 is more than enough to pay the year's charges, and the account would fall to about \$22,564.
- A universal life policy lets the owner vary the premium, and it stays in force while the account can pay the charges. The charges rise with age, so an owner who keeps paying nothing would run the account down in time.
- A traditional whole life policy has a fixed premium. If one is missed, the policy lapses after the grace period unless its cash value or a policy loan pays the premium.

Source: Society of Actuaries, [*ALTAM Sample Solutions*](https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf) (2026), questions 51 and 54, pp. 103 and 106, on Type B account values. The figures are the solution's own.
