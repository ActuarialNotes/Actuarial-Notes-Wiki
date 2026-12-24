---
id: "f1ret-an-156"
exam: "Exam F1RET"
topic: "Jointly Sponsored Pension Plan"
learning_objective: "Retirement benefits and pension mathematics"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Jointly+Sponsored+Pension+Plan
  - Concepts/Plan+Sponsor
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:d78afb817dbddeec41d8ada634078632b96052d560b9d224f74ac96daa1e2dfe
  sources:
    - "Ontario Regulation 909 under the Pension Benefits Act, s. 3.1, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-156.md
---

Two jointly sponsored pension plans each split contributions equally. Each lost 8% on its assets, compared with what its actuary expected. A loss is paid off by 10 equal annual payments, the first one now, at 5.5%.

| | Plan Y | Plan M |
| :--- | ---: | ---: |
| Assets before the loss (\$ millions) | 900 | 6,000 |
| Payroll (\$ millions) | 600 | 1,000 |
| Pensioners for each 100 contributing members | 30 | 125 |

## Part a (2 points)

Calculate the increase in each plan's member contribution rate, in percentage points to two decimal places.

### Answer

Plan Y 0.75; Plan M 3.02

### Explanation

The annuity-due is ${}7.9522$, and members pay half.

- Plan Y: loss ${}0.08(900) = \$72$ million; payment ${}72/7.9522 = \$9.05$ million; members pay ${}9.05/600/2 = 0.75\%$ of pay.
- Plan M: loss ${}0.08(6{,}000) = \$480$ million; payment \$60.36 million; members pay ${}60.36/1{,}000/2 = 3.02\%$ of pay.

## Part b (2 points)

Explain why the same percentage loss has such a different effect.

### Explanation

The effect depends on assets compared with payroll: 1.5 times in Plan Y and 6 times in Plan M. Plan M is mature. Much of its fund backs pensioners, who no longer contribute, so a loss on their assets is paid by a smaller group of working members and their employers. The increase is four times as large, the same as the ratio of 6 to 1.5.

## Part c (3 points)

Plan M's joint committee is offered two responses for the future. One is to hold fewer shares. The other is to make cost-of-living increases on benefits earned from now on depend on the plan's funded level. Recommend one or a combination, and justify your answer from the position of both sponsors and of members at different ages.

### Explanation

Points to make:

- Fewer shares lowers the size of future losses but also the expected return, which raises the normal cost now.
- Conditional increases spread risk to pensioners as well as contributors, but only for service from now on. The relief builds up slowly.
- Accrued benefits can't be reduced while the plan continues.
- Older members gain most from lower risk, and younger members carry most of the conditional benefit.

**Sample answer.** I would combine them. The plan's assets are six times its payroll, so the contribution rate is already too sensitive, and conditional increases won't help for many years. I would start by moving part of the assets that back current pensioners to bonds, accepting a somewhat higher normal cost shared by both sides. I would add conditional increases for future service, with a written rule for when they are cut and restored. That way a loss after 20 years doesn't fall only on those who are working. The youngest members bear most of the change, so they should see how it lowers the contribution increases they would otherwise face.

A recommendation of one response alone can earn full credit if it deals with the plan's maturity and with fairness between ages.

Source: Actuarial Notes, *Jointly Sponsored Pension Plan*; Ontario [Regulation 909](https://www.ontario.ca/laws/regulation/900909), section 3.1.
