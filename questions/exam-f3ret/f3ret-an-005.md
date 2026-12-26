---
id: "f3ret-an-005"
exam: "Exam F3RET"
topic: "Concentration Risk"
learning_objective: "Risk categories and risk identification"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Concentration+Risk
  - Concepts/Plan+Sponsor
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:3c178c61448077625b12d0f4269473d58d6d429e12ef4a5d3eb264b16a806ed2
  sources:
    - "Huang & Lalani, Corporate Pension Risk Management and Corporate Finance (SOA, 2015), pp. 3-16, sha256:a65dd876e022aa509512ea026b66de0f4423835b23a6056f346594ddbc32ddf7 — https://www.soa.org/globalassets/assets/files/research/projects/research-2015-corporate-pension-risk-management.pdf"
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, pp. 37 and 39, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-005.md
---

An oil producer sponsors a defined benefit plan with assets of \$600 million and liabilities of \$640 million. The fund holds 60% in shares and 40% in bonds. Energy companies are 30% of the share portfolio, because the investment committee knows the industry well.

In a scenario, the oil price falls sharply. Energy shares lose 45%, other shares lose 10% and bonds gain 2%. The liabilities don't change.

## Part a (2 points)

Calculate the plan's deficit after the scenario, in \$ millions.

### Answer

109

### Explanation

| Holding | Value | Change |
| --- | ---: | ---: |
| Energy shares | 108 | -48.6 |
| Other shares | 252 | -25.2 |
| Bonds | 240 | +4.8 |
| **Total** | **600** | **-69.0** |

The assets fall to 531, so the deficit rises from 40 to ${}640 - 531 = 109$.

## Part b (1.5 points)

Calculate the deficit if energy had been 10% of the share portfolio.

### Explanation

Energy shares would be 36 and other shares 324. The change is $-36(0.45) - 324(0.10) + 240(0.02) = -43.8$, so the deficit is ${}40 + 43.8 = \$83.8$ million. The smaller holding saves \$25.2 million.

## Part c (2.5 points)

The committee replies that \$25 million is acceptable in a rare scenario. Critique this reply from the position of the plan's members, and recommend a course of action.

### Explanation

Points to make:

- The scenario that opens the deficit also cuts the sponsor's cash flow, so the plan's need and the sponsor's ability to pay move in opposite directions.
- The members rely on both the fund and the sponsor. Their jobs may be at risk in the same scenario.
- Knowing the industry isn't an information advantage that a prudent administrator can assume.

**Sample answer.** The reply looks at the fund alone. The sponsor stands behind the deficit, and an oil price collapse is when it's least able to pay. The loss therefore matters more than the same loss from another cause. The members would face a larger deficit, a weaker sponsor and possible layoffs together. I would cut energy shares to no more than their weight in the market index and consider going below it, because the plan already depends on the industry through its sponsor. I would add a limit for the sponsor's industry to the investment policy, and test this scenario each year with the sponsor's contributions reduced.

Source: Actuarial Notes, *Concentration Risk* and *Plan Sponsor*.
