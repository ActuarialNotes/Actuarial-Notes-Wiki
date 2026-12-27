---
id: "f2gb-an-021"
exam: "Exam F2GB"
topic: "Expenses"
learning_objective: "Product pricing"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Expenses
  - Concepts/Premium+Tax
answer: "596591"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:3f012080a674b98f9f50e64feaa28bf1b1c1b4a8024f43882e2f052942805208
  sources:
    - "PwC Canada, Insurance industry: Key tax rates and updates 2026, p. 13, sha256:e4d4c60d5d1f3d2442144418619170b7bd2b44819d74aad0bf75024bacb91450 — https://www.pwc.com/ca/en/insurance/publications/insurance-key-tax-rates-2026-en.pdf"
    - "Werner & Modlin, Basic Ratemaking, chapters 7 and 8, fixed and variable expenses in a premium, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-021.md
---

A group health plan in Newfoundland and Labrador has expected claims of \$500,000 and fixed expenses of \$25,000 for the year. Commissions are 4% of premium and the margin is 3% of premium. Premium tax on accident and sickness insurance in the province is 5%.

Calculate the yearly premium, to the nearest dollar (for example, 412350).

## Explanation

The percentage items depend on the premium itself, so divide by what is left:

$$\frac{500{,}000 + 25{,}000}{1 - 0.04 - 0.03 - 0.05} = \$596{,}591$$

Likely mistakes:

- **588000** multiplies the costs by 1.12. That loads the percentages on cost and leaves the premium short.
- **576923** uses a premium tax rate of 2%, such as Ontario's.
- **593182** applies the percentage loads to the claims and adds the fixed expenses afterward.

Source: PwC Canada, *Insurance industry: Key tax rates and updates 2026* ([PDF](https://www.pwc.com/ca/en/insurance/publications/insurance-key-tax-rates-2026-en.pdf)), for the tax rate. The figures are invented for the question.
