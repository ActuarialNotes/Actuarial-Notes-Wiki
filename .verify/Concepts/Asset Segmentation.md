---
target: Concepts/Asset Segmentation.md
created: 2026-12-23
---

## [F-001] Typical segments have no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: list after the opening
- claim: A typical plan backs payout annuities with long bonds and deferred annuities with shorter assets.
- evidence: No source read lists segments by product. The 2025 SOA report (p. 10) says assets without defined cash flows, such as equities, were historically held in surplus.
- source_rank: 3
- proposed_action: The list is replaced with the point on surplus.
- applied: true
- fingerprint: a895bd625de0

## [F-002] Three statements with no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: opening section, Practice and the trap
- claim: A separate account is set apart, small portfolios are harder to diversify, and solvency is judged for the whole company.
- evidence: The 2025 SOA report (p. 15) says only that the portfolios are informal and all assets back all liabilities in the general account.
- source_rank: 3
- proposed_action: The three statements are cut and the trap uses the report's wording.
- applied: true
- fingerprint: 6fa33a8081ae

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page: The list is replaced with the point on surplus.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page: The three statements are cut and the trap uses the report's wording.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: definition, uses, VM-20 rules and survey figures; example recomputed (49; 29.4; 19.6; 3.6)
- sources_checked: American Academy of Actuaries glossary, Asset Segmentation Plans — https://actuary.org/glossary/asset-segmentation-plans/ (sha256 6b02f7adbdb74c4d44194adcd2434f66da445e25efa3ae99c474be533a9a9e5f); Attwood and Ohman, Segmentation of Insurance Company General Accounts, abstract — https://casact.org/abstract/segmentation-insurance-company-general-accounts (sha256 5fd9bfcc2d35ca8b874e6965cebe1ed267b45dfe640c3cca2feed822443797dd); SOA, ALM practitioners report (2025), pp. 10, 15 — https://www.soa.org/globalassets/assets/files/resources/research-report/2025/alm-practitioners-report.pdf (sha256 9aeebae715cdd63a22b57a12dfc77a7308832b4fb2e5f2d38b95b90cdf459748); NAIC Valuation Manual, 2026 edition, VM-01 "model segment"; VM-20 sections 7.A.1 (p. 20-31) and 7.D.2 (p. 20-34) — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_current_edition.pdf (sha256 6613dea507978eab74b2ca756f59ee2abe3c8142aa404bff27affd8aeee29d40); SOA, overview of nonguaranteed elements (2022), pp. 8-9 (credited rates and backing assets) — https://www.soa.org/globalassets/assets/files/resources/research-report/2022/overview-nges.pdf (sha256 dc0ffed493365b83444eca4c642f5db7ccf2a58b664f474f66b0a52b7311be75)
