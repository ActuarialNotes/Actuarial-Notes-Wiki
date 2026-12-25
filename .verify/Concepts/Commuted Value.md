---
target: Concepts/Commuted Value.md
created: 2026-12-25
---

## [F-001] The ultimate rate values the annuity only when payments start ten or more years away
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: minor
- status: open
- locus: Two-rate formula
- claim: the annuity at r is valued at the ultimate rate
- evidence: Subsection 3540 uses the first rate for the ten years after the valuation date and the ultimate rate after that. For a pension starting within ten years, part of the annuity is valued at the first rate.
- source_rank: 1
- proposed_action: Add the condition, or give the case of a deferral under ten years.
- applied: false
- fingerprint: b8ebdf4c00f0

## [F-002] The assumed retirement age is not given
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: minor
- status: open
- locus: Assumptions
- claim: (omission)
- evidence: Paragraph 3530.06 gives 50% weight to the age with the highest value and 50% to the earliest age with an unreduced pension. It often changes the answer more than the interest rate, and the exam asks for commuted values.
- source_rank: 1
- proposed_action: Add the rule, or link to Retirement Age, which has it.
- applied: false
- fingerprint: b760e2a88b02

## [F-003] The transfer ratio is simplified
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: nit
- status: open
- locus: Transfer ratio
- claim: solvency assets over solvency liabilities
- evidence: Regulation 909 also counts the liabilities of excluded benefits and takes off the prior year credit balance.
- source_rank: 1
- proposed_action: Add a few words, or say it is the simple case.
- applied: false
- fingerprint: f00c4e45d9f1

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Two rates, ten years, no health adjustment: agrees. Every worked figure was recomputed in code and agrees.
- sources_checked: CIA, Standards of Practice (revised April 1, 2026), 3530 and 3540, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/; Ontario, R.R.O. 1990, Regulation 909, s. 19, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc; U.S. Code, 26 U.S.C. §417, (e)(3), sha256:06e9af9cb50b4f710c32fd3061e8265049cad32b553079b763a5a47e5fa23c4c — https://www.law.cornell.edu/uscode/text/26/417

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Matches paragraph 3540.03: the first rate applies to the first 10 years after the valuation date and the second to all years after. The page now covers a pension that starts sooner.

## [F-002/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: Matches paragraph 3530.06: normal retirement age, unless an earlier start is worth more than the actuarial equivalent, and then 50% at the age with the highest value and 50% at the earliest unreduced age.

## [F-003/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: "With adjustments set by the regulation" covers the credit balance and the excluded benefits in the definition of transfer ratio, Regulation 909, s. 1(2).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the two interest rates, the assumed retirement age and the transfer ratio. The rest is unchanged since the last pass.
- sources_checked: CIA, Standards of Practice (revised April 1, 2026), 3530.06 and 3540.03, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/; Ontario, R.R.O. 1990, Regulation 909, ss. 1(2) and 19, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc; U.S. Code, 26 U.S.C. §417, (e)(3), sha256:06e9af9cb50b4f710c32fd3061e8265049cad32b553079b763a5a47e5fa23c4c — https://www.law.cornell.edu/uscode/text/26/417
