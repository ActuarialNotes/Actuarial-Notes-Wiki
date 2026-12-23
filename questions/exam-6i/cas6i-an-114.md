---
id: "cas6i-an-114"
exam: "Exam 6I"
topic: "Expected Reinsurer Deficit"
learning_objective: "International Reinsurance"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Expected+Reinsurer+Deficit
  - Concepts/10-10+Rule
  - Concepts/Risk+Transfer+Testing
points: 1.75
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8339997fb8dd46fe3136749f2048adb148fd67da3b5d9836ce5895b8f94335df
  sources:
    - "Ruhm & Brehm, Risk Transfer Testing of Reinsurance Contracts (Variance 1:1, 2007), pp.11-16, sha256:22459e1588799a2ac9dd8ad1a9ef36b33e54453a97b83f7040b60916c7436da7 — https://www.casact.org/sites/default/files/2021-07/Risk-Transfer-Ruhm-Brehm.pdf"
    - "CAS Research Working Party on Risk Transfer Testing (CAS Forum, Winter 2006), pp.306-308, 331-333, sha256:4498cd5a1d569c2053bbd9a37154049b31b9770dfb58274f827b9e48ad89a41e — https://www.casact.org/sites/default/files/database/forum_06wforum_06w281.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-114.md
---

An actuary at a ceding insurer tests a quota share treaty with a loss ratio cap and reports:

- The premium is paid at inception, there is no ceding commission, and losses are paid four years later.
- Cash flows were discounted at 2.5%, the 4% risk-free rate less a margin for risk.
- The probability of a net loss to the reinsurer is 35%, and the average net loss is 3% of premium.
- Because of the cap, the reinsurer's largest possible net loss is 4% of premium, measured on the same discounted basis.

The actuary concludes that the treaty transfers risk because its expected reinsurer deficit (ERD) is above 1%.

## Part a (0.5 points)

Calculate the ERD from the reported figures, and state whether the treaty would pass the 10-10 rule.

### Explanation

The ERD is ${0.35} \times 3\% = 1.05\%$, just above 1%.

The treaty fails the 10-10 rule. The largest possible loss is 4% of premium, so the chance of a 10% loss is zero.

## Part b (0.5 points)

Explain what is wrong with the discount rate and how correcting it would affect the ERD.

### Explanation

A full-credit answer makes these points:

1. The rate should be the risk-free rate for the maturity of the cash flows. The loss scenarios already include the risk, so a lower risk-adjusted rate counts it twice.
2. Losses are paid after four years and the premium at inception, so at 4% the present value of losses is lower. Net losses become smaller and less frequent, and the ERD falls.
3. At 1.05%, there is almost no room before the ERD goes below 1%. In present value terms, losses fall by a factor of $(1.025/1.04)^4 = 0.944$, or 5.6%, which is more than the largest possible net loss of 4% of premium. At 4%, the reinsurer couldn't have a net loss at all, and the ERD would be zero.

The calculation in the third point isn't needed for full credit. A clear statement that the ERD would fall below the threshold is enough.

## Part c (0.75 points)

Evaluate the conclusion that a treaty with an ERD above 1% transfers enough risk. Include one weakness of the 1% threshold and one condition that would address the effect of the cap.

### Explanation

A full-credit answer makes these points:

1. The 1% threshold isn't an accounting requirement. The Working Party used it as one possible level and called for more research, so a result close to 1% needs judgement about the whole contract.
2. The ERD multiplies frequency by severity, so frequent small losses can pass when no large loss is possible. The cap has removed the tail.
3. A supplementary condition would help, for example that the reinsurer could lose at least 15% or 20% of premium. This treaty would fail it.

**Sample answer.** The conclusion isn't supported. The ERD passes by 0.05 points on a discount rate that overstates the reinsurer's losses, and 1% is a convention and not a rule. The reinsurer can never lose more than 4% of premium. I would require a minimum possible loss of 15% to 20% of premium as well as the ERD test, and this treaty wouldn't meet it.

Sources: Ruhm and Brehm, *Risk Transfer Testing of Reinsurance Contracts* (2007), pages 11 and 12; CAS Research Working Party on Risk Transfer Testing, *Risk Transfer Testing of Reinsurance Contracts: Analysis and Recommendations* (CAS Forum, Winter 2006), section 4.
