---
target: Concepts/Commercial Insurance Premium.md
created: 2026-12-23
---

## [F-001] Schedule credit advice too strong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- severity: nit
- status: open
- locus: trap card
- claim: The schedule credit should then be withdrawn.
- evidence: Werner & Modlin (PDF p.310) says only that the same effect must not be counted in both schedule and experience rating. A smaller credit also meets that.
- source_rank: 1
- proposed_action: Say cut back or withdrawn.
- applied: true
- fingerprint: 81bf41f57d44

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: manual, estimated and audited premium recomputed in code; each rating factor read in Werner & Modlin, IBC or TDI; underwriting cycle read in the SOA study note; every link opened
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF pp.28, 41-45, 309-312 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c); Insurance Bureau of Canada, How business insurance rates are set, six factors; co-insurance — https://ibc.ca/insurance-basics/business/how-business-insurance-rates-are-set (sha256 a38c7f524c42244e40397ed0eff2a209adeaf61b8042e73276524e9b066dddf1); Texas Department of Insurance, Commercial property insurance guide, Saving money — https://www.tdi.texas.gov/pubs/consumer/cb021.html (sha256 c485b948ac74f8b10b2315cb31d450b4ff069780e204472c38a52a005a7b72d4); SOA, General Insurance Operations (Study Note, May 2025), underwriting cycle section — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-operations.pdf (sha256 8c08a87d1564bbc3745ba4bb69e18fdcf361c85eb2135ddbb4f94d84b4130bd2); NCCI form WC 00 00 00 C (Ed. 1-15), copy published by the North Carolina Rate Bureau, Part Five E and G — https://webha.ncrb.org/Portals/0/ncrb/workers%20comp%20services/WC%20Endorsements/WC_00_00_00_C.pdf (sha256 859f3b76b855df640165823d0b23014c8393b22c8fe86c943e81718110794050)

## [F-002] Large deductible effect overstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- severity: nit
- status: open
- locus: Estimated and final premium, largest accounts
- claim: A large deductible policy leaves most claims with the insured.
- evidence: Werner & Modlin, Large Deductible Policies, says a significant proportion of claims fall entirely within the deductible, not most of them. The statement on how risks in a class differ was also reworded to what PDF p.42 says.
- source_rank: 1
- proposed_action: Say many claims.
- applied: true
- fingerprint: 94ea166b5c10

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence, table cell and card reread against the cited sources; statements no source supported were cut or reworded; worked numbers unchanged since the previous pass
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF pp.28, 41-45, 309-312 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c); Insurance Bureau of Canada, How business insurance rates are set, six factors; co-insurance — https://ibc.ca/insurance-basics/business/how-business-insurance-rates-are-set (sha256 a38c7f524c42244e40397ed0eff2a209adeaf61b8042e73276524e9b066dddf1); Texas Department of Insurance, Commercial property insurance guide, Saving money — https://www.tdi.texas.gov/pubs/consumer/cb021.html (sha256 c485b948ac74f8b10b2315cb31d450b4ff069780e204472c38a52a005a7b72d4); SOA, General Insurance Operations (Study Note, May 2025), underwriting cycle section — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-operations.pdf (sha256 8c08a87d1564bbc3745ba4bb69e18fdcf361c85eb2135ddbb4f94d84b4130bd2); NCCI form WC 00 00 00 C (Ed. 1-15), copy published by the North Carolina Rate Bureau, Part Five E and G — https://webha.ncrb.org/Portals/0/ncrb/workers%20comp%20services/WC%20Endorsements/WC_00_00_00_C.pdf (sha256 859f3b76b855df640165823d0b23014c8393b22c8fe86c943e81718110794050)
