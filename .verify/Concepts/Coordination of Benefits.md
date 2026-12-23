---
target: Concepts/Coordination of Benefits.md
created: 2026-12-23
---

## [F-001] Maintenance of benefits claimed for several states
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: United States, maintenance of benefits
- claim: Some states let a secondary plan pay less than standard coordination would.
- evidence: The only rule read is Minnesota Rules 2742.0400, subp. 4C and 5. The NAIC model (section 7) lets a secondary plan reduce its payment only so that the total does not exceed 100% of the allowable expense. The sentence now names Minnesota alone.
- source_rank: 2
- applied: true
- fingerprint: 2512ed782a23

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this pass.

## [F-002] Claim data section has no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Effect on claim data
- claim: Experience with many secondary claims understates what the same members would cost if the plan paid first.
- evidence: None of the sources (CLHIA G4, NAIC MO-120, Minnesota rules) discusses claim experience. The section was removed.
- source_rank: 3
- applied: true
- fingerprint: ca28adf01637

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page in this pass.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: G4 sections 3-6 line by line, NAIC MO-120 sections 6-7, Minnesota 2742.0400 subp. 4-5; examples recomputed; links; objective lines of GH-201C, F1GB and GB-M2
- sources_checked: CLHIA Guideline G4, Coordination of Benefits: Group Health and Dental (2016), sections 3-6 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G4.pdf (sha256 965f5c51321ea5a79b1be2baab85f9844f1e5e68a74399f85145c28fb1ae6491); Understanding the Coordination of Benefits (CLHIA), scenarios 4, 6, 11 — https://www.clhia.ca/cob (sha256 643f63133689211804bbb63eb95e24918e1ddf169c80e902c4e9bb3eb1f740c1); NAIC Coordination of Benefits Model Regulation, MO-120 (October 2013), sections 3, 6, 7 — https://content.naic.org/sites/default/files/model-law-120.pdf (sha256 6d78fdb47d3a1dc27d97371547c43e82b1c6af7f20c570decf8943c208cc1d21); Minnesota Rules 2742.0400, subparts 4C and 5 — https://www.revisor.mn.gov/rules/2742.0400/ (sha256 1100422573fb023dcc164668e3421e00227a64c6e8dbca57d23232aada1b8004)

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Second read, sentence by sentence: every statement traced to a source below, to arithmetic from one, or to an example; unsupported sentences cut or reworded. Earlier checks: G4 sections 3-6 line by line, NAIC MO-120 sections 6-7, Minnesota 2742.0400 subp. 4-5; examples recomputed; links; objective lines of GH-201C, F1GB and GB-M2
- sources_checked: CLHIA Guideline G4, Coordination of Benefits: Group Health and Dental (2016), sections 3-6 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G4.pdf (sha256 965f5c51321ea5a79b1be2baab85f9844f1e5e68a74399f85145c28fb1ae6491); Understanding the Coordination of Benefits (CLHIA), scenarios 4, 6, 11 — https://www.clhia.ca/cob (sha256 643f63133689211804bbb63eb95e24918e1ddf169c80e902c4e9bb3eb1f740c1); NAIC Coordination of Benefits Model Regulation, MO-120 (October 2013), sections 3, 6, 7 — https://content.naic.org/sites/default/files/model-law-120.pdf (sha256 6d78fdb47d3a1dc27d97371547c43e82b1c6af7f20c570decf8943c208cc1d21); Minnesota Rules 2742.0400, subparts 4C and 5 — https://www.revisor.mn.gov/rules/2742.0400/ (sha256 1100422573fb023dcc164668e3421e00227a64c6e8dbca57d23232aada1b8004)
