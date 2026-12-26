---
target: Concepts/Locking-In.md
created: 2026-12-25
---

## [F-001] "Half of the YMPE in each case" is only an upper limit
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: nit
- status: open
- locus: Hardship
- claim: half of the YMPE in each case
- evidence: Regulation 909 limits the rent withdrawal to 5% of the YMPE for first and last month style costs, and the low-income one falls as income rises (50% of the YMPE less 75% of income).
- source_rank: 1
- proposed_action: Say "up to half of the YMPE, less for some grounds".
- applied: false
- fingerprint: a88e3b049f1e

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The rules and exceptions agree. Every worked figure was recomputed in code and agrees.
- sources_checked: Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 37, 49, 50 and 67, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08; Ontario, R.R.O. 1990, Regulation 909, unlocking schedules, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc; Pension Benefits Standards Act, 1985 (Canada), s. 18, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The limits match Schedule 1.1, sections 10.1(4), 10.2(4), 10.3(4) and 10.4(4). The rent limit is clear: 5% of the YMPE for first and last months' rent, kept apart from arrears that could lead to eviction, which fall under the half of the YMPE limit.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the hardship limits against Schedule 1.1 to Regulation 909. The rest is unchanged since the last pass.
- sources_checked: Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 37, 49, 50 and 67, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08; Ontario, R.R.O. 1990, Regulation 909, unlocking schedules, with Schedule 1.1, ss. 10.1 to 10.4, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc; Pension Benefits Standards Act, 1985 (Canada), s. 18, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml
