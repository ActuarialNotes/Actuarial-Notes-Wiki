---
id: "f2fie-an-023"
exam: "Exam F2FIE"
topic: "C3 Phase II"
learning_objective: "Financial reporting"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/C3+Phase+II
answer: "B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:528ea7b2f01db3baa45d565f43d95f153d245dccf5033c6c942e73457393d248
  sources:
    - "NAIC, 2023 Life and Fraternal Risk-Based Capital Forecasting and Instructions, LR027, pp.81-84, sha256:a103b8f3770a10e7c7d39c20f4ee5ef6942629f956fd9864492557de15511e0a — https://www.in.gov/idoi/files/indrbclf23.pdf"
    - "NAIC, risk-based capital instructions excerpt for the C-3 field test (LR027, dated September 14, 2026), LR027, pp.5-8, sha256:0c65b7ebe22fc2a4ec3d0860b46442167b783e2f53b4d3435e8424ac88a71057 — https://content.naic.org/sites/default/files/inline-files/rbc-instructions-excerpt-for-c3-field-test-20261008.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-023.md
---

A U.S. insurer calculates C3 Phase II under the Macro Tax Adjustment, with a tax rate of 21%. The requirement after tax is well above zero, and there is no phase-in. Assume that the limit on the tax adjustment doesn't apply. Suppose that its required statutory reserve, which is also its VM-21 reserve, were \$40 million higher. The $\text{CTE}_{98}$, the additional standard projection amount and the tax reserve stay the same. What happens to the requirement after tax and to the Total Asset Requirement, the sum of the reserve and that requirement?

- A) The requirement falls by \$40 million, and the Total Asset Requirement doesn't change.
- B) The requirement falls by \$10 million, and the Total Asset Requirement rises by \$30 million.
- C) The requirement falls by \$7.9 million, and the Total Asset Requirement rises by \$32.1 million.
- D) The requirement doesn't change, and the Total Asset Requirement rises by \$40 million.
- E) The requirement rises by \$10 million, and the Total Asset Requirement rises by \$50 million.

## Explanation

The statutory reserve $SR$ enters the formula twice:

$$
25\%\big[(\text{CTE}_{98} + \text{ASPA} - SR)(1 - t) - (SR - TR)\,t\big]
$$

A rise of 40 changes the first term by $-40(0.79) = -31.6$ and the second by $-40(0.21) = -8.4$. The total is $-40$, whatever the tax rate, and 25% of it is $-10$. The Total Asset Requirement changes by ${}40 - 10 = +30$. The answer is **B**.

**Why not the others**

- **A** — This leaves out the 25%. It would hold if the formula required the whole excess.
- **C** — This leaves out the second term, the tax reserve adjustment.
- **D** — The requirement is an excess over the reserve, so it can't ignore the reserve.
- **E** — The sign is wrong. A higher reserve covers more of the tail and leaves less for capital.

Source: NAIC, life risk-based capital instructions, page LR027, [2023 edition](https://www.in.gov/idoi/files/indrbclf23.pdf) and the [text dated September 14, 2026](https://content.naic.org/sites/default/files/inline-files/rbc-instructions-excerpt-for-c3-field-test-20261008.pdf), paragraphs B and D. The figures are the solution's own.
