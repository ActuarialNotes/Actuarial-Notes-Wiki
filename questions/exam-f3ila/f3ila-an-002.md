---
id: "f3ila-an-002"
exam: "Exam F3ILA"
topic: "Data Issues"
learning_objective: "ERM concept, framework, and process"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Data+Issues
  - Concepts/Expense+Risk
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:0d8dc0e4d315e4a81baddce4108f13e5ef287adb464c8b8451d9849f90eda8d5
  sources:
    - "CIA, IFRS 17 Expenses explanatory report (December 2024, document 224129), pp.44, 47-48, unit expenses per policy in force, sha256:81cbc2011bc3310b74c82f1df9d35f1373be6ba412e2a6ede4183f2408d5c522 — https://www.cia-ica.ca/publications/224129e/"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), section 6.6, sha256:55fb9c560cdc2013e3b61733db0203d2853bd97f8126362b175bfc7edcf9d837 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-002.md
---

A life insurer studies its cost of servicing a policy. The first draft divides \$9.2 million of expenses by the 100,000 policies in force at the end of the year, which gives \$92 a policy. A review finds that:

- the expenses include \$1.5 million of commission on new sales
- the insurer had 110,000 policies on average during the year, because a large block was transferred out in December.

Calculate the maintenance expense per policy after correcting both points.

- A) \$70
- B) \$77
- C) \$84
- D) \$92

## Explanation

Commission on new sales is a cost of acquiring policies, so it is taken out. The expenses of a year are compared with the policies serviced during that year:

$$\frac{9{,}200{,}000 - 1{,}500{,}000}{110{,}000} = \$70$$

The answer is **A**. The uncorrected figure would overstate the cost of servicing a policy, and with it the capital held for expense risk.

Source: figures calculated from the facts given. The method, a unit expense times the number of policies in force, is in CIA, *IFRS 17 Expenses* explanatory report (December 2024). OSFI's *Life Insurance Capital Adequacy Test* guideline (2025), section 6.6, applies its expense shock to maintenance expenses.

**Why not the others**

- **B** — Removes the commission but divides by the policies at the year end.
- **C** — Uses the average number of policies but leaves the commission in.
- **D** — The uncorrected draft.
