---
target: Concepts/Retirement Age.md
created: 2026-12-25
---

## [F-001] 28,806 comes from a rounded step
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: nit
- status: open
- locus: Example
- claim: 28,806
- evidence: 16,027 is rounded before it is used. Without rounding the figure is 28,800.
- source_rank: 1
- proposed_action: Keep the unrounded figure, or say it is rounded.
- applied: false
- fingerprint: 9b0e86458509

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Normal and early dates and the 50/50 rule agree. Every worked figure was recomputed in code and agrees.
- sources_checked: Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 35 and 41, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08; Pension Benefits Standards Act, 1985 (Canada), s. 16, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml; CIA, Standards of Practice (revised April 1, 2026), 3530.06, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: 18,000(14.6) - 24,000(0.75)(13.0) = 262,800 - 234,000 = 28,800, computed again.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the value of the subsidy. The rest is unchanged since the last pass.
- sources_checked: Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 35 and 41, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08; Pension Benefits Standards Act, 1985 (Canada), s. 16, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml; CIA, Standards of Practice (revised April 1, 2026), 3530.06, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/
