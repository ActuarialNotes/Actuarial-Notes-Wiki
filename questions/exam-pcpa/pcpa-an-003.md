---
id: "pcpa-an-003"
exam: "Exam PCPA"
topic: "Business Strategy"
learning_objective: "Model Interpretation and Presentation"
difficulty: medium
type: multiple-select
bloom: apply
wiki_link:
  - Concepts/Business+Strategy
  - Concepts/Loss+Ratio
  - Concepts/Permissible+Loss+Ratio
answer: "B, D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:72f06d66aca0a034ece30562138d3f83b419d3e769fb3ca592713bbcc8bb285a
  sources:
    - "Werner & Modlin, Basic Ratemaking (CAS), ch.1 Loss Ratio, PDF p.21 (losses / premium = pure premium / average premium), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pcpa/pcpa-an-003.md
---

A personal lines insurer can't change its rates this year. Its business goal is to grow only in segments expected to run at or below its target loss ratio of 65% at current rates. A validated pure premium model gives these results for next year's policies:

| Segment | Average premium | Expected losses per policy |
| :--- | ---: | ---: |
| 1 | 800 | 560 |
| 2 | 1,500 | 900 |
| 3 | 600 | 420 |
| 4 | 1,100 | 682 |
| 5 | 2,000 | 1,340 |

In which segments should the insurer try to grow?

Select every option that applies.

- A) Segment 1
- B) Segment 2
- C) Segment 3
- D) Segment 4
- E) Segment 5

## Explanation
The model's output becomes a business decision once it is set against the premium being charged. Each segment's expected loss ratio is its expected losses divided by its premium:

| Segment | Expected loss ratio | At or below 65% |
| :--- | ---: | :--- |
| 1 | 560 / 800 = 70% | No |
| 2 | 900 / 1,500 = 60% | Yes |
| 3 | 420 / 600 = 70% | No |
| 4 | 682 / 1,100 = 62% | Yes |
| 5 | 1,340 / 2,000 = 67% | No |

The answer is **B and D**.

- **A** does not apply. Segment 1's expected losses are the second lowest, but its premium is low too, and its loss ratio is 70%.
- **B** applies, at 60%.
- **C** does not apply. Segment 3 has the lowest expected losses per policy. Choosing it treats a low-cost customer as a well-priced one.
- **D** applies, at 62%.
- **E** does not apply. Segment 5 leaves the most dollars per policy after losses, 660, but the goal is stated as a loss ratio, and 67% is above 65%.
