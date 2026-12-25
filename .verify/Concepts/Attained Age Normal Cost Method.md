---
target: Concepts/Attained Age Normal Cost Method.md
created: 2026-12-25
---

## [F-001] The group version is also called the frozen attained age method
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: nit
- status: open
- locus: Later years
- claim: k = (PVFB - F - U)/PVFS
- evidence: Winklevoss, ch. 10, keeps "attained age method" for the member-by-member calculation and calls the group calculation shown here the frozen attained age method. Both spread gains and losses over future pay, so the arithmetic is right.
- source_rank: 1
- proposed_action: Say that some texts call the group version frozen attained age.
- applied: false
- fingerprint: 13b89232eae7

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Unit credit liability amortized, future service and gains spread: agrees. Every worked figure was recomputed in code and agrees.
- sources_checked: Winklevoss, Pension Mathematics with Numerical Illustrations, 2nd ed. (Pension Research Council), ch. 10, pp. 142-147, sha256:74fba6d0b52a402134af346bf0d254c1ecdecbb8cbe20a8f29ee77e7f7e6c10e — https://pensionresearchcouncil.wharton.upenn.edu/wp-content/uploads/2015/09/0-8122-3196-1-10.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Winklevoss, pp. 146-147, uses the two names as the page now says: the frozen attained age method is the attained age method with a group calculation in place of one employee at a time.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the two names against Winklevoss, ch. 10. The rest is unchanged since the last pass.
- sources_checked: Winklevoss, Pension Mathematics with Numerical Illustrations, 2nd ed. (Pension Research Council), ch. 10, pp. 142-147, sha256:74fba6d0b52a402134af346bf0d254c1ecdecbb8cbe20a8f29ee77e7f7e6c10e — https://pensionresearchcouncil.wharton.upenn.edu/wp-content/uploads/2015/09/0-8122-3196-1-10.pdf
