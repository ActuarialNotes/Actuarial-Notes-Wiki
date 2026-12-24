---
id: "f3ret-an-015"
exam: "Exam F3RET"
topic: "Shared-Risk Pension Plan"
learning_objective: "Pension plan de-risking"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Shared-Risk+Pension+Plan
  - Concepts/Ancillary+Benefit
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:5c171b4979ba23375460d320b7b91df1c850ea8dc626e2ab3ee8c709aace739e
  sources:
    - "New Brunswick Regulation 2012-75, Shared Risk Plans Regulation, sha256:417ecd0734d04421209eebd204ee455bde64c9469543fda675190550dac47c2e — https://laws.gnb.ca/en/document/cr/2012-75"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-015.md
---

A New Brunswick shared-risk plan has assets with a market value of \$940 million, and the benefits earned to date have a present value of \$1,000 million. Contributions are expected to exceed the normal cost by \$12 million a year for the next 15 years. Payments are made at the end of each year, and the discount rate is 5%.

## Part a (2 points)

Calculate the open group funded ratio, as a percentage to one decimal place.

### Answer

106.5

### Explanation

The excess contributions have a present value of

$$12 \times \frac{1 - 1.05^{-15}}{0.05} = 12 \times 10.3797 = 124.56$$

The ratio is $(940 + 124.56)/1{,}000 = \mathbf{106.5\%}$.

## Part b (2 points)

Up to 20% of the excess above 105% may be used for improvements. Calculate the amount available this year, and explain what happens to an indexing increase after it has been granted.

### Explanation

The excess above 105% is ${}1{,}064.56 - 1{,}050 = \$14.56$ million. The amount available is ${}0.20 \times 14.56 = \$2.9$ million.

Indexing is an ancillary benefit, and it's paid only when the plan can afford it. Once an increase is granted, it becomes part of the base benefit. From then on, it is protected by the plan's primary goal, like the pension it was added to.

## Part c (2 points)

In the next year the market value of assets falls by 10%, and nothing else changes. A pensioner asks whether base pensions will be cut. Answer the question.

### Explanation

The ratio becomes $(846 + 124.56)/1{,}000 = 97.1\%$.

Points for the reply:

- No indexing increase will be granted, because the ratio is below 105%.
- A deficit recovery plan starts only when the ratio is below 100% in two successive valuations. This is the first.
- Cutting base benefits is the last step of the funding policy, after the others have been used.

**Sample answer.** Your base pension won't be cut because of this year's result. The plan's funded ratio has fallen to 97%, so there will be no increase this year. If the ratio is still below 100% next year, the trustees must follow the recovery steps set out in the funding policy. Those steps come in a fixed order, and a cut to pensions already earned is the last of them.

Source: Actuarial Notes, *Shared-Risk Pension Plan* and *Ancillary Benefit*; New Brunswick Regulation 2012-75, *Shared Risk Plans Regulation*, https://laws.gnb.ca/en/document/cr/2012-75
