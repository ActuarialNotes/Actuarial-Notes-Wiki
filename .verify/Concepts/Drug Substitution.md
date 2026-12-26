---
target: Concepts/Drug Substitution.md
created: 2026-12-24
---

## [F-001] Exception for a product the patient asks for
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- severity: nit
- status: open
- locus: Exception for a product the patient asks for
- claim: The page gives Ontario's limit on the price charged for an interchangeable product without its exception.
- evidence: Section 7(3) of the Act lifts the limit when the patient asks for a particular product or the prescriber says not to substitute.
- proposed_action: Add the exception.
- applied: false
- fingerprint: 75e605d8db8f

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Pharmacist's duties and price limit read in sections 4 and 7; examples recomputed.
- sources_checked: Ontario, Drug Interchangeability and Dispensing Fee Act, R.S.O. 1990, c. P.23, ss. 4 and 7, sha256:a113a2b467aeb1bf3a22bd54af1e9415f47675de7cb4c8d7f3f1dd7fef81e899 — https://www.ontario.ca/laws/docs/90p23_e.doc

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The page now gives both exceptions in section 7(3).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The added sentence was compared with section 7(3) of the act. The rest of the page is unchanged since it was verified.
- sources_checked: Ontario, Drug Interchangeability and Dispensing Fee Act, R.S.O. 1990, c. P.23, ss. 4 and 7, sha256:a113a2b467aeb1bf3a22bd54af1e9415f47675de7cb4c8d7f3f1dd7fef81e899 — https://www.ontario.ca/laws/docs/90p23_e.doc
