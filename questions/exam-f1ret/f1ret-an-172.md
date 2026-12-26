---
id: "f1ret-an-172"
exam: "Exam F1RET"
topic: "Solvency Valuation"
learning_objective: "Professionalism and standards of practice relative to plan funding"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Solvency+Valuation
  - Concepts/Educational+Note
answer: "8.05"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:260584e26a27d6427605bee9866ffe3d837073f871c3b967845b48c003dc1187
  sources:
    - "CIA, Calculation of Incremental Cost on a Hypothetical Wind-Up or Solvency Basis (April 2023), definition and method, sha256:c10facb7aef29bb54752b9e49a2db8b8007184dffdfcc819b446de68833c4476 — https://www.cia-ica.ca/publications/223065e/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-172.md
---

A plan's solvency valuation gives these figures. The solvency discount rate is 4.5%, and the plan's assets are expected to earn 6.0%.

| | \$ millions |
| :--- | ---: |
| Solvency liability at January 1, 2027 | 112.0 |
| Projected solvency liability at January 1, 2028, with service, pay and status changes to that date | 118.5 |
| Benefits expected to be paid in 2027, at mid-year on average | 6.8 |

Calculate the incremental cost for 2027, in \$ millions to two decimal places.

## Explanation

The incremental cost is the present value of the expected payments and the projected liability, less today's liability.

$$\frac{6.8}{1.045^{0.5}} + \frac{118.5}{1.045} - 112.0 = 6.652 + 113.397 - 112.0 = 8.05$$

- An answer of 6.40 discounts at 6.0%. The educational note says that the expected return on assets doesn't affect the incremental cost.
- An answer of 1.40 leaves out the payments, which reduced the projected liability but still cost the plan money.
- An answer of 13.30 ignores interest.

Source: Canadian Institute of Actuaries, [Calculation of Incremental Cost on a Hypothetical Wind-Up or Solvency Basis](https://www.cia-ica.ca/publications/223065e/) (April 2023); Actuarial Notes, *Solvency Valuation*.
