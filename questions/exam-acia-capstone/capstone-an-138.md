---
id: "capstone-an-138"
exam: "Exam ACIA-CAPSTONE"
topic: "Liability Insurance"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Liability+Insurance
  - Concepts/Unpaid+Claims
points: 6
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:6b639465a106e1014289a3f6c6b371bd4a1110720bd90de916dab9021f0c9819
  sources:
    - "Actuarial Community, Loss Data Analytics, claim delays, sha256:040c5904f5d17dccd17772da19b8d45cf2a23fbec75661549d5168e6e611e939 — https://openacttexts.github.io/Loss-Data-Analytics/ChapLossReserves.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-138.md
---

An insurer has sold only home property insurance. It plans to add liability insurance for small businesses, and proposes to set reserves for the new line at the case estimates on reported claims, as it does for property.

## Part a (3 points)

Explain why this is likely to leave the reserves too low.

### Explanation

**Sample answer**

- Someone else is injured in a liability claim, and it can take months or years for that person to make a claim. Many claims from the year won't have been reported at the year-end, and case estimates have nothing for them.
- Reported claims often cost more than first estimated, as injuries turn out worse or cases go to court.
- Payments come later, so there is more time for the cost of settlements to rise with inflation.
- Property claims are reported and settled quickly, so case estimates come close to the full amount for them.

## Part b (3 points)

The insurer has no liability claims of its own to analyze. Recommend how it should estimate ultimate claims in the first few years.

### Explanation

**Sample answer**

- Use an expected loss ratio at first, based on the pricing assumptions, industry data for similar businesses or a reinsurer's experience. Multiply it by earned premium.
- Move to a method such as Bornhuetter-Ferguson as claims come in. It uses the expected amount for claims not yet reported and actual experience for the rest.
- Don't rely on a chain ladder method yet. With few claims and no history, its development factors would be unreliable.
- Watch for differences between the industry data and the insurer's own limits, types of business and claims handling, and hold a margin while the estimate is uncertain.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapLossReserves.html), chapter on loss reserves, for claim delays. The recommendations are the solution's own.
