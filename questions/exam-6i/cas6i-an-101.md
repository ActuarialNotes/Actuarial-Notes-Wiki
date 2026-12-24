---
id: "cas6i-an-101"
exam: "Exam 6I"
topic: "Solvency Assessment"
learning_objective: "Solvency"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Solvency+Assessment
  - Concepts/Capital+Measures
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8a3f44d0d7fe80a89a8f0231b8c4a8984d3ebbef407548758814cabe1f03fbd6
  sources:
    - "IAA, A Global Framework for Insurer Solvency Assessment (2004), ¶4.13-4.17, 6.12-6.14, sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://www.casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-101.md
---

A supervisor assesses solvency with a total balance sheet approach at a 99% confidence level. For one insurer:

- The funds needed to meet its obligations have a normal distribution with a mean of \$600 million and a standard deviation of \$70 million.
- The insurer books a liability of \$650 million for these obligations and holds assets of \$830 million.
- The 99th percentile of the standard normal distribution is 2.33.

Calculate the ratio of the insurer's available capital to its capital requirement.

- A) 110%
- B) 128%
- C) 141%
- D) 159%
- E) 203%

## Explanation

The total balance sheet requirement covers liabilities and capital together:

$$
600 + 2.33 \times 70 = 763.1
$$

The capital requirement is what the booked liability doesn't already cover:

$$
763.1 - 650 = 113.1
$$

Available capital is ${830} - 650 = 180$, so the ratio is

$$
\frac{180}{113.1} = 159\%
$$

The answer is **D**. The approach is in IAA, *A Global Framework for Insurer Solvency Assessment* (2004), paragraphs 4.13 to 4.17 and 6.12 to 6.14.

**Why not the others**

- **A** divides 180 by the full ${2.33} \times 70 = 163.1$, which ignores the \$50 million of protection already in the booked liability.
- **B** divides assets by the booked liability and uses no capital requirement.
- **C** measures both amounts from the mean, ${230}/163.1$. The insurer's accounts carry a liability of \$650 million.
- **E** measures available capital from the mean and the requirement from the booked liability, ${230}/113.1$, so the \$50 million is counted twice.
