---
target: Concepts/Capital Management.md
created: 2026-12-23
---

## [F-001] Reinsurance effect on available capital
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: tools table, reinsurance row
- claim: Reinsurance lowers available capital by the reinsurer's charge.
- evidence: Milliman 2020 (PDF pp. 5, 33) finds that the reinsurer's margin reduces the capital generated over time.
- source_rank: 3
- proposed_action: The cell now says less is generated later, by the reinsurer's margin.
- applied: true
- fingerprint: ca1a71bf5f0c

## [F-002] U.S. target level tied to a rating
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: U.S. levels
- claim: An insurer often ties its target to the credit rating it wants.
- evidence: ERM191 (p. 9) gives avoiding regulatory action and the insurer's place among its peers. Conning (p. 18) gives avoiding a downgrade.
- source_rank: 2
- proposed_action: The sentence now gives those three reasons.
- applied: true
- fingerprint: 12bbb8007885

## [F-003] Superseded guideline and the board's role
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: Policy step; Canadian levels
- claim: The board sets the policy, and Guideline A-4 is undated.
- evidence: The A-4 in force took effect on January 1, 2025. It lists what the capital policy states and refers to another guideline for the board's role. An insurer also informs OSFI when it has already fallen below its internal target.
- source_rank: 2
- proposed_action: The guideline is dated, the policy step no longer names the board, and the notice rule covers both cases.
- applied: true
- fingerprint: 2400d3f21f08

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page: The cell now says less is generated later, by the reinsurer's margin.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page: The sentence now gives those three reasons.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page: The guideline is dated, the policy step no longer names the board, and the notice rule covers both cases.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: OSFI levels in the 2025 A-4, each cell of the tools table, reinsurance figures; example recomputed (125%, 140.95%, 1,312.5, 167.5)
- sources_checked: OSFI Guideline A-4, Regulatory Capital and Internal Capital Targets (2025), parts II-IV — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/regulatory-capital-internal-capital-targets-2025 (sha256 7f02589930c11db296461f6126d0e82af09e255f5ecd655ada5853ec8af3e53c); OSFI Minimum Capital Test guideline (2026), ch. 1-2 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026 (sha256 74d11762c0bbda56f03d5ffb17d43f43169f5918ec668a04e4da048c375fbe61); OSFI LICAT 2025, ch. 1 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements (sha256 38eed5f9aad2d73c39b4991d1273fdee0644dcf460c2c904e090d4894bcbdf73); SOA, ERM191 study note (2025), pp. 6-9 — https://www.soa.org/globalassets/assets/files/resources/research-report/2025/erm191.pdf (sha256 3681add9e951267517e21b74d1d97df89dbc0ff1913b0f38d76c15ee78c02993); SOA, Economic Capital for Life Insurance Companies (2016), p. 26 — https://www.soa.org/globalassets/assets/files/research/projects/research-2016-economic-capital-life-insurance-report.pdf (sha256 a017087358c5fdda6cb39344b052e28a4af2ad6ffeab9a8a4bcb8efda3e880a7); Milliman, Reinsurance as a capital management tool for life insurers (2020), PDF pp. 5, 29-33 — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/PDFs/Articles/reinsurance-capital-management-life-insurers.pdf (sha256 9228001330f56f91418ac6d59683c3bed1c0bc6431b453531b8f20b458d53771); Conning, multistakeholder approach to capital adequacy, pp. 16-18 — https://www.soa.org/globalassets/assets/files/pubs/apf0702_01.pdf (sha256 818a7df694672fafa14bb14abded7526b9172c33eb4442647b1da811928c1635)
