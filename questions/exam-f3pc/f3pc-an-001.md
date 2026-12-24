---
id: "f3pc-an-001"
exam: "Exam F3PC"
topic: "Risk Tolerance"
learning_objective: "ERM concept, framework, and process"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Risk+Tolerance
  - Concepts/Risk+Appetite
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:b4edc716e7fbb4ae44701a808a0415274a6c4a3ae2dfd0ff85b08a5341ba32fe
  sources:
    - "CIA, Risk Appetite practice resource document (Nov 2021), section 5.2, pp. 12-13, sha256:6385094e6fb8cdc32c39ab9a712e53f46f180ed7abe1249423cf2924ee56119c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35931&fid=16289"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-001.md
---

A P&C insurer has $\$600$ million of capital. Its risk tolerance is at most a 1% chance of losing more than 25% of its capital in one year. Annual results are normally distributed, and $z_{0.99} = 2.326$.

| Plan | Mean result ($\$$ millions) | Standard deviation ($\$$ millions) |
| :--- | ---: | ---: |
| Current business | 30 | 70 |
| After an acquisition | 45 | 90 |

## Part a (3 points)

Determine whether each plan is within the tolerance.

### Explanation

The tolerance allows a loss of $0.25(600) = \$150$ million with a 1% chance of a larger one. The loss exceeded with 1% probability is $2.326\sigma - \mu$.

- **Current business:** $2.326(70) - 30 = \$132.8$ million. This is within the tolerance, with $\$17.2$ million to spare.
- **After the acquisition:** $2.326(90) - 45 = \$164.3$ million. This is $\$14.3$ million outside the tolerance.

The mean result is a gain, so it is subtracted. Leaving it out gives $\$209.3$ million, which overstates the loss.

## Part b (2 points)

The insurer could buy a quota share that reduces the mean result and the standard deviation after the acquisition by the same percentage. Calculate the smallest percentage that brings it within the tolerance.

### Explanation

If the insurer keeps a share $k$, both the mean and the standard deviation are multiplied by $k$, so the 1% loss is $164.3k$.

$$164.3k \le 150 \quad\Rightarrow\quad k \le 0.913$$

The insurer must cede at least about **8.7%** of the business (8.7% to 8.8%, depending on rounding).

## Part c (2 points)

The chief executive suggests raising the tolerance to 35% of capital, because the insurer could survive a loss of that size. Explain why this confuses two ideas, and state who must approve the change.

### Explanation

- The largest loss the insurer could survive is its **risk capacity**. A **risk tolerance** is the most it is willing and able to accept, and it is set inside capacity.
- With a tolerance equal to capacity, a breach would leave no capital or time to act. A tolerance is useful because it is crossed before the insurer is in danger.
- The tolerance follows from the risk appetite, so it should change when the appetite has changed, and not to make one deal fit.
- The board approves the risk appetite and tolerance. The tolerance is not to be crossed without its approval beforehand.

Source: CIA, *Risk Appetite* practice resource document (November 2021), section 5.2.
