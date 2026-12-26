---
id: "f3ila-an-020"
exam: "Exam F3ILA"
topic: "Risk Capacity"
learning_objective: "ERM concept, framework, and process"
difficulty: hard
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Risk+Capacity
  - Concepts/Liquidity+Risk
answer: "B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:ec0dac1dde5d9454faa00d5f6e06ffec61581563cfef7f1f15188bdf36244a72
  sources:
    - "CIA, Risk Appetite (November 2021), section 5.1, sha256:6385094e6fb8cdc32c39ab9a712e53f46f180ed7abe1249423cf2924ee56119c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35931&fid=16289"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-020.md
---

A life insurer has \$860 million of capital resources and \$600 million of required capital. It must keep the ratio of the two at 100% or more.

In a severe scenario it would lose \$320 million, and policyholders would surrender \$900 million. In milder versions, both amounts fall in the same proportion. To pay surrenders, the insurer could raise cash from:

| Asset | Market value | Loss on a quick sale |
| :--- | ---: | ---: |
| Cash | \$150 million | 0% |
| Government bonds | \$400 million | 5% |
| Corporate bonds | \$300 million | 20% |

Risk capacity is the largest loss that the insurer can take without running out of either capital or cash. Calculate it. Ignore the loss on quick sales when you test capital.

- A) \$222 million
- B) \$260 million
- C) \$274 million
- D) \$320 million

## Explanation

**Capital:** the insurer can lose ${}860 - 600 = \$260$ million.

**Cash:** it can raise ${}150 + 400(0.95) + 300(0.80) = \$770$ million. That covers ${}770/900 = 85.6\%$ of the severe scenario, which corresponds to a loss of ${}0.856(320) = \$274$ million.

The tighter constraint sets the capacity. The answer is **B**, \$260 million.

Source: CIA, *Risk Appetite* practice resource document (November 2021), section 5.1.

**Why not the others**

- **A** — Multiplies the capital limit by the cash percentage. The two constraints are separate, so they aren't combined.
- **C** — The cash constraint alone. The insurer would run out of capital first.
- **D** — The loss in the full scenario, which neither constraint allows.
