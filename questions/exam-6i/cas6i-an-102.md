---
id: "cas6i-an-102"
exam: "Exam 6I"
topic: "Risk-Based Capital"
learning_objective: "Solvency"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Risk-Based+Capital
  - Concepts/Solvency+Assessment
points: 1.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fa43d7e5eff76470da25b09cac0b03b71e21087c84b818fae7eac9ba3bc11e6d
  sources:
    - "IAA, A Global Framework for Insurer Solvency Assessment (2004), ¶6.14, 6.18, sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://www.casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-102.md
---

A supervisor proposes a standardised capital requirement for non-life insurers of 15% of gross written premium plus 20% of booked claim reserves. An insurer has gross written premium of \$400 million and booked reserves of \$500 million.

The insurer then raises its rates by 10% on the same policies, because its prices were too low. It also adds \$40 million to its reserves to be more cautious, with no change in its best estimate of the claims.

## Part a (0.5 points)

Calculate the increase in the capital requirement, in \$ millions.

### Answer

14

### Explanation

Before the changes, the requirement is

$$
0.15(400) + 0.20(500) = 160
$$

After them, premium is 440 and reserves are 540:

$$
0.15(440) + 0.20(540) = 174
$$

The increase is **\$14 million**. A figure of 6 leaves out the reserve change, and 8 leaves out the premium change.

## Part b (1 point)

Evaluate the proposed formula as a risk-based requirement, using the result in part a. Recommend one change to it.

### Explanation

A full-credit answer makes these points:

1. The insurer is safer after both changes, since it charges more for the same policies and holds more against the same claims, but its requirement rises.
2. The premium factor uses price as the exposure measure, so it charges for profit margin as well as for risk.
3. The reserve factor uses the booked reserve, so it penalises a cautious reserving basis. The extra \$40 million is hidden capital that already protects policyholders.
4. A recommendation that addresses one of these.

**Sample answer.** The formula responds to volume and not to risk. The policies and the expected claims haven't changed, and the insurer has more money to pay them, but it must hold \$14 million more. I recommend applying the reserve factor to the best estimate and counting any excess of the booked reserve over it as available capital. The insurer's extra caution would then add to its capital position instead of its requirement. For the premium factor, the exposure could be expected claims in place of gross premium.

Source: IAA, *A Global Framework for Insurer Solvency Assessment* (2004), paragraphs 6.14 and 6.18, which gives both of these side effects.
