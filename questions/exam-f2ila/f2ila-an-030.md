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
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:07809e1e59ef4edad549737c5f0f47b8b03007b702ae223174fcaa4ffaddff0a
  sources:
    - "Ontario, Corporations Tax Act, R.S.O. 1990, c. C.40, s. 74, sha256:380c3c0c154a9e8dd82ff3c1703f76d083a63027e97c48d73e916517dcd26826 — https://www.ontario.ca/laws/docs/90c40_e.doc"
    - "SOA ILA 201-I curated past exam solutions, PDF pp. 157-159, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-030.md
---

A province taxes life insurance premiums at 2%. The taxable amount is premiums net of premiums refunded and of the cash value of dividends credited to policyholders. No deduction is allowed for premiums ceded to reinsurers, and annuity premiums aren't taxed. An insurer reports these amounts for the province:

| Item | \$ millions |
| --- | ---: |
| Life insurance premiums received | 40.0 |
| Life insurance premiums refunded | 1.5 |
| Cash value of dividends credited to policyholders | 2.5 |
| Life insurance premiums ceded to reinsurers | 8.0 |
| Single premiums for payout annuities | 30.0 |

Calculate the premium tax due, in dollars.

## Explanation

The taxable amount is ${}40.0 - 1.5 - 2.5 = 36.0$ million, so the tax is

$$0.02 \times 36{,}000{,}000 = \$720{,}000$$

- **560,000** comes from deducting the ceded premiums. The insurer pays tax on the full premium, and recovers the reinsurer's part only if the treaty says so.
- **1,320,000** comes from including the annuity premiums. A payout annuity is priced without premium tax here.

Source: Actuarial Notes, *Premium Tax*; Ontario, *Corporations Tax Act*, R.S.O. 1990, c. C.40, s. 74; Society of Actuaries, solution to ILA-LFMC, Fall 2022, question 10
