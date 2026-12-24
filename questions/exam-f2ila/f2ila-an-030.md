---
id: "f2ila-an-030"
exam: "Exam F2ILA"
topic: "Premium Tax"
learning_objective: "Relationship between the product features, risks, assumptions, and modelling"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Premium+Tax
  - Concepts/Annuity+Contract
answer: "720000"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:656c928126f30eed7afa0a2aaf072c34aebd5819eb275c86a76161a7d0cf5000
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-030.md
---

A province taxes life insurance premiums at 2%. The taxable amount is premiums net of premiums refunded and of cash dividends paid to policyholders. No deduction is allowed for premiums ceded to reinsurers, and annuity premiums aren't taxed. An insurer reports these amounts for the province:

| Item | \$ millions |
| --- | ---: |
| Life insurance premiums received | 40.0 |
| Life insurance premiums refunded | 1.5 |
| Cash dividends paid to policyholders | 2.5 |
| Life insurance premiums ceded to reinsurers | 8.0 |
| Single premiums for payout annuities | 30.0 |

Calculate the premium tax due, in dollars.

## Explanation

The taxable amount is ${}40.0 - 1.5 - 2.5 = 36.0$ million, so the tax is

$$0.02 \times 36{,}000{,}000 = \$720{,}000$$

- **560,000** comes from deducting the ceded premiums. The insurer pays tax on the full premium, and recovers the reinsurer's part only if the treaty says so.
- **1,320,000** comes from including the annuity premiums. A payout annuity is priced without premium tax here.

Source: Actuarial Notes, *Premium Tax*; Society of Actuaries, solution to ILA-LFMC, Fall 2022, question 10
