---
target: Concepts/Capitalized Value.md
created: 2026-12-25
---

## [F-001] The paragraph for independence and fees is not cited
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: nit
- status: open
- locus: What the report has to say, third bullet
- claim: The actuary is independent … and can't be paid a fee that depends on the result
- evidence: The other bullets cite their paragraphs. This rule is in 4220.01 and 4230.01, outside section 4500.
- source_rank: 1
- proposed_action: Add (paragraphs 4220.01 and 4230.01).
- applied: false
- fingerprint: b133702498aa

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The comparison table and all cited paragraphs agree. Every worked figure was recomputed in code and agrees.
- sources_checked: CIA, Standards of Practice (revised April 1, 2026), 4220, 4230 and 4500, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Paragraph 4220.01 has the rule on compensation and 4230.01 the rule on independence.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the two paragraphs cited for independence and fees. The rest is unchanged since the last pass.
- sources_checked: CIA, Standards of Practice (revised April 1, 2026), 4220.01, 4230.01 and 4500, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/
