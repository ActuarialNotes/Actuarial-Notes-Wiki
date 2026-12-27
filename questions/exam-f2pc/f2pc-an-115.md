---
id: "f2pc-an-115"
exam: "Exam F2PC"
topic: "Latent Liability"
learning_objective: "Estimation of unpaid claims – advanced topics"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Latent+Liability
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:ff08e6607f243b21923ec82f9c4e1f2278819732be1c4464264d45c175e6d9d8
  sources:
    - "Marshall, Collings, Hodson & O'Dowd, A Framework for Assessing Risk Margins, pp. 37 and 41, sha256:534ad0edf3b2294d2d1421b1d17df1fc0837f1fe3a4e430db347a6abbcc8c774 — https://www.casact.org/sites/default/files/2021-03/7_Marshall_et_al.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-115.md
---

A Canadian insurer wrote occurrence-based general liability policies for insulation contractors from 2005 to 2015. In 2025, a medical journal links a spray used by those contractors to lung disease that appears 15 or more years after exposure. The insurer has received no claims.

The actuary's usual estimate for these accident years, from a reported claims triangle, is zero. With help from the underwriters, she sets up three scenarios.

| Scenario | Probability | Ultimate cost |
| --- | ---: | ---: |
| No successful claims | 96% | \$0 |
| Claims from workers with heavy exposure only | 3% | \$20 million |
| Claims from workers and building occupants | 1% | \$150 million |

## Part a (1.5 points)

Explain why the triangle gives an estimate of zero, and why that doesn't show there is nothing to pay.

### Explanation

**Sample answer.** A development method multiplies reported claims by a factor based on past patterns. The reported claims are zero, so the result is zero, whatever the factor. The past patterns also contain no disease of this kind.

The policies are occurrence-based, so they respond to injuries that happened during their terms, even if the claim is made decades later. The exposure from 2005 to 2015 already exists. Claims may follow once illness appears, a medical link is accepted and the first lawsuits succeed.

## Part b (2 points)

Calculate the expected cost, and the 75th and 99.5th percentiles of this cost alone. Explain what the results mean for a risk margin set at the 75th percentile and for a capital model.

### Explanation

- Expected cost: ${}0.03 \times 20 + 0.01 \times 150 =$ **\$2.1 million**.
- 75th percentile: **\$0**, since there is a 96% chance of no cost.
- 99.5th percentile: **\$150 million**, since the largest scenario has a probability of 1%.

The latent risk barely affects a margin set at the 75th percentile, because the event is much less likely than 25%. It does matter for capital, where results at the extreme percentiles decide the amount. It also belongs in the mean, since an estimate of expected cash flows includes unlikely outcomes at their probabilities.

Marshall, Collings, Hodson and O'Dowd make the same point about latent claims and the 75th percentile (*A Framework for Assessing Risk Margins*, p. 37).

## Part c (1.5 points)

Name two sources of information that could improve the scenarios, and describe one limitation the actuary should disclose.

### Explanation

Two sources, such as:

- the insurer's own underwriters, on which contractors were insured, with what limits and exclusions
- casualty reinsurers, who deal with many insurers around the world and often hear of latent sources early
- medical and legal experts, on the strength of the link and the likely course of litigation
- the history of earlier latent claims, such as asbestos, for the speed and size of development

**Limitation.** The probabilities and costs are judgments with no claims data behind them. A small change in the 1% has a large effect: at 2%, with the first scenario reduced to 95%, the expected cost rises to \$3.6 million. The actuary should disclose the scenarios and show this sensitivity. Marshall and his co-authors note that latent claim risk is among the hardest risks to quantify and relies heavily on judgment (p. 41).
