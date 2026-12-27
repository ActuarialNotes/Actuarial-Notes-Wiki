---
target: Concepts/Health Care Spending Account.md
created: 2026-12-24
---

## [F-001] An account may state a different order of payment
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- severity: nit
- status: open
- locus: first paragraph
- claim: The guideline has the account pay last, after every other group plan.
- evidence: Guideline G4 makes this the rule unless the account's terms say otherwise.
- proposed_action: Add the exception.
- applied: false
- fingerprint: b5c08c2f31f4

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Risk test, 12-month limit and the rule against carrying forward both credits and expenses read in paragraphs 14 to 17; examples recomputed.
- sources_checked: Canada Revenue Agency, IT-529, Flexible Employee Benefit Programs, paragraphs 14 to 17 (archived) — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it529/archived-flexible-employee-benefit-programs.html; CLHIA, Guideline G4, Coordination of Benefits, sha256:965f5c51321ea5a79b1be2baab85f9844f1e5e68a74399f85145c28fb1ae6491 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G4.pdf; Canada Revenue Agency, T4130, Employers' Guide: Taxable Benefits and Allowances, on group insurance, private health services plans and recreational facilities — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4130/employers-guide-taxable-benefits-allowances.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The page now says that the account's own terms may set another order.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The changed sentence was compared with guideline G4. The rest of the page is unchanged since it was verified.
- sources_checked: Canada Revenue Agency, IT-529, Flexible Employee Benefit Programs, paragraphs 14 to 17 (archived) — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it529/archived-flexible-employee-benefit-programs.html; CLHIA, Guideline G4, Coordination of Benefits, sha256:965f5c51321ea5a79b1be2baab85f9844f1e5e68a74399f85145c28fb1ae6491 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G4.pdf; Canada Revenue Agency, T4130, Employers' Guide: Taxable Benefits and Allowances, on group insurance, private health services plans and recreational facilities — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4130/employers-guide-taxable-benefits-allowances.html
