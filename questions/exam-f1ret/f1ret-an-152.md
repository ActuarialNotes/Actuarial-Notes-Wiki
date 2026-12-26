---
id: "f1ret-an-152"
exam: "Exam F1RET"
topic: "Subsidized Benefit"
learning_objective: "Retirement benefits and pension mathematics"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Subsidized+Benefit
  - Concepts/Early+Retirement
answer: "87075"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:f7842a7936b8bdea8ad0055947c300a3007b4974bab4a37458c3e42b058db17c
  sources:
    - "SOA, Exam RET 301 curated past exam solutions, RETFRC Fall 2022 Q8, pp. 114-117 (equivalent early pension, optional form, level income option), sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "SOA, Exam RET 101 curated past exam solutions, p. 91 (early retirement subsidy compared with actuarial equivalence), sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-152.md
---

A plan lets a member retire at 61 with no reduction, but only from active employment and with at least 25 years of service. Otherwise the pension starts at 65 or is actuarially equivalent.

A member of 58 has 23 years of service and has earned a pension of \$28,000 a year. At 61, \$1 a year for life is worth 15.9 if it starts then and 11.4 if it starts at 65. The probability that the member is still employed at 61 is 0.80, and every member who qualifies retires at once. The interest rate is 5%.

Calculate the value today of the early retirement subsidy on the pension already earned, to the nearest dollar.

## Explanation

At 61 the member will have 26 years of service, so the condition is met if the member stays.

- Subsidy at 61: ${}28{,}000(15.9 - 11.4) = \$126{,}000$.
- Value today: ${}126{,}000(0.80)/1.05^3 = \$87{,}075$.

An answer of 108,844 leaves out the chance that the member goes before 61 and forfeits the subsidy. An answer of 307,664 values the whole early pension, when only the excess over the pension from 65 is a subsidy.

Source: Actuarial Notes, *Subsidized Benefit*.
