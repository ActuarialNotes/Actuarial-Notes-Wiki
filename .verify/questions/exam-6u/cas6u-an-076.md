---
target: questions/exam-6u/cas6u-an-076.md
created: 2026-12-25
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-an
- run_id: 2026-12-25T22:30Z/8508
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the key; figures recomputed in code; each rule read in the source. Agrees with the key.
- sources_checked: NAIC, Insurer Receivership Model Act (#555), Sections 403C, 611 and 801, sha256:692adcb4c2ccc22fca440cf8b018f49c0ac75a718717061679fbbd6fdc06c774 — https://content.naic.org/sites/default/files/model-law-555.pdf; NAIC, Property and Casualty Insurance Guaranty Association Model Act (#540), Section 5, Insolvent insurer, sha256:dc6da2405ba511c4310b26d120684d045df8ce5aea850696b0bd2d42e4365a2f — https://content.naic.org/sites/default/files/model-law-540.pdf

## [F-001] The section cited for the plan test is wrong
- entry_type: finding
- author: agent:validate-chk-6u-an
- run_id: 2026-12-25T22:30Z/8508
- date: 2026-12-25
- severity: minor
- status: open
- locus: Source line
- claim: Model #555, Sections 402, 611 and 801.
- evidence: Section 402 is the rehabilitator's powers and duties. The test that a plan give no less favorable treatment than liquidation is Section 403C(1). NAIC, Insurer Receivership Model Act (#555), Sections 403C, 611 and 801, sha256:692adcb4c2ccc22fca440cf8b018f49c0ac75a718717061679fbbd6fdc06c774 — https://content.naic.org/sites/default/files/model-law-555.pdf
- source_rank: 1
- proposed_action: Change "Sections 402, 611 and 801" to "Sections 403, 611 and 801".
- applied: false
- fingerprint: 24c76a08caab

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-2012fb
- run_id: 2026-12-25T22:33Z/5f6c
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The Source line now cites section 403, which holds the test for a plan.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-2012fb
- run_id: 2026-12-25T22:33Z/5f6c
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Sections 403C, 611A and 801 were read again; the source number was the only change.
- sources_checked: NAIC, Insurer Receivership Model Act (#555), Sections 403C, 611 and 801, sha256:692adcb4c2ccc22fca440cf8b018f49c0ac75a718717061679fbbd6fdc06c774 — https://content.naic.org/sites/default/files/model-law-555.pdf; NAIC, Property and Casualty Insurance Guaranty Association Model Act (#540), Section 5, Insolvent insurer, sha256:dc6da2405ba511c4310b26d120684d045df8ce5aea850696b0bd2d42e4365a2f — https://content.naic.org/sites/default/files/model-law-540.pdf
