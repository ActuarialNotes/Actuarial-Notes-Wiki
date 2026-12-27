---
id: "f3ret-an-006"
exam: "Exam F3RET"
topic: "Risk Limit"
learning_objective: "ERM concept, framework, and process"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Risk+Limit
  - Concepts/Concentration+Risk
  - Concepts/Risk+Monitoring
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:7712230476c732e331ded4c457eabee836ca8672b973eac66a4c5bc56048d691
  sources:
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), sections 4 and 7.3, pp. 7, 21-23; Appendix A, p. 37, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-006.md
---

A pension fund of \$900 million has these limits in its investment policy:

- No more than 4% of the fund in the securities of any one issuer.
- No more than 25% of the fund with any one external manager.

Three managers each report that they are within the limits.

| Holding of issuer X | Amount (\$ millions) |
| --- | ---: |
| Manager 1, shares | 17 |
| Manager 2, bonds | 22 |
| Manager 3 | 0 |

## Part a (1.5 points)

Calculate the utilization of the issuer limit, as a percentage to one decimal place.

### Answer

108.3

### Explanation

The limit is ${}0.04 \times 900 = \$36$ million. The fund holds ${}17 + 22 = \$39$ million, so utilization is ${}39/36 = 108.3\%$. The limit is breached.

Neither manager alone holds more than \$36 million, so each report is correct for its own mandate.

## Part b (2 points)

Suppose issuer X had been at \$34 million in total and rose to \$39 million because its share price climbed. Explain whether this is still a breach, and how the response could differ from a breach caused by a purchase.

### Explanation

It is a breach, because the limit applies to the exposure and not to its cause.

The cause affects the response:

- **A purchase above the limit** means that a control failed. The position is normally cut at once, and the reason is investigated.
- **A rise in price** isn't a failure of control. The policy can allow a set period to come back within the limit, so that the fund isn't forced to sell on a bad day. No more of issuer X is bought in the meantime.

Both are reported, and the policy should say which period and which approval apply.

## Part c (2.5 points)

Recommend two changes to the way the fund monitors this limit.

### Explanation

Points to make:

- Exposures should be added up across managers and across asset classes for each issuer and its related companies.
- An early warning level gives time to act before the limit is reached.
- The person who checks shouldn't be the person who invests.

**Sample answer.** First, the custodian should produce a monthly report of total exposure by issuer group, covering shares, bonds and any derivatives held by all managers. Today each manager sees only part of the exposure, so no one could see the breach. Second, the policy should set a warning level of 80% of the limit, or \$28.8 million. Above it, the managers would need approval before buying more. Staff who don't make investment decisions should prepare the report, and any breach should go to the investment committee with its cause and a date for correcting it.

Source: Actuarial Notes, *Risk Limit*, *Concentration Risk* and *Risk Monitoring*.
