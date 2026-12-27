---
id: "f1ret-an-151"
exam: "Exam F1RET"
topic: "Subsidized Benefit"
learning_objective: "Retirement benefits and pension mathematics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Subsidized+Benefit
  - Concepts/Ancillary+Benefit
  - Concepts/Early+Retirement
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:006fe4a682f0a6cb03d46eb280a15c0ecdebcc908e47b8fd47ed7774e8bc754c
  sources:
    - "SOA, Exam RET 301 curated past exam solutions, RETFRC Fall 2022 Q8, pp. 114-117 (equivalent early pension, optional form, level income option), sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "SOA, Exam RET 101 curated past exam solutions, p. 91 (early retirement subsidy compared with actuarial equivalence), sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf"
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, s. 40(1), sha256:62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751 — https://www.ontario.ca/laws/statute/90p08"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-151.md
---

A plan pays an unreduced pension from age 60 to a member who retires from active service. A member who retires before 60 loses 3% for each year before 60. Each such retiree also gets a bridge benefit of \$600 a month to age 65. A member who leaves without retiring gets the earned pension from 65, or its actuarial equivalent earlier.

An active member of 57 has earned \$42,000 a year. At 57, \$1 a year is worth 8.90 if it is paid for life from 65, 17.60 for life from now, and 6.30 from now to 65.

## Part a (3 points)

Calculate the total subsidy if the member retires today.

### Answer

344,232

### Explanation

- Earned pension: ${}42{,}000(8.90) = \$373{,}800$.
- Early pension: ${}42{,}000(1 - 3 \times 0.03) = \$38{,}220$ a year, worth ${}38{,}220(17.60) = \$672{,}672$.
- Bridge: ${}600(12)(6.30) = \$45{,}360$.
- Subsidy: ${}672{,}672 + 45{,}360 - 373{,}800 = \$344{,}232$.

A subsidy of \$298,872 leaves out the bridge. It is an ancillary benefit with no counterpart in the earned pension, so all of its value is a subsidy.

## Part b (2 points)

Calculate the reduction for each year before 60 that would make the early pension at 57 actuarially equivalent, with no bridge. Comment on the result.

### Explanation

The equivalent pension is ${}42{,}000(8.90/17.60) = \$21{,}239$, or 50.6% of the earned pension. The reduction is 49.4%, which is 16.5% for each of the 3 years.

The rate looks harsh because equivalence is measured from 65 and the plan measures from 60. Most of the subsidy is in the five years between 60 and 65, so a small change to the 3% wouldn't remove it.

## Part c (2 points)

The sponsor wants to lower the cost of early retirement for future service. Propose two changes and state one drawback of each.

### Explanation

**Sample answer**

1. *Move the unreduced age for future service from 60 to 62.* It attacks the largest part of the subsidy. The plan then has two reduction formulas for each member, which are harder to explain and administer.
2. *Remove the bridge for future service, for example by prorating it on service before the change.* The saving is easy to state. Members who planned to leave before 65 may delay retirement, which can raise payroll cost.

Other sensible answers include a service condition for the unreduced pension. Its drawback is that it gives members a strong reason to stay until they meet it and then leave. The sponsor can't remove benefits already earned by members who meet the conditions.

Source: Actuarial Notes, *Subsidized Benefit* and *Ancillary Benefit*.
