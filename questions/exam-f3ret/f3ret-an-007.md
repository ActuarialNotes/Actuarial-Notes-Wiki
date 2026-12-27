---
id: "f3ret-an-007"
exam: "Exam F3RET"
topic: "Risk Limit"
learning_objective: "ERM concept, framework, and process"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Risk+Limit
  - Concepts/Risk+Tolerance
  - Concepts/Risk+Appetite
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:77cdba1d3668b667d4c341412f43b4df8ef13fbb6846677f6fc8c31b863785d3
  sources:
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), sections 4 and 7.3, pp. 7, 21-23, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-007.md
---

A plan has liabilities of \$800 million with a duration of 14. The board's tolerance is that the plan's surplus should fall by no more than 8% of liabilities, or \$64 million, in a 1-in-20 year.

The actuary uses these 1-in-20 losses and treats them as uncorrelated:

- A 1 percentage point fall in interest rates. Bonds and swaps hedge 60% of the liability's sensitivity to rates.
- A 20% fall in shares. The plan holds \$300 million of shares.

Total assets are \$760 million. Use duration alone for the effect of rates.

## Part a (2 points)

Calculate the 1-in-20 loss of surplus from both risks together, in \$ millions to one decimal place.

### Answer

74.9

### Explanation

- Interest rates: ${}800 \times 14 \times 1\% \times (1 - 0.60) = 44.8$
- Shares: ${}300 \times 20\% = 60.0$

With no correlation, the losses combine as $\sqrt{44.8^2 + 60.0^2} = \mathbf{74.9}$. The plan is outside its tolerance of 64.

## Part b (2 points)

The board raises the interest rate hedge to 70%. Calculate the largest amount of shares that keeps the plan within its tolerance, in dollars and as a percentage of assets.

### Explanation

The interest rate loss becomes ${}800 \times 14 \times 1\% \times 0.30 = 33.6$. The room left for shares is

$$\sqrt{64^2 - 33.6^2} = 54.5$$

The largest holding is ${}54.5/0.20 = \$272$ million, which is ${}272/760 = 35.8\%$ of assets.

## Part c (3 points)

Turn these results into limits that the investment manager can follow. Explain how the limits differ from the tolerance and from the board's risk appetite.

### Explanation

Points to make:

- The appetite says which risks the board wants and why. The tolerance puts one number on the whole plan. A limit is something one manager can check each day.
- The manager controls the holdings, not the plan's surplus.
- A limit is set inside the calculated maximum, because the model is approximate and markets move.

**Sample answer.** The appetite could say that the plan accepts share risk because it expects to be paid for it, and avoids interest rate risk because it doesn't. The tolerance is the \$64 million. I would give the manager two limits: shares of no more than 34% of assets, and an interest rate hedge between 68% and 75% of the liability's sensitivity. The share limit is below the calculated 35.8% to leave room for error. The two losses may also be correlated in a crisis, when shares and yields can fall together, and then they would add to more than the formula shows. Both limits have to hold together, because the share limit was calculated with the higher hedge in place.

Source: Actuarial Notes, *Risk Limit*, *Risk Tolerance* and *Risk Appetite*.
