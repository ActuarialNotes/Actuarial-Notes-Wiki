---
id: "f3pc-an-042"
exam: "Exam F3PC"
topic: "Transition Risk"
learning_objective: "Stress and scenario testing"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Transition+Risk
  - Concepts/Stress+Testing
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:d299246d60996604a8b617f835bfd602ef958bf0687d65255e99d1723f4571a2
  sources:
    - "OSFI, Guideline B-15, Climate Risk Management, climate scenario analysis, sha256:b9be656f0dcb6e56d0be49d31b1dce0ef1941950fdb8db99e37018f33142c838 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/climate-risk-management"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-042.md
---

An insurer owns $\$60$ million of bonds of oil producers. They mature evenly, $\$12$ million at the end of each of the next five years. A stress scenario reprices all such bonds still held by 25%.

## Part a (3 points)

Calculate the loss if the repricing happens today and if it happens just after the second year end, when maturing bonds are not replaced and when they are replaced with similar bonds.

### Explanation

- **Today:** $0.25(60) = \$15$ million in either case.
- **After two years, not replaced:** $60 - 24 = \$36$ million is still held, so the loss is $0.25(36) = \$9$ million.
- **After two years, replaced:** $\$60$ million is still held, so the loss is $\$15$ million.

## Part b (2 points)

The investment manager argues that the short maturities make transition risk unimportant. Evaluate the argument.

### Explanation

Short maturities help only if the insurer **stops reinvesting** in the sector. If it keeps buying, its exposure stays at $\$60$ million and the risk never runs off. The argument also ignores a sudden change. Policy, technology or sentiment can move within months, and the full $\$60$ million is exposed today.

## Part c (3 points)

Describe how the insurer should extend this test into a climate scenario of the kind OSFI's Guideline B-15 expects.

### Explanation

A good answer includes three of these:

- Include **physical risk** as well as transition risk, and how the two interact. A slow transition may mean more severe weather later.
- State the **speed** of the change, for example an orderly path and a sudden one.
- Cover both sides of the balance sheet, including lost premium from the sector, liability claims and other assets such as utilities.
- Use more than one time horizon, since most physical effects build up over decades.
- Set out the assumptions, the data gaps and the limits of the method.
- Feed the results into strategy, risk limits and the ORSA.

Source: OSFI Guideline B-15, climate scenario analysis.
