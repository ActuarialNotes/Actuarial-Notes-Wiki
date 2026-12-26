---
id: "f3gb-an-029"
exam: "Exam F3GB"
topic: "Economic Capital"
learning_objective: "Financial and capital management"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Economic+Capital
  - Concepts/Capital+Management
  - Concepts/Regulatory+Capital
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk2-f3gb
  content_hash: sha256:a8704c64fab2f05d8d275f1b011797c6ae2c18e4364a9ed767194e653079631f
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapters 1, 2 and 8, sha256:11597ebae21deddfa0742f81b1bd3cc50176b4417f446713b86da0f1a7f82773 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-029.md
---

A group insurer has built an economic capital model. For each risk it takes the loss in economic net worth over one year at the 99.5% level. The results, in \$ millions, are 60 for disability terminations, 45 for interest rates and 20 for health claims. The correlation between disability terminations and interest rates is 0.25, because both worsen in a weak economy. Health claims are uncorrelated with the other two.

The insurer has \$150 million of available economic capital. Under the regulator's capital formula, its minimum plus margins comes to \$110 million.

## Part a (2 points)

Calculate the insurer's economic capital, the diversification benefit and the coverage ratio.

### Answer

Economic capital \$85.9 million; diversification benefit \$39.1 million; coverage 175%

### Explanation

$$
\sqrt{60^2 + 45^2 + 20^2 + 2(0.25)(60)(45)} = \sqrt{7{,}375} = 85.9
$$

- The sum of the parts is ${}60 + 45 + 20 = \$125$ million, so diversification saves ${}125 - 85.9 = \$39.1$ million.
- The coverage ratio is ${}150/85.9 = 175\%$.

## Part b (2 points)

A director says: "Our own model shows we need \$24 million less than the regulator's formula. Let's pay that out as a dividend." Evaluate the proposal.

### Explanation

**Sample answer**

The proposal should be rejected as it stands. The regulator's requirement is a floor. A lower figure from the insurer's own model doesn't replace it.

The gap also needs explaining. The model leaves out operational risk, default of bonds and reinsurers, and the loss of large groups. The formula covers some of these. It also depends on correlations that may be higher in a bad year. With a correlation of 0.75 between the first two risks the total would be \$100.4 million.

A dividend may still be possible. It depends on the capital the insurer holds above the formula, counted as the regulator counts it, on its internal target and on the results of its stress tests.

## Part c (3 points)

The insurer writes disability insurance with an after-tax profit of \$8 million and health insurance with \$3 million. It asks how economic capital could be used to compare the two lines. Describe the method, state a choice that affects the answer, and give one further use of the model.

### Explanation

**Sample answer**

**Method.** Allocate the economic capital to the two lines. Divide each line's profit by its capital to get a risk-adjusted return, and compare it with the return shareholders require. A line creates value if its return is higher. Disability earns more profit, but it carries the termination risk and most of the interest rate risk, so its return may be lower than health insurance's.

**A choice that matters.** The diversification benefit has to be shared between the lines. Giving each line its stand-alone capital charges both too much in total. Sharing the benefit by each line's contribution to the total gives health insurance most of the relief, because its risk is unrelated to the others. The ranking can change with the method, so the report should name it.

**A further use.** The insurer can test disability reinsurance by running the model with and without it, and comparing the capital freed with the price. Setting risk limits, pricing and testing an acquisition are other uses.

**What earns credit:** return on allocated capital against a required return; the allocation of diversification; a real decision supported by the model.

Source: OSFI, [Life Insurance Capital Adequacy Test](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025) (2025), chapters 1 and 8, for the supervisory requirement and operational risk. The figures are the solution's own.
