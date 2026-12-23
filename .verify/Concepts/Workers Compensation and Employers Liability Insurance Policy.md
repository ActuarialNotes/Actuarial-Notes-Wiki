---
target: Concepts/Workers Compensation and Employers Liability Insurance Policy.md
created: 2026-12-23
---

## [F-001] Other States cover missing a condition
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- severity: minor
- status: open
- locus: parts table, Part Three
- claim: Extends the policy to a state listed in Item 3.C if work begins there after the policy starts.
- evidence: WC 00 00 00 C, Part Three A.2, applies only if the employer is not insured or self-insured for that work.
- source_rank: 1
- proposed_action: Add the condition.
- applied: true
- fingerprint: 202839018f7d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [F-002] Direct liability stated without its condition
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part One section
- claim: The insurer is directly liable to the employee.
- evidence: WC 00 00 00 C, Part One H, says these statements apply where they are required by law.
- source_rank: 1
- proposed_action: Add where the law requires it.
- applied: true
- fingerprint: 441d6cb7cae8

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every statement compared with the full text of the January 2015 form; every link opened
- sources_checked: NCCI form WC 00 00 00 C (Ed. 1-15), copy published by the North Carolina Rate Bureau, whole form, 6 pages — https://webha.ncrb.org/Portals/0/ncrb/workers%20comp%20services/WC%20Endorsements/WC_00_00_00_C.pdf (sha256 859f3b76b855df640165823d0b23014c8393b22c8fe86c943e81718110794050)
- note: The GI-302 objective groups this policy with ISO forms. NCCI publishes it, as the page says.
