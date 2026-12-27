---
target: Concepts/Rate Filing.md
created: 2026-12-23
---

## [F-001] How increases combine isn't stated by the rule
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: Affordable Care Act, last paragraph and example
- claim: An earlier increase is added, and the example compounds it to 16.6%.
- evidence: 45 CFR 154.200(c) says an increase below the threshold is "combined with" those of the preceding 12 months and gives no method. Added, the example is 16.2%; compounded, 16.6%.
- source_rank: 2
- proposed_action: The page says the rule gives no method, and the example shows both. The answer is the same.
- applied: true
- fingerprint: c2608d56778a

## [F-002] Whose contract review the certification goes with
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: Medicaid managed care
- claim: The certification goes to CMS with the state's review of the contracts.
- evidence: 42 CFR 438.7(a) has the state submit certifications to CMS concurrent with CMS's review and approval of the contracts.
- source_rank: 2
- proposed_action: The sentence now says CMS reviews the certification at the same time as the contracts.
- applied: true
- fingerprint: 26980a5ea0f5

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page: The page says the rule gives no method, and the example shows both. The answer is the same.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page: The sentence now says CMS reviews the certification at the same time as the contracts.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: each rule against the regulation in force; example recomputed both ways
- sources_checked: 45 CFR 154.200, (a)-(c), unchanged in the eCFR on 2026-12-01 — https://www.law.cornell.edu/cfr/text/45/154.200 (sha256 2caabf5ae5445b8b986224dabe11596bc7e523f64291bbaa9b16967addeede81); 45 CFR 154.215, (a)-(h), unchanged in the eCFR on 2026-12-01 — https://www.law.cornell.edu/cfr/text/45/154.215 (sha256 eb80454b4c1dec03bdb0da6081a2acdb383e5d64612cbd3b157a3633f217ec38); 42 USC 300gg-94, (a) — https://www.law.cornell.edu/uscode/text/42/300gg-94 (sha256 0c02e07f9e05290f19a91eaea97799ce0ad6b0aca5edbb7766482dc6adc19fe2); 42 CFR 422.254, unchanged in the eCFR on 2026-12-01 — https://www.govinfo.gov/content/pkg/CFR-2024-title42-vol3/xml/CFR-2024-title42-vol3-sec422-254.xml (sha256 6be781e680d9cecd93731d94a57adba1d0f3cd4e966d49042f889afe825d3476); 42 CFR 422.256, unchanged in the eCFR on 2026-12-01 — https://www.govinfo.gov/content/pkg/CFR-2024-title42-vol3/xml/CFR-2024-title42-vol3-sec422-256.xml (sha256 def1f62bae15a7d192364aff16150485f3c5c80fdbfa7540a39a568fa29c7073); 42 CFR 438.7, unchanged in the eCFR on 2026-12-01 — https://www.govinfo.gov/content/pkg/CFR-2024-title42-vol4/xml/CFR-2024-title42-vol4-sec438-7.xml (sha256 e6fd7d26586f1406a64f6c4147040bfda7edcc099b4f79ae2901f328ca3d82ff); ASOP No. 49, section 2.1 — https://www.actuarialstandardsboard.org/wp-content/uploads/2015/03/asop049_179.pdf (sha256 fdfc7d05a5ecd3bb2b78c1440b472a70c21b167cd180098fd071e8a039c9f993)
