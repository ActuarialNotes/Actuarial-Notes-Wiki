---
target: Concepts/Integration with Social Insurance.md
created: 2026-12-23
---

## [F-001] Old Age Security offset given as allowed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- severity: major
- status: open
- locus: legal limits
- claim: The page said Ontario caps the reduction for Old Age Security.
- evidence: Pension Benefits Act, s. 54(3): a plan whose registration was applied for from January 1, 1988 may not reduce a pension for Old Age Security; s. 54(4) excepts successor plans.
- proposed_action: Corrected, with the CPP limit of Regulation 909, s. 50.
- applied: true
- fingerprint: 12a23b1249fe

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected, with the CPP limit of Regulation 909, s. 50.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: formulas, legal limits, reasons and difficulties; every worked example recomputed in code
- sources_checked: Treas. Reg. 1.401(l)-3(b), sha256:811c0b03d1becea6801176632655ac1ca01a9bd73d07817ced78142c4e4f2940 — https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-26?chapter=I&subchapter=A&part=1&section=1.401(l)-3; Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, s. 54, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08; Ontario Regulation 909 (General) under the Pension Benefits Act, s. 50, consolidation from July 1, 2026, sha256:7a6dd4efa9d80dc62434382b2f2f5114fff72fc9d8564e9db1ea949be4ff2652 — https://www.ontario.ca/laws/regulation/900909; SOA RET 101 November 2025 model solutions, Q3, sha256:e90363235374c66912ee24a1630759eaf8cb30df300cd507f74b68a25e56620b — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ret101-solutions.pdf; Exam RET 101 curated past exam solutions, RETDAC/U Spring 2022 Q13, Fall 2021 Q10, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf
