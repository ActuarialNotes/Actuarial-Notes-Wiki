---
id: "f3ret-an-030"
exam: "Exam F3RET"
topic: "ALM Risk"
learning_objective: "Risk categories and risk identification"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/ALM+Risk
  - Concepts/Risk+Mitigation
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:3bf017aa1f454147012bbc42643e380105655b3488e34fbc2dddc1079286ea2a
  sources:
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), section 7.3, pp. 21-23, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-030.md
---

A pension plan has liabilities of \$900 million with a duration of 15. Its assets are \$850 million, of which \$500 million is in bonds with a duration of 8. Treat the other assets as having no sensitivity to interest rates, and use duration alone.

## Part a (2 points)

Calculate the change in the plan's surplus if interest rates fall by 0.5 percentage points, in \$ millions.

### Answer

-47.5

### Explanation

- Liabilities rise by ${}900 \times 15 \times 0.005 = 67.5$.
- Bonds rise by ${}500 \times 8 \times 0.005 = 20.0$.

The surplus changes by ${}20.0 - 67.5 = \mathbf{-47.5}$.

## Part b (2 points)

The plan wants to hedge 70% of the liabilities' sensitivity to rates without selling any assets. It will add an interest rate swap that behaves like a bond with a duration of 16. Calculate the size of the swap.

### Explanation

The liabilities' sensitivity is ${}900 \times 15 = 13{,}500$, and 70% of it is 9,450. The bonds provide ${}500 \times 8 = 4{,}000$, so the swap must provide 5,450. Its size is ${}5{,}450/16 = \$341$ million.

The bonds alone hedge ${}4{,}000/13{,}500 = 30\%$.

## Part c (3 points)

Rates rise by 1 percentage point soon after the swap is added. Calculate the loss on the swap. Explain why this could be a problem, although the plan's surplus improves, and recommend a safeguard.

### Explanation

The swap loses ${}5{,}450 \times 0.01 = \$54.5$ million.

Points to make:

- The liabilities fall by 135 and the bonds by 40, so the surplus rises by ${}135 - 40 - 54.5 = \$40.5$ million.
- The gain on the liabilities brings no cash. The loss on the swap must be covered with cash or collateral, often within days.
- Many plans with the same hedge may sell bonds together, which pushes prices down further.

**Sample answer.** The plan is better funded and short of cash. If it holds too few liquid assets, it would have to sell shares or bonds in a falling market, or close the swap and lose the hedge. The plan should set aside enough cash and government bonds to cover a rise in rates of at least 2 percentage points, which is \$109 million here. It should agree in advance which assets would be sold to refill the pool, and in what order. If the plan can't hold that much, it should use a smaller swap or replace short bonds with longer ones, which need no collateral.

Source: Actuarial Notes, *ALM Risk* and *Risk Mitigation*.
