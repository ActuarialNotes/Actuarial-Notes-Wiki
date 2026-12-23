---
target: Concepts/Model Efficiency.md
created: 2026-12-23
---

## [F-001] Cluster modelling shown as suited to tails
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: major
- status: open
- locus: techniques table, cluster modelling row
- claim: Cluster modelling is best suited to means and tails.
- evidence: The 2011 study (pp. 39, 41) found cluster errors of 0.8% at the mean, 1.5% at CTE70 and 4.2% at CTE95.
- source_rank: 2
- proposed_action: The row now says means, with larger errors in the tail.
- applied: true
- fingerprint: ef556f633f7d

## [F-002] When to repeat the test has no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: Evaluating a technique
- claim: The test is repeated when the business or the market changes.
- evidence: The 2011 study (p. 11) asks for a periodic demonstration that the extra scenarios in transfer scenario order are enough. It doesn't mention changes in the business or market.
- source_rank: 2
- proposed_action: The sentence now says what the study says, and the Valuation Manual is dated 2026.
- applied: true
- fingerprint: 325a5cef9e56

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page: The row now says means, with larger errors in the tail.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page: The sentence now says what the study says, and the Valuation Manual is dated 2026.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: techniques table, understatement point and VM-20 rule; run times recomputed (500,000; 225,000; 55%)
- sources_checked: Ernst & Young for the SOA, Model Efficiency study (2011), pp. 4-15, 39-48 — https://www.soa.org/globalassets/assets/files/research/projects/research-2011-11-model-eff-report.pdf (sha256 2e750d09ec1e5e36825f3782b2344a4629692e8b047240aa92810c401987cca4); NAIC Valuation Manual, 2026 edition, VM-20 section 2.G, pp. 20-4 to 20-5 — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_current_edition.pdf (sha256 6613dea507978eab74b2ca756f59ee2abe3c8142aa404bff27affd8aeee29d40)
