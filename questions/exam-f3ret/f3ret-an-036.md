---
id: "f3ret-an-036"
exam: "Exam F3RET"
topic: "Risk Capacity"
learning_objective: "ERM concept, framework, and process"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Risk+Capacity
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret2
  content_hash: sha256:28dd03fee324cd4c019f378b866db30fba5470ef33f7e51aa863efdd883c7e05
  sources:
    - "CIA, Risk Appetite practice resource document (November 2021), section 5.1, liquidity requirements, sha256:6385094e6fb8cdc32c39ab9a712e53f46f180ed7abe1249423cf2924ee56119c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35931&fid=16289"
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), section 7.5, liquidity risk of leverage; Appendix A, liquidity, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-036.md
---

A pension fund is 102% funded. It hedges its interest rate risk with swaps that lose \$26 million for each rise of 1 percentage point in rates, and losses must be paid in cash within days. The fund has \$90 million of cash and bonds that can be sold at once. It must also keep enough to pay the next three months of pensions, which exceed contributions by \$4 million a month. Its other assets take at least six months to sell.

## Part a (2 points)

Calculate the largest sudden rise in rates that the fund could pay for, in percentage points to one decimal place.

### Answer

3.0

### Explanation

Pensions need ${}3 \times 4 = \$12$ million, which leaves ${}90 - 12 = \$78$ million for the swaps. The largest rise is ${}78/26 = \mathbf{3.0}$ percentage points.

## Part b (2 points)

The board wants the fund to be able to survive a rise of 4 percentage points. Calculate the extra liquid assets needed, or the reduction in the swaps that would do the same.

### Explanation

- **More liquid assets:** a rise of 4 points costs ${}4 \times 26 = \$104$ million. The fund has \$78 million, so it needs another \$26 million.
- **Fewer swaps:** the loss for each point has to fall to ${}78/4 = \$19.5$ million, which is a cut of ${}6.5/26 = 25\%$.

The first keeps the hedge and gives up some return. The second brings back a quarter of the interest rate risk that the swaps removed.

## Part c (2 points)

A trustee says, "When rates rise, our liabilities fall and we become better funded, so rising rates can't use up our capacity for risk." Respond to the trustee.

### Explanation

Points to make:

- The fund has more than one constraint. Funded status is one, and cash is another.
- A fall in the liabilities is a gain on paper. The payment on the swaps is cash.
- The tightest constraint sets the capacity.

**Sample answer.** The trustee is right about the funded status and has left out the cash. The liabilities fall because pensions decades away are worth less today, and no money comes in when that happens. The swap losses must be paid within days. After a rise of more than 3 points, the fund would have to sell assets at a poor price or close its swaps, and then it would lose the hedge just when prices are worst. For this fund, cash is the tighter constraint, so it sets the capacity.

Source: Actuarial Notes, *Risk Capacity*.
