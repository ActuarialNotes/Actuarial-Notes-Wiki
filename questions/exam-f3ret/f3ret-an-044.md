---
id: "f3ret-an-044"
exam: "Exam F3RET"
topic: "Risk Profile"
learning_objective: "ERM concept, framework, and process"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Risk+Profile
  - Concepts/Risk+Tolerance
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret2
  content_hash: sha256:9ba797566cae25c6b1ccb0d3774021037600e19819bdff710e9da12d9a20feb1
  sources:
    - "CIA, Risk Appetite practice resource document (November 2021), sections 5.1-5.2, sha256:6385094e6fb8cdc32c39ab9a712e53f46f180ed7abe1249423cf2924ee56119c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35931&fid=16289"
    - "IAA, Note on Enterprise Risk Management for Capital and Solvency Purposes, emerging risks and risk tolerance, PDF pp. 41-42, 59-60, sha256:df5d8adc95bf28ef134f5356304d72cf90a5822d1462b269e1d1722d63127e20 — https://actuaries.org/app/uploads/2025/04/Note_on_ERM.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-044.md
---

A pension plan measures how far each risk could lower its funded ratio in a 1-in-20 bad year. Treat the three risks as independent, so that the total is the square root of the sum of the squares.

| Risk | Fall in the funded ratio (points) |
| --- | ---: |
| Interest rates | 8 |
| Shares | 7 |
| Longevity | 2 |

The board's tolerance is a total fall of 8 points.

## Part a (2 points)

Calculate the plan's total risk, in points to one decimal place.

### Answer

10.8

### Explanation

$$\sqrt{8^2 + 7^2 + 2^2} = \sqrt{117} = \mathbf{10.8}$$

The profile is outside the tolerance. The simple sum of 17 would overstate the total, because the three bad results are unlikely to come together.

## Part b (2.5 points)

Three changes are possible:

(i) Hedge interest rates, so that the first figure falls to 3

(ii) Sell shares, so that the second figure falls to 3

(iii) Buy annuities, so that the third figure falls to 0

Calculate the total risk after each change on its own, and state which of them meet the tolerance.

### Explanation

| Change | Calculation | Total |
| --- | --- | ---: |
| (i) Hedge rates | $\sqrt{9 + 49 + 4}$ | 7.9 |
| (ii) Sell shares | $\sqrt{64 + 9 + 4}$ | 8.8 |
| (iii) Buy annuities | $\sqrt{64 + 49}$ | 10.6 |

Only the interest rate hedge meets the tolerance. Removing longevity risk completely lowers the total by just 0.2, because the smallest figure adds very little once it is squared.

## Part c (2.5 points)

Describe the desired risk profile you would recommend to the board. Justify it by what the plan is paid for taking each risk.

### Explanation

Points to make:

- Shares are expected to earn more than bonds over time. The plan is generally not paid for interest rate risk that it leaves open.
- A desired profile says which risks to keep and which to reduce, as well as the total.
- The treatment of longevity depends on price, and the hedge brings risks of its own.

**Sample answer.** I would keep the shares and hedge the interest rates. The total becomes 7.9 points, inside the tolerance, and the plan still holds the risk that is expected to pay a return. Selling shares would give up that return, and the plan would still be over the limit. Longevity risk is small now, and annuities would hardly change the total, so I would wait until the plan is closer to winding up or the price is attractive. The 7.9 leaves almost no margin, so the board should also ask for a slightly smaller holding of shares. The hedge needs cash for collateral, and that belongs in the new profile as a liquidity risk.

Source: Actuarial Notes, *Risk Profile* and *Risk Tolerance*.
