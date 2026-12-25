---
target: Concepts/Portability.md
created: 2026-12-25
---

## [F-001] The explanation of the unchanged ratio is muddled
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: minor
- status: open
- locus: Example, last step
- claim: the member took 88% of the liability and 88% of the assets behind it
- evidence: The whole liability leaves the plan or stays owed. The ratio stays at 0.88 only if the 12% still owed is left out of the liabilities until it is paid.
- source_rank: 1
- proposed_action: Say that the plan pays 88% now and still owes 12%, and leave the ratio out or state the condition.
- applied: false
- fingerprint: 2fd803ee394f

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Transfer options and the transfer ratio limit agree. Every worked figure was recomputed in code and agrees.
- sources_checked: Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, s. 42, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08; Ontario, R.R.O. 1990, Regulation 909, s. 19, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc; Pension Benefits Standards Act, 1985 (Canada), s. 26, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The last step now says that 88% is paid and 12% is still owed. The claim about the unchanged ratio is gone.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the last step of the transfer example. The rest is unchanged since the last pass.
- sources_checked: Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, s. 42, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08; Ontario, R.R.O. 1990, Regulation 909, s. 19, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc; Pension Benefits Standards Act, 1985 (Canada), s. 26, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml
