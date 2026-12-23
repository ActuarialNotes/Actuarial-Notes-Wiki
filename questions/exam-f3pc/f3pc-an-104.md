---
id: "f3pc-an-104"
exam: "Exam F3PC"
topic: "Risk Profile"
learning_objective: "ERM concept, framework, and process"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Risk+Profile
  - Concepts/Risk+Diversification
  - Concepts/Risk+Appetite
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:818eb43eace08cb7ce62c39fa780da51048ad214013a475ffa1814a9e65704b8
  sources:
    - "FSB, Principles for an Effective Risk Appetite Framework (Nov 2013), p. 3 (risk profile), sha256:618d59232ee9734ffad3a414e2873997f1fcc6b6b6b58f57ecb8b7e90e0443d5 — https://www.fsb.org/uploads/r_131118.pdf"
    - "IAA, A Global Framework for Insurer Solvency Assessment (2004), PDF p. 48 (aggregation with correlations), sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-104.md
---

A Canadian P&C insurer has \$1,200 million of capital. Its board has described the risk profile it wants:

- **Total risk:** the loss in a 1-in-200-year event is to be no more than 15% of capital.
- **Mix of risk:** insurance risk is to be at least 50%, and market risk no more than 25%, of the sum of the stand-alone amounts below.

The insurer is about to buy a commercial property portfolio. Its 1-in-200-year losses, one risk at a time and in \$ millions, are:

| Risk | Today | After the purchase |
| --- | ---: | ---: |
| Market | 90 | 90 |
| Insurance | 100 | 140 |
| Credit | 20 | 20 |
| Operational | 25 | 35 |

Total risk is found with a correlation of 25% between every pair of risks. Assume that capital does not change.

Management proposes one of two actions to go with the purchase:

- **Action A:** sell equities, which cuts market risk to \$45 million.
- **Action B:** buy a quota share, which cuts insurance risk to \$95 million and raises credit risk to \$40 million.

## Part a (2.5 points)

Compare the insurer's risk profile today, and after the purchase with neither action, with the profile the board wants.

### Explanation

The board's limit on total risk is ${}0.15 \times 1{,}200 =$ \$180 million.

Today:

$$\sqrt{90^2 + 100^2 + 20^2 + 25^2 + 2(0.25)(90 \times 100 + 90 \times 20 + 90 \times 25 + 100 \times 20 + 100 \times 25 + 20 \times 25)} = 167.8$$

The other totals are found in the same way.

| Test | Wanted | Today | After the purchase |
| --- | ---: | ---: | ---: |
| Total risk (\$ millions) | 180 or less | 167.8 | **205.7** |
| Insurance risk, share of the sum | 50% or more | ${}100/235 =$ **42.6%** | ${}140/285 =$ **49.1%** |
| Market risk, share of the sum | 25% or less | ${}90/235 =$ **38.3%** | ${}90/285 =$ **31.6%** |

- Today the total is acceptable, but the insurer holds too much market risk and too little insurance risk.
- The purchase moves the mix towards what the board wants, but not far enough. It also takes the total past the limit.

## Part b (2.5 points)

Calculate the profile under each action, and recommend one.

### Explanation

| Test | Wanted | Action A | Action B |
| --- | ---: | ---: | ---: |
| Total risk (\$ millions) | 180 or less | 178.4 | 178.5 |
| Insurance risk, share of the sum | 50% or more | ${}140/240 =$ 58.3% | ${}95/260 =$ **36.5%** |
| Market risk, share of the sum | 25% or less | ${}45/240 =$ 18.8% | ${}90/260 =$ **34.6%** |

Recommend **Action A**. The two actions bring the total down by almost the same amount, and both leave it just inside the limit. Only Action A gives the mix the board wants. Action B cedes the insurance risk that the board wants to hold, keeps the market risk it wants less of, and adds credit risk to the reinsurer.

## Part c (2 points)

State two cautions you would give the board about relying on Action A, and what you would do about each.

### Explanation

Any two, each with a response:

- The margin is only \$1.6 million. A small rise in any of the four amounts would pass the limit, so agree in advance what the insurer will do if that happens.
- The result depends on the 25% correlations, which may be too low in a severe event. Test the total with higher correlations.
- A risk profile is an assessment at one point in time. The equities must be sold when the purchase closes or before it, and the profile must be recalculated afterwards.
- Selling equities lowers expected investment income. Check that the business plan still meets its return target.

A risk profile is a point-in-time assessment of exposures, before and after mitigation, aggregated within and across risk categories (Financial Stability Board, *Principles for an Effective Risk Appetite Framework*, 2013, page 3).
