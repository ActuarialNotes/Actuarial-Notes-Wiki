---
id: "f1ret-an-027"
exam: "Exam F1RET"
topic: "Uniform Accrual"
learning_objective: "Pension legislation"
difficulty: hard
type: multi-part
bloom: create
wiki_link:
  - Concepts/Uniform+Accrual
  - Concepts/Integration+with+Social+Insurance
  - Concepts/Retirement+Benefit+Formula
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:2880f6c2d49f13f815d756183a3914b73f383f46e5daffabc4557e7913013842
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, s. 14.1, sha256:62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751 — https://www.ontario.ca/laws/statute/90p08"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-027.md
---

An Ontario employer asks for a defined benefit formula for a new plan. It wants:

- a plan pension of about 35% of final average pay after 30 years for a member who earns \$60,000, and about 45% for one who earns \$120,000
- a formula that the regulator will accept
- the same rules for everyone.

Assume that the Year's Maximum Pensionable Earnings (YMPE) is \$75,000.

## Part a (4 points)

Design a formula that meets the targets. Show the calculation for both members.

### Explanation

**Sample answer**

Use two accrual rates, one on pay up to the YMPE and one above it.

- The first member earns less than the YMPE, so only the lower rate applies. It must be ${}35\%/30 = 1.167\%$. Use 1.17%.
- That gives ${}30 \times 0.0117 \times 60{,}000 = \$21{,}060$, or 35.1% of pay.
- The second member's target is ${}0.45 \times 120{,}000 = \$54{,}000$. The lower rate gives ${}30 \times 0.0117 \times 75{,}000 = \$26{,}325$.
- The other \$27,675 comes from \$45,000 of pay above the YMPE, so the higher rate is ${}27{,}675/(30 \times 45{,}000) = 2.05\%$. Use 2.05% of pay above the YMPE.

Another design earns credit if it meets the targets, such as one rate on all pay less an offset for the Canada Pension Plan.

## Part b (2 points)

Explain why the formula satisfies the uniform accrual rule, although it has two rates.

### Explanation

**Sample answer**

- The rates differ by layer of pay, not by year of service. Each year earns 1.17% and 2.05% on the same layers.
- A member with half the service has earned half of the pension for the same final average pay.

## Part c (2 points)

The employer adds that managers should have the right to raise the accrual rate for a favoured employee in any year. Advise.

### Explanation

**Sample answer**

- The plan can't include this. Ontario's Act doesn't allow a plan whose pension formula varies at the employer's discretion.
- An improvement can be made by amending the plan for a defined class of employees.

Source: [Pension Benefits Act](https://www.ontario.ca/laws/statute/90p08) (Ontario), section 14.1.
