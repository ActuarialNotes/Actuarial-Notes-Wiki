---
target: Concepts/Hypothetical Wind-Up Valuation.md
created: 2026-12-23
---

## [F-001] Duration of the annuity group does not need repeated calculation
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- severity: major
- status: open
- locus: Assumptions, after the annuity rate example
- claim: The duration depends on the rate used, so in practice the calculation is repeated until the two agree.
- evidence: The CIA educational note (p. 7) measures duration by the price change for a 0.01% rise in the medium duration discount rate at the last quarter-end. The spread is then interpolated once.
- source_rank: 2
- proposed_action: State the rule in the guidance.
- applied: true
- fingerprint: 08e6226bdbb1

## [F-002] Portfolio settlement does not depend only on the law
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- severity: minor
- status: open
- locus: Assumptions table
- claim: A matching bond portfolio can be assumed if the law permits.
- evidence: CIA Standards of Practice 3240.17 allows a replicating portfolio if law or policy permits, or where annuities could not be bought because of market capacity. It asks for an appropriate level of security and does not name bonds.
- source_rank: 2
- proposed_action: Drop the condition and follow the standard's words.
- applied: true
- fingerprint: e5120955c262

## [F-003] Retirement age for annuities had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- severity: minor
- status: open
- locus: Assumptions, retirement age
- claim: An annuity uses the retirement age the insurer would price.
- evidence: No such rule is in the CIA Standards of Practice or the annuity guidance. Paragraph 3330.24 lists the member's choice of retirement date as a contingency for the actuary.
- source_rank: 2
- proposed_action: Say the actuary makes the assumption.
- applied: true
- fingerprint: ad109b90424d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the source.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Scenario rules, settlement and assumptions, asset basis, annuity guidance, reporting exceptions, tax contribution; examples recomputed.
- sources_checked: CIA Standards of Practice (effective April 1, 2026), ss. 3240, 3260.08, 3260.20, 3320, 3330, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005; CIA Educational Note, Assumptions for Hypothetical Wind-Up and Solvency Valuations with Effective Dates on or After June 30, 2026, pp. 5-8, sha256:a8dc20c371010427b2dad0cbd1a36b79b7008c8f2f5e55e3463c0cd4289efdce — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=840374&fid=840377; Income Tax Regulations (C.R.C., c. 945), s. 8516(2), consolidation current to November 12, 2026, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml
- note: Every rule read in the source; every example recomputed in code.
