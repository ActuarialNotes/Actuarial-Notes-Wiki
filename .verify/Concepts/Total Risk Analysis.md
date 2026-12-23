---
target: Concepts/Total Risk Analysis.md
created: 2026-12-23
---

## [F-001] Projection risk said not to fall with group size
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: major
- status: open
- locus: The two risks, last paragraph
- claim: Its projection risk does not shrink in the same way, because a wrong trend assumption affects every member.
- evidence: SOA Research Institute, Calculated Risk (January 2025), p. 36: the standard deviation of the starting value is 5.0 / sqrt(40,000) = 2.5%, so that part of projection risk does fall with group size. Only the assumption risk is measured separately.
- source_rank: 2
- applied: true
- fingerprint: 8ddb5bda9cfb

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this pass.

## [F-002] Trend guarantee and stop-loss effects overstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Using the result
- claim: A trend guarantee reduces projection risk, while stop-loss cover reduces random variation.
- evidence: The report (p. 41) recommends both without splitting them this way. It says the guarantee gives back administrator fees and is unlikely to offset the extra cost entirely, and on p. 38 it suggests stop-loss to reduce variance in the projection.
- source_rank: 2
- applied: true
- fingerprint: 6d1b25bd9f9a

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
- confidence: medium
- checks_run: Equation 1.1, four steps, case study pp. 31-41, limits pp. 12-14; example recomputed (16.62; 3.55%; 12.13%); links
- sources_checked: Calculated Risk: Driving Decisions Using the 5/50 Research (SOA Research Institute, January 2025), pp. 10-12 (steps, Eq. 1.1), 31-41 (case study), 42-43 (limits) — https://www.soa.org/globalassets/assets/files/resources/research-report/2023/calculated-risk-driving.pdf (sha256 f06ba62a93a158f8962d1c1f5749b148a38944c88aa46ccc6f48c710340fde09)

## [F-003] Assumptions of the method misstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Using the result, last paragraph
- claim: The method assumes that members' costs are independent, and member costs are heavily skewed.
- evidence: Calculated Risk (January 2025), pp. 13-14: the report treats a group as a random sample, says the distribution may be skewed when N is small, and leaves out reputation risk unless the analyst assigns it a value. The independence it names is between the projection's variables. The page now follows it.
- source_rank: 2
- applied: true
- fingerprint: 12077e0a5d3f

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page in this pass.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Second read, sentence by sentence: every statement traced to a source below, to arithmetic from one, or to an example; unsupported sentences cut or reworded. Earlier checks: Equation 1.1, four steps, case study pp. 31-41, limits pp. 12-14; example recomputed (16.62; 3.55%; 12.13%); links
- sources_checked: Calculated Risk: Driving Decisions Using the 5/50 Research (SOA Research Institute, January 2025), pp. 10-14 (steps, Eq. 1.1, limits), 31-41 (case study), 42-43 — https://www.soa.org/globalassets/assets/files/resources/research-report/2023/calculated-risk-driving.pdf (sha256 f06ba62a93a158f8962d1c1f5749b148a38944c88aa46ccc6f48c710340fde09)
