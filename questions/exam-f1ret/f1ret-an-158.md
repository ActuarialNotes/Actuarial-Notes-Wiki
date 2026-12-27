---
id: "f1ret-an-158"
exam: "Exam F1RET"
topic: "Plan Sponsor"
learning_objective: "Retirement benefits and pension mathematics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Plan+Sponsor
  - Concepts/Defined+Contribution+Plan
  - Concepts/Defined+Benefit+Plan
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:c0991d0209e5bcf6faeb775d43a0142c47fd62db4773089cf6d3d1e79e63384f
  sources:
    - "SOA, Exam RET 101 curated past exam solutions, RETDAU Fall 2022 Q10, pp. 25-27, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-158.md
---

A company sponsors a defined benefit plan. Members contribute 6% of pay, and the company pays the rest of the cost.

- Payroll is \$40 million.
- The normal cost, before member contributions, is 17% of pay.
- The accrued liability is \$150 million and the assets are \$126 million.
- A deficit is paid off by 12 equal annual payments, the first one now, at 5%.

## Part a (2 points)

Calculate the company's contribution, in \$ millions to two decimal places.

### Answer

6.98

### Explanation

- Normal cost paid by the company: $(17\% - 6\%)(40) = \$4.40$ million.
- Annuity-due for 12 years at 5%: ${}9.3064$. Special payment: ${}24/9.3064 = \$2.58$ million.
- Total: \$6.98 million, or 17.4% of pay.

An answer of \$6.07 million makes members share the deficit in proportion to the normal cost. Their rate is fixed at 6%, so the company pays the whole deficit.

## Part b (2 points)

The discount rate falls and raises the liability to \$168 million and the normal cost to 19% of pay. The assets don't change. Calculate the company's new contribution, in \$ millions to two decimal places. Use the same schedule and factor.

### Answer

9.71

### Explanation

- Normal cost: $(19\% - 6\%)(40) = \$5.20$ million.
- Special payment: ${}42/9.3064 = \$4.51$ million.
- Total: \$9.71 million, an increase of 39%.

## Part c (2 points)

The company considers a defined contribution plan with a company contribution of 9% of pay for all future service. Explain which of the risks shown above this removes.

### Explanation

**Sample answer**

For future service the company would pay \$3.60 million a year on this payroll. That amount wouldn't move with interest rates, investment returns or how long members live. Those risks pass to the members.

It doesn't remove the existing risk. The \$150 million for past service is still a defined benefit, and its deficit still has to be paid. In the short term the company would pay the new contribution and the special payments, and the old plan would keep reacting to interest rates until its benefits are paid or settled.

Source: Actuarial Notes, *Plan Sponsor* and *Defined Contribution Plan*.
