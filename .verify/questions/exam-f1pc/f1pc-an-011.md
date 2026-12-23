---
target: questions/exam-f1pc/f1pc-an-011.md
created: 2026-12-23
---

## [F-001] Unclear subject
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b
- claim: "It also excludes losses above $250,000" could mean the experience modification.
- evidence: The cap applies to the losses in the composite rate.
- proposed_action: Named the composite rate.
- applied: true
- fingerprint: 43660eb1b846

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every statement compared with the sources. Every calculation redone in code.
- sources_checked: Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 298-303, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file: Named the composite rate.
