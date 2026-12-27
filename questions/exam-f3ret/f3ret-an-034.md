---
id: "f3ret-an-034"
exam: "Exam F3RET"
topic: "Risk Capacity"
learning_objective: "ERM concept, framework, and process"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Risk+Capacity
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret2
  content_hash: sha256:9edcb1291526636ff991f1068f9e33e8745f5fe625fedfe6c1481f3b2f57b998
  sources:
    - "CIA, Risk Appetite practice resource document (November 2021), sections 5.1-5.2, sha256:6385094e6fb8cdc32c39ab9a712e53f46f180ed7abe1249423cf2924ee56119c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35931&fid=16289"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-034.md
---

A company sponsors a pension plan with a solvency deficit of \$20 million. The rules that apply require a deficit to be paid off in equal yearly amounts over 5 years. Ignore interest.

- The company can put at most \$30 million a year into the plan. Benefits earned each year use \$12 million of it.
- The company has \$300 million of debt and yearly earnings before interest, tax, depreciation and amortization (EBITDA) of \$110 million. Its bank counts a pension deficit as debt, and total debt can't be more than 3.5 times EBITDA.

In the plan's severe scenario, the current mix of 60% shares and 40% bonds loses \$84 million against the liabilities. The loss is proportional to the share of the fund in shares.

## Part a (3 points)

Calculate the largest loss the plan could suffer before each constraint is reached.

### Explanation

**Contributions.** After the benefits earned each year, ${}30 - 12 = \$18$ million is available for a deficit. Over 5 years it pays off \$90 million. The deficit is already \$20 million, so the plan can lose ${}90 - 20 = \$70$ million.

**Bank debt.** The limit is ${}3.5 \times 110 = \$385$ million. The company has \$300 million of debt, so the deficit can be at most \$85 million, and the plan can lose ${}85 - 20 = \$65$ million.

## Part b (2 points)

Calculate the share of the fund that could be held in shares if the severe loss is to equal the plan's risk capacity. Give a percentage to one decimal place.

### Answer

46.4

### Explanation

The tighter constraint sets the capacity, which is \$65 million. The loss is proportional to the holding in shares, so the holding is ${}60\% \times 65/84 = \mathbf{46.4\%}$.

## Part c (2 points)

The treasurer proposes to set the target at exactly this figure. Critique the proposal.

### Explanation

Points to make:

- Capacity is the most the plan and the sponsor could survive. The appetite should be lower.
- The capacity itself can shrink, because EBITDA and shares can fall in the same recession.
- Being at the target on the day of a loss leaves no room for a scenario worse than the one tested.

**Sample answer.** I would not use capacity as the target. A loss of exactly \$65 million would put the company at its bank limit, with no room for anything else to go wrong. In a recession, EBITDA would probably fall too. If it fell by 10% to \$99 million, the bank limit would be \$346.5 million, and the plan could lose only \$26.5 million. The board should measure capacity in the same severe scenario as the plan's loss, and then choose a target below it.

Source: Actuarial Notes, *Risk Capacity* and *Plan Sponsor Risk*.
