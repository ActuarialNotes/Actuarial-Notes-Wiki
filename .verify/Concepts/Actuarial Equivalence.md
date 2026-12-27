---
target: Concepts/Actuarial Equivalence.md
created: 2026-12-23
---

## [F-001] The half-and-half rule applies only to better than equivalent early pensions
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- severity: minor
- status: open
- locus: Lump sums
- claim: A member who can choose when the pension starts is valued half at the highest-value age and half at the earliest unreduced age.
- evidence: CIA Standards of Practice 3530.06 uses normal retirement age unless the member can elect an early pension that is worth more than the actuarial equivalent. Only then does the 50/50 rule apply.
- source_rank: 2
- proposed_action: State the condition.
- applied: true
- fingerprint: d1c5e65698fb

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Early retirement and survivor value tests, commuted value ages, shortened life expectancy, tax reduction; every factor and example recomputed.
- sources_checked: CIA Standards of Practice (effective April 1, 2026), ss. 3520.10, 3530.06, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005; Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 41, 42, 44, 49, 74, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08; Pension Benefits Standards Act, 1985, s. 16, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml; Ontario Regulation 909 (General) under the Pension Benefits Act, ss. 19, 51.1, consolidation from July 1, 2026, sha256:7a6dd4efa9d80dc62434382b2f2f5114fff72fc9d8564e9db1ea949be4ff2652 — https://www.ontario.ca/laws/regulation/900909; Income Tax Regulations (C.R.C., c. 945), s. 8503(3)(c), consolidation current to November 12, 2026, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml
- note: Every rule read in the source; every example recomputed in code.
