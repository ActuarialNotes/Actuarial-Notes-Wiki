---
id: "cas6i-an-116"
exam: "Exam 6I"
topic: "Capital and Surplus"
learning_objective: "International Reinsurance"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Capital+and+Surplus
  - Concepts/Quota+Share
  - Concepts/Financial+Statements
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d0423ec13aac299c62694518a973066261015a727c71f5e294d1265cb49739a7
  sources:
    - "Blanchard & Klann, Basic Reinsurance Accounting: Selected Topics (2012), Example 4 (PDF pp.11-12), sha256:bc9100944b2b3d88029260f049b846bb3d8c733385cfd85e085bf4ddac932474 — https://www.casact.org/sites/default/files/2021-05/6I_Blanchard_and_Klann.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-116.md
---

An insurer starts the year with surplus of \$300 million. On January 1 it writes \$900 million of one-year policies, all earned by December 31. Its loss ratio is 70% and its expense ratio is 25%.

On January 1 it could also cede 40% of this business under a quota share with a ceding commission of 20% of ceded premium. Ignore investment income, tax and dividends.

## Part a (0.75 points)

Calculate surplus at December 31 if the insurer buys the quota share, in \$ millions.

### Answer

309

### Explanation

Without reinsurance, underwriting income is ${900}(1 - 0.70 - 0.25) = 45$. The quota share changes income by

$$
-360 + 0.20(360) + 0.70(360) = -36
$$

Underwriting income is ${45} - 36 = 9$, and surplus is ${300} + 9 = 309$. Surplus would be 345 without the quota share. An answer of 327 assumes that the reinsurer pays the full 25% expense ratio.

## Part b (0.5 points)

Calculate the ratio of net written premium to year-end surplus with the quota share, to two decimal places.

### Answer

1.75

### Explanation

Net written premium is ${900} \times 0.60 = 540$, so the ratio is ${540}/309 = 1.75$. Without the quota share it is ${900}/345 = 2.61$.

## Part c (0.75 points)

Explain why the ratio falls by less than 40%, and identify one risk to the insurer's financial health that the quota share increases.

### Explanation

A full-credit answer makes these points:

1. The ratio falls by ${1} - 1.75/2.61 = 33\%$. The numerator falls by 40%, but the denominator falls too.
2. Surplus is lower because the ceded business was profitable. The reinsurer keeps \$36 million of profit after the ceding commission.
3. The insurer now depends on the reinsurer to pay its share of losses, so its credit risk rises. The gross premium to surplus ratio also rises, from 2.61 to ${900}/309 = 2.91$.

**Sample answer.** Ceding 40% of premium also cedes the profit on it, so year-end surplus is \$309 million and not \$345 million, and the ratio falls by about a third. The insurer's solvency now relies partly on the reinsurer. If the reinsurer can't pay, the insurer still owes its policyholders the gross losses with less surplus to pay them.

Source: Blanchard and Klann, *Basic Reinsurance Accounting: Selected Topics* (2012), Example 4.
