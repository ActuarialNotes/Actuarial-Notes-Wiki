---
target: Concepts/Data Mining.md
created: 2026-12-23
---

## [F-001] Unsupported claims about filing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: minor
- status: open
- locus: Non-parametric approaches and Checking a pattern
- claim: Non-parametric results are often hard to express as a rating table, and a clustered score can stand in for a prohibited variable.
- evidence: James et al. support difficulty of interpretation only. Reg. 664, s. 16, supports that a predictive variable can be prohibited.
- proposed_action: Reworded both.
- applied: true
- fingerprint: 343863548bee

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every statement compared with the sources. Every calculation redone in code.
- sources_checked: Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 183-185, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c; James, Witten, Hastie and Tibshirani, An Introduction to Statistical Learning, 2nd ed. (2021), sections 2.1.2, 2.1.3, 5.1 and 8.1.1, https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file: Reworded both.
