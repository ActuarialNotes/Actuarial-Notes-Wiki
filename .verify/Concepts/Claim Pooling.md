---
target: Concepts/Claim Pooling.md
created: 2026-12-23
---

## [F-001] Link label promises stop-loss insurance
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Pooling and stop-loss insurance, first sentence
- claim: "Stop-loss insurance" links to Self-Insurance Funding.
- evidence: Self-Insurance Funding covers how a self-insurer funds its retained claims, mostly in property and casualty, and does not explain specific stop-loss. The link now sits on "self-insured".
- source_rank: 4
- applied: true
- fingerprint: 4a83db482c09

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this pass.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Fuhrer p. 10, Victor, Empire, iA 2026 thresholds, CIA credibility formula, SOA stop-loss; example recomputed (416.67, 361.11, 406.11); links
- sources_checked: A Practical Approach to Assigning Credibility for Group Medical Insurance Pricing (Fuhrer, SOA, December 2015), pp. 10-11 — https://www.soa.org/globalassets/assets/files/research/research-2015-practical-approach-assigning-credibility-group-medical.pdf (sha256 b2c41c7aa7f14d066c0a81990dca632d7e87ed8e8895cffd6b56070303ca3e67); Large Claim Pooling information sheet (Victor Group Benefits, 2021), p. 1 — https://www.victorinsurance.ca/content/dam/victor/canada/documents/english/highlight-sheets/group-benefits/Victor_InfoSheetLargeClaimPooling_E.pdf (sha256 2ff26ffedf0c6c6965efeeb04cdbdb4a8f78a9d9e3a914b90b4529b9e479fc04); Healthcare Pooling Administrative Guidelines (Empire Life, January 2018), p. 2 — https://www.empire.ca/sites/default/files/2018-03/HealthcarePoolingAdminGuidelines-EN-FINAL-JAN2018.pdf (sha256 5952a7733e342bfa026f7bd972eb5816931ffed66489cb2842b6949c0c06bd02); Drug insurance in Quebec: pooling terms and conditions for 2026 (iA, 2025-12-11), table — https://iatoday.ia.ca/publications/2025-12-11/drug-insurance-in-quebec-pooling-terms-and-conditions-for-2026 (sha256 67ed1c8e86e9dc55242a65d88d8701795948e32e10c05b892fb06461ec1df944); Study Note: Experience rating on group health insurance (CIA, May 2023), credibility section — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36313&fid=17207 (sha256 02758169109e63be01326d0337546440590674cea12ec953e2cadaa3f848ac12); The Role of the Actuary in Self-Insurance (SOA, May 2018), pp. 29-31, 41-42 — https://www.soa.org/globalassets/assets/files/communities/health/archived/2018/self-insurance-strategic-report.zip (sha256 33fca5b77038daec558bc916a045551c8552a71f2bf657624b7a14131b29881f)

## [F-002] Pooling said to belong to insured groups only
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Pooling and stop-loss insurance
- claim: Pooling is part of an insured group's rating.
- evidence: iA Financial Group (2025-12-11) says the Quebec drug pooling formula applies whether the group is insured or not, and that it offers pooling to groups funded on a retention or ASO basis. The sentence was removed.
- source_rank: 3
- applied: true
- fingerprint: 5929f2c35879

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page in this pass.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Second read, sentence by sentence: every statement traced to a source below, to arithmetic from one, or to an example; unsupported sentences cut or reworded. Earlier checks: Fuhrer p. 10, Victor, Empire, iA 2026 thresholds, CIA credibility formula, SOA stop-loss; example recomputed (416.67, 361.11, 406.11); links
- sources_checked: A Practical Approach to Assigning Credibility for Group Medical Insurance Pricing (Fuhrer, SOA, December 2015), pp. 10-11 — https://www.soa.org/globalassets/assets/files/research/research-2015-practical-approach-assigning-credibility-group-medical.pdf (sha256 b2c41c7aa7f14d066c0a81990dca632d7e87ed8e8895cffd6b56070303ca3e67); Large Claim Pooling information sheet (Victor Group Benefits, 2021), p. 1 — https://www.victorinsurance.ca/content/dam/victor/canada/documents/english/highlight-sheets/group-benefits/Victor_InfoSheetLargeClaimPooling_E.pdf (sha256 2ff26ffedf0c6c6965efeeb04cdbdb4a8f78a9d9e3a914b90b4529b9e479fc04); Healthcare Pooling Administrative Guidelines (Empire Life, January 2018), p. 2 — https://www.empire.ca/sites/default/files/2018-03/HealthcarePoolingAdminGuidelines-EN-FINAL-JAN2018.pdf (sha256 5952a7733e342bfa026f7bd972eb5816931ffed66489cb2842b6949c0c06bd02); Drug insurance in Quebec: pooling terms and conditions for 2026 (iA, 2025-12-11), table — https://iatoday.ia.ca/publications/2025-12-11/drug-insurance-in-quebec-pooling-terms-and-conditions-for-2026 (sha256 67ed1c8e86e9dc55242a65d88d8701795948e32e10c05b892fb06461ec1df944); Study Note: Experience rating on group health insurance (CIA, May 2023), credibility section — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36313&fid=17207 (sha256 02758169109e63be01326d0337546440590674cea12ec953e2cadaa3f848ac12); The Role of the Actuary in Self-Insurance (SOA, May 2018), pp. 29-31, 41-42 — https://www.soa.org/globalassets/assets/files/communities/health/archived/2018/self-insurance-strategic-report.zip (sha256 33fca5b77038daec558bc916a045551c8552a71f2bf657624b7a14131b29881f)

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The rest of the page was already checked and hasn't changed; the new section was read against the source and its example recomputed. 452,000 and 830,000 agree.
- sources_checked: CIA, educational note 226088, Valuation of Group Life and Health Policy Liabilities, sections 3, 4.6 and 8.1, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430; Victor Group Benefits, Large Claim Pooling information sheet (2021), sha256:2ff26ffedf0c6c6965efeeb04cdbdb4a8f78a9d9e3a914b90b4529b9e479fc04 — https://www.victorinsurance.ca/content/dam/victor/canada/documents/english/highlight-sheets/group-benefits/Victor_InfoSheetLargeClaimPooling_E.pdf; A Practical Approach to Assigning Credibility for Group Medical Insurance Pricing (Fuhrer, SOA, December 2015), pp. 10-11 — https://www.soa.org/globalassets/assets/files/research/research-2015-practical-approach-assigning-credibility-group-medical.pdf (sha256 b2c41c7aa7f14d066c0a81990dca632d7e87ed8e8895cffd6b56070303ca3e67); Large Claim Pooling information sheet (Victor Group Benefits, 2021), p. 1 — https://www.victorinsurance.ca/content/dam/victor/canada/documents/english/highlight-sheets/group-benefits/Victor_InfoSheetLargeClaimPooling_E.pdf (sha256 2ff26ffedf0c6c6965efeeb04cdbdb4a8f78a9d9e3a914b90b4529b9e479fc04); Healthcare Pooling Administrative Guidelines (Empire Life, January 2018), p. 2 — https://www.empire.ca/sites/default/files/2018-03/HealthcarePoolingAdminGuidelines-EN-FINAL-JAN2018.pdf (sha256 5952a7733e342bfa026f7bd972eb5816931ffed66489cb2842b6949c0c06bd02); Drug insurance in Quebec: pooling terms and conditions for 2026 (iA, 2025-12-11), table — https://iatoday.ia.ca/publications/2025-12-11/drug-insurance-in-quebec-pooling-terms-and-conditions-for-2026 (sha256 67ed1c8e86e9dc55242a65d88d8701795948e32e10c05b892fb06461ec1df944); Study Note: Experience rating on group health insurance (CIA, May 2023), credibility section — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36313&fid=17207 (sha256 02758169109e63be01326d0337546440590674cea12ec953e2cadaa3f848ac12); The Role of the Actuary in Self-Insurance (SOA, May 2018), pp. 29-31, 41-42 — https://www.soa.org/globalassets/assets/files/communities/health/archived/2018/self-insurance-strategic-report.zip (sha256 33fca5b77038daec558bc916a045551c8552a71f2bf657624b7a14131b29881f)
