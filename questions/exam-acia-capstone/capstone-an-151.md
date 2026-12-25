---
id: "capstone-an-151"
exam: "Exam ACIA-CAPSTONE"
topic: "Analysis of Surplus"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Analysis+of+Surplus
answer: "-1700000"
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:b0ce9b635b19f72c48af61b7d7653f346cb34ad1003f4154faf0eacdb24872b8
  sources:
    - "SOA, ALTAM Sample Solutions (January 2026), question 32, sha256:3e52f41d261382185358d31d5ce2eed38ef94578f2c04dce17a3d38b50385e90 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-151.md
---

An insurer pays annuities to 1,000 retired lives. Each life that survives to the end of the year is paid \$20,000 on that date, and the policy value just after the payment is \$150,000. Nothing is paid on death.

The insurer assumed that 40 of the lives would die during the year. The actual number was 30, and interest and expenses were as assumed. Calculate the insurer's gain from mortality for the year, in dollars. Use a minus sign for a loss.

## Explanation

A death releases the year-end payment and the policy value, ${}20{,}000 + 150{,}000 = 170{,}000$. The insurer expected 40 releases and had 30, so the gain is

$$
(30 - 40)(170{,}000) = -1{,}700{,}000
$$

The answer is **-1700000**, a loss.

**Common wrong entries**

- **1700000** treats fewer deaths as a gain, which is right for life insurance and wrong for annuities.
- **-1500000** leaves out the payment that the ten extra survivors received.
- **-200000** counts only the payments and leaves out the policy value held for each survivor.

Source: Society of Actuaries, [*ALTAM Sample Solutions*](https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf) (2026), question 31, pp. 61 and 62, and question 32, pp. 63 to 65, on gain from mortality. The annuity figures are the solution's own.
