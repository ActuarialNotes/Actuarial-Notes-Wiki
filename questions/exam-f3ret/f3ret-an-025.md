---
id: "f3ret-an-025"
exam: "Exam F3RET"
topic: "Operational Risk"
learning_objective: "Risk categories and risk identification"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Operational+Risk
  - Concepts/Risk+Mitigation
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:9427929d23b910a3a35276b7fbc98d2d8f71c1c260f5abc96621ac8ad6bd80ac
  sources:
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), section 5.3, p. 10; Appendix A, pp. 38-39, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-025.md
---

A pension administrator finds that it keeps paying some pensioners after they die, because it learns of the deaths late. About 12 deaths a year are missed for 14 months on average. The average pension is \$1,900 a month, and 45% of the overpayments are recovered.

A monthly check against a death registry would cost \$60,000 a year and would cut the delay to 2 months.

## Part a (1.5 points)

Calculate the expected yearly loss today, after recoveries, in dollars.

### Answer

175560

### Explanation

$$12 \times 14 \times 1{,}900 = \$319{,}200$$

After recovering 45%, the loss is ${}0.55 \times 319{,}200 = \mathbf{\$175{,}560}$.

## Part b (2 points)

Calculate the yearly net benefit of the monthly check. Assume the recovery rate doesn't change.

### Explanation

With a delay of 2 months, the overpayments are ${}12 \times 2 \times 1{,}900 = \$45{,}600$ and the loss after recoveries is \$25,080.

| | Today | With the check |
| --- | ---: | ---: |
| Loss after recoveries | \$175,560 | \$25,080 |
| Cost of the check | \$0 | \$60,000 |
| **Total** | **\$175,560** | **\$85,080** |

The net benefit is **\$90,480 a year**. It is likely to be higher, because overpayments found early are easier to recover.

## Part c (2.5 points)

Classify the check among the general responses to risk: avoid, reduce, transfer or accept. Then describe one risk that the check itself creates, and how to deal with it.

### Explanation

Points to make:

- The check reduces the size of each loss. It doesn't stop members from dying unreported, and the remaining \$25,080 is accepted.
- Sending members' data to an outside registry creates a privacy risk.
- A false match could stop a living member's pension.

**Sample answer.** The check is a reduction, and the administrator accepts the loss that is left. It creates a new risk that a living pensioner is matched to someone else's death record and isn't paid. That would harm the member far more than an overpayment harms the plan. I would require two matching items, such as the full name and the date of birth, before a file is flagged. Staff would then try to reach the member or the family before a payment is stopped. The members' data should be sent in a protected form, under a contract that limits its use.

Source: Actuarial Notes, *Operational Risk* and *Risk Mitigation*.
