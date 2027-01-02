---
id: "fm-cq-111"
exam: "Financial Mathematics"
topic: "Decreasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Decreasing+Annuity
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1753f4442c5ad93a3d839d8f1e3bef995dad2e46a89ee1bc24ba366e74ebc3ab
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.8, (Da) pays n, n-1, ..., 1, PDF p.68, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.9, annuity with first payment P and change Q, PDF p.86, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-111.md
---

Payments start at \$1,200 and fall by \$100 a year for 10 years, so the last is \$300. When they are split into a level annuity plus 100 times $(Da)_{\overline{10}|}$, what does the level annuity pay each year?

- A) \$200
- B) \$300
- C) \$1,100
- D) \$1,200

## Explanation

The level part is $P - nQ$, which is 1,200 - 10 × 100 = 200. The decreasing part pays 1,000, 900, ..., 100, and taking these from 1,200, 1,100, ..., 300 leaves 200 every year.

**Why not the others**

- **B** takes the last payment as the level part. The last payment already includes 100 from the decreasing part.
- **C** is $P - Q$, one step below the first payment.
- **D** takes the first payment as the level part, which leaves nothing for the decreasing part to add.
