---
id: "f2pc-an-103"
exam: "Exam F2PC"
topic: "Machine Learning"
learning_objective: "Estimation of unpaid claims – advanced topics"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Machine+Learning
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:41a145fd86d6a254f4fe9033e684191439f6dd07a1e00a55e57964b40b24a5b7
  sources:
    - "Taylor, Loss Reserving Models: Granular and Machine Learning Forms (Risks 7(3) 82, 2019), pp. 10 and 13-15, sha256:8d7e799286ab940cff7acf8645f110ea77e0da148b4b4c3636418751077c89f6 — https://www.mdpi.com/2227-9091/7/3/82/pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-103.md
---

A Canadian insurer wants to use a model to set case reserves for new bodily injury claims. The team tests a generalized linear model (GLM) and a neural network on 5,000 settled claims that neither model was trained on.

| Injury group | Claims | Actual average cost | GLM average prediction | Neural network average prediction |
| --- | ---: | ---: | ---: | ---: |
| Minor | 4,500 | \$4,000 | \$4,300 | \$4,600 |
| Serious | 450 | \$30,000 | \$28,000 | \$36,000 |
| Catastrophic | 50 | \$420,000 | \$390,000 | \$310,000 |

The project team recommends the neural network because its total is closer to the actual total.

## Part a (2 points)

Calculate each model's percentage error in total and by injury group.

### Explanation

| Injury group | Actual | GLM | GLM error | Neural network | Network error |
| --- | ---: | ---: | ---: | ---: | ---: |
| Minor | \$18.00M | \$19.35M | **+7.5%** | \$20.70M | **+15.0%** |
| Serious | \$13.50M | \$12.60M | **-6.7%** | \$16.20M | **+20.0%** |
| Catastrophic | \$21.00M | \$19.50M | **-7.1%** | \$15.50M | **-26.2%** |
| **Total** | \$52.50M | \$51.45M | **-2.0%** | \$52.40M | **-0.2%** |

## Part b (1.5 points)

Evaluate the team's recommendation for setting case reserves.

### Explanation

**Sample answer.** The recommendation shouldn't be accepted for this use. The network's total is accurate only because its errors cancel. It overstates minor and serious claims by 15% and 20%, and it understates catastrophic claims by 26%.

A case reserve is set for one claim, so the errors don't cancel. A new catastrophic claim would be reserved about \$110,000 too low on average, and claims staff would find out only as costs emerged. The GLM is within 8% in every group, so it is the better of the two for case reserves.

The total would matter more if the only purpose were the unpaid claims of the whole portfolio. Even then the network would drift as soon as the mix of injuries changed.

## Part c (1.5 points)

The team offers to fix the network by raising its catastrophic predictions by 35%. Give one concern with this, and describe one better way to handle catastrophic claims.

### Explanation

**Concern.** The adjustment is a patch on a model whose workings aren't visible. The team doesn't know why the group is understated, so it can't say whether 35% will be right for claims with other features or from later years. It also rests on only 50 claims. Taylor (2019, *Risks* 7(3), 82, p. 15) notes that a machine-learning model that fits one group of claims badly can't easily be corrected for that group alone.

**A better way.** One of these:

- Set catastrophic case reserves by expert review of the injury, care plan and income loss, and use the model for the other groups.
- Fit a separate, simpler model to catastrophic claims, with more years of data or industry data.
- Retrain the network with a training objective that gives large claims more weight, and test it again on claims it hasn't seen.
