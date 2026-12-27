---
target: Concepts/Provincial Health Plan.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Canada Health Act points on canada.ca; OHIP coverage, 153 days, no waiting period, daily amounts abroad; example recomputed (1,600; 58,400); links
- sources_checked: Canada Health Act Annual Report 2023-2024 (Health Canada), opening chapters — https://www.canada.ca/en/health-canada/services/publications/health-system-services/canada-health-act-annual-report-2023-2024.html (read on 2026-12-23 through WebFetch; no local copy to hash); Canada's health care system (Health Canada), whole page — https://www.canada.ca/en/health-canada/services/canada-health-care-system.html (read on 2026-12-23 through WebFetch; no local copy to hash); Canada Health Act (Health Canada), whole page — https://www.canada.ca/en/health-canada/services/health-care-system/canada-health-care-system-medicare/canada-health-act.html (read on 2026-12-23 through WebFetch; no local copy to hash); What OHIP covers (Ontario, updated 2026-11-09), whole page — https://www.ontario.ca/page/what-ohip-covers (sha256 d630f173c3414c68ae11a47f39f59b6e28dec042d0e9f0f4c9dcd0add42c5a6a); Apply for OHIP and get a health card (updated 2026-11-09), Who qualifies — https://www.ontario.ca/page/apply-ohip-and-get-health-card (sha256 37703d270375f6766644d8a59f8c7c8443358266d232b782ee3f6d6164818c4f); OHIP coverage while outside Canada (updated 2026-01-16), emergency services — https://www.ontario.ca/page/ohip-coverage-while-outside-canada (sha256 5e0865efcb503eb7d4d668f4a84f94200c8981f9789fbc443be794911c07229d); CLHIA Guideline G4 (2016), section 4, Government Health Plan — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G4.pdf (sha256 965f5c51321ea5a79b1be2baab85f9844f1e5e68a74399f85145c28fb1ae6491)

## [F-001] Statements about group plans and foreign bills had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: First example; Travel; Private group plans
- claim: A group health plan is the usual source of cover, a group plan is designed around the provincial plan, and the home rate can be far below the bill.
- evidence: None of the sources read says these. canada.ca says people without government benefits pay themselves or through private insurance, and the Canada Health Act report says only that the home province's rate applies abroad. The sentences were cut or reworded.
- source_rank: 1
- applied: true
- fingerprint: 2acac36b7fa8

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this pass.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Second read, sentence by sentence: every statement traced to a source below, to arithmetic from one, or to an example; unsupported sentences cut or reworded. Earlier checks: Canada Health Act points on canada.ca; OHIP coverage, 153 days, no waiting period, daily amounts abroad; example recomputed (1,600; 58,400); links
- sources_checked: Canada Health Act Annual Report 2023-2024 (Health Canada), opening chapters — https://www.canada.ca/en/health-canada/services/publications/health-system-services/canada-health-act-annual-report-2023-2024.html (read on 2026-12-23 through WebFetch; no local copy to hash); Canada's health care system (Health Canada), whole page — https://www.canada.ca/en/health-canada/services/canada-health-care-system.html (read on 2026-12-23 through WebFetch; no local copy to hash); Canada Health Act (Health Canada), whole page — https://www.canada.ca/en/health-canada/services/health-care-system/canada-health-care-system-medicare/canada-health-act.html (read on 2026-12-23 through WebFetch; no local copy to hash); What OHIP covers (Ontario, updated 2026-11-09), whole page — https://www.ontario.ca/page/what-ohip-covers (sha256 d630f173c3414c68ae11a47f39f59b6e28dec042d0e9f0f4c9dcd0add42c5a6a); Apply for OHIP and get a health card (updated 2026-11-09), Who qualifies — https://www.ontario.ca/page/apply-ohip-and-get-health-card (sha256 37703d270375f6766644d8a59f8c7c8443358266d232b782ee3f6d6164818c4f); OHIP coverage while outside Canada (updated 2026-01-16), emergency services — https://www.ontario.ca/page/ohip-coverage-while-outside-canada (sha256 5e0865efcb503eb7d4d668f4a84f94200c8981f9789fbc443be794911c07229d); CLHIA Guideline G4 (2016), section 4, Government Health Plan — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G4.pdf (sha256 965f5c51321ea5a79b1be2baab85f9844f1e5e68a74399f85145c28fb1ae6491)
