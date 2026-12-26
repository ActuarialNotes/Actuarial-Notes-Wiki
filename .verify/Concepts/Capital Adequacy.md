---
target: Concepts/Capital Adequacy.md
created: 2026-12-23
---

## [F-001] Level rating agencies prefer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: stakeholder table, rating agencies row
- claim: Rating agencies want enough for the rating held.
- evidence: Conning (p. 17) says more capital is generally the favoured position from a rating agency's perspective.
- source_rank: 2
- proposed_action: The cell now says the more the better.
- applied: true
- fingerprint: 902f7cbd3f13

## [F-002] BCAR isn't a simple division
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: Measures of adequacy, item 2
- claim: Risk-based ratios, BCAR included, divide available capital by a formula amount.
- evidence: Today's BCAR is available capital less net required capital, as a percentage of available capital, so the general description doesn't fit it.
- source_rank: 4
- proposed_action: The sentence now says these ratios compare available capital with a formula amount.
- applied: true
- fingerprint: a971590a303b

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page: The cell now says the more the better.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page: The sentence now says these ratios compare available capital with a formula amount.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: stakeholder table row by row, measures, OSFI criteria in the 2025 guideline; example recomputed (12%, 14%)
- sources_checked: Conning, multistakeholder approach to capital adequacy, pp. 3-20 — https://www.soa.org/globalassets/assets/files/pubs/apf0702_01.pdf (sha256 818a7df694672fafa14bb14abded7526b9172c33eb4442647b1da811928c1635); SOA, ERM191 study note (2025), pp. 6-9 — https://www.soa.org/globalassets/assets/files/resources/research-report/2025/erm191.pdf (sha256 3681add9e951267517e21b74d1d97df89dbc0ff1913b0f38d76c15ee78c02993); OSFI Guideline A-4 (2025), part I — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/regulatory-capital-internal-capital-targets-2025 (sha256 7f02589930c11db296461f6126d0e82af09e255f5ecd655ada5853ec8af3e53c)

## [F-003] Capital linked to a page about a different measure
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T01:00Z/chkm
- date: 2026-12-24
- severity: nit
- status: open
- locus: Opening sentence
- claim: The word capital, described in the next sentence as assets less liabilities, opens Capital Available.
- evidence: Capital Available is the regulatory amount after adjustments and deductions. The Capital page defines capital as assets less liabilities.
- source_rank: 4
- proposed_action: Link the opening word to Capital, and link available capital, under Risk-based ratios, to Capital Available.
- applied: true
- fingerprint: d6ba6d1ce1de

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T01:00Z/chkm
- date: 2026-12-24
- resolves: F-003
- status: resolved
- note: Corrected on the page in this check.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T01:00Z/chkm
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Link check only. With links reduced to the words they show, the page is the same as the version verified on 2026-12-23. The opening link now goes to Capital, which gives the same definition, and available capital under Risk-based ratios goes to Capital Available.
- sources_checked: Conning, multistakeholder approach to capital adequacy, pp. 3-20 — https://www.soa.org/globalassets/assets/files/pubs/apf0702_01.pdf (sha256 818a7df694672fafa14bb14abded7526b9172c33eb4442647b1da811928c1635); SOA, ERM191 study note (2025), pp. 6-9 — https://www.soa.org/globalassets/assets/files/resources/research-report/2025/erm191.pdf (sha256 3681add9e951267517e21b74d1d97df89dbc0ff1913b0f38d76c15ee78c02993); OSFI Guideline A-4 (2025), part I — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/regulatory-capital-internal-capital-targets-2025 (sha256 7f02589930c11db296461f6126d0e82af09e255f5ecd655ada5853ec8af3e53c)
- note: The sources were not opened again.
