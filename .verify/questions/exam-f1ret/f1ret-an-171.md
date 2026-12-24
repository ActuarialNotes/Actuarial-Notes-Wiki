---
target: questions/exam-f1ret/f1ret-an-171.md
created: 2026-12-24
---

## [F-001] The guidance goes further than the answer says
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- severity: nit
- status: open
- locus: part c
- claim: An adjusted mortality table is within the guidance
- evidence: Section 3, Mortality adjustments, says an adjustment would be expected where sub-standard mortality is demonstrated, not only that it is allowed.
- source_rank: 1
- proposed_action: Say that the guidance expects an adjustment in that case.
- applied: false
- fingerprint: 18b51bda651c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before the answer was read. Rate and result recomputed from the note's yield and spread.
- sources_checked: CIA, Assumptions for Hypothetical Wind-Up and Solvency Valuations with Effective Dates on or after June 30, 2026 (September 24, 2026), sections 2 and 3, sha256:a8dc20c371010427b2dad0cbd1a36b79b7008c8f2f5e55e3463c0cd4289efdce — https://www.cia-ica.ca/publications/226099e/

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The answer now says an adjustment would be expected where sub-standard mortality is demonstrated, which is what section 3, Mortality adjustments, says.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The changed sentences only, against section 3, p. 12. The 4.93% rate and 175.6 recomputed.
- sources_checked: CIA, Assumptions for Hypothetical Wind-Up and Solvency Valuations with Effective Dates on or after June 30, 2026 (September 24, 2026), sections 2 and 3, sha256:a8dc20c371010427b2dad0cbd1a36b79b7008c8f2f5e55e3463c0cd4289efdce — https://www.cia-ica.ca/publications/226099e/
