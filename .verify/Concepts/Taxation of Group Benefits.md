---
target: Concepts/Taxation of Group Benefits.md
created: 2026-12-24
---

## [F-001] Québec's taxable amount includes the premium tax
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- severity: nit
- status: open
- locus: first example
- claim: In Québec, the $150 would be added to income for the provincial tax, making $175 a month.
- evidence: Section 37.0.1.2 of Québec's Taxation Act counts the premium and the tax relating to that premium. The $175 leaves out the 9% tax.
- proposed_action: Say that the figure ignores the 9% tax, or add it.
- applied: false
- fingerprint: a7d9e3ebc618

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Each row of the table read in the statutes and the CRA's guide; Ontario's 8% and Québec's 9% read; examples recomputed.
- sources_checked: Justice Canada, Income Tax Act, ss. 6(1)(a), 6(1)(e.1), 6(1)(f), 6(4), 248(1), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Canada Revenue Agency, T4130, Employers' Guide: Taxable Benefits and Allowances, on group insurance, private health services plans and recreational facilities — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4130/employers-guide-taxable-benefits-allowances.html; Canada Revenue Agency, IT-428, Wage Loss Replacement Plans, paragraphs 16 to 21 (archived) — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it428/archived-wage-loss-replacement-plans.html; Ontario, Retail Sales Tax: Insurance and benefits plans — https://www.ontario.ca/document/retail-sales-tax/insurance-and-benefits-plans; Québec, Act respecting the Québec sales tax (CQLR, c. T-0.1), ss. 507 to 524, consolidated to 15 October 2026, sha256:9c5b00e5f38c6c5a9fa897b84956b929c246fc7e10781597193f85d712f697f7 — https://www.legisquebec.gouv.qc.ca/en/document/cs/T-0.1; Québec, Taxation Act (CQLR, c. I-3), ss. 37.0.1.1 to 37.0.1.6 and 38, consolidated to 15 October 2026, sha256:aad026b369c353715d24b5e052253a86a52c398d391934e138bbf292c399bf81 — https://www.legisquebec.gouv.qc.ca/en/document/cs/I-3

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The page now says that the $175 is before the tax on premiums, which Québec also counts.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The changed line was compared with section 37.0.1.2 of Québec's Taxation Act. The rest of the page is unchanged since it was verified.
- sources_checked: Justice Canada, Income Tax Act, ss. 6(1)(a), 6(1)(e.1), 6(1)(f), 6(4), 248(1), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Canada Revenue Agency, T4130, Employers' Guide: Taxable Benefits and Allowances, on group insurance, private health services plans and recreational facilities — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4130/employers-guide-taxable-benefits-allowances.html; Canada Revenue Agency, IT-428, Wage Loss Replacement Plans, paragraphs 16 to 21 (archived) — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it428/archived-wage-loss-replacement-plans.html; Ontario, Retail Sales Tax: Insurance and benefits plans — https://www.ontario.ca/document/retail-sales-tax/insurance-and-benefits-plans; Québec, Act respecting the Québec sales tax (CQLR, c. T-0.1), ss. 507 to 524, consolidated to 15 October 2026, sha256:9c5b00e5f38c6c5a9fa897b84956b929c246fc7e10781597193f85d712f697f7 — https://www.legisquebec.gouv.qc.ca/en/document/cs/T-0.1; Québec, Taxation Act (CQLR, c. I-3), ss. 37.0.1.1 to 37.0.1.6 and 38, consolidated to 15 October 2026, sha256:aad026b369c353715d24b5e052253a86a52c398d391934e138bbf292c399bf81 — https://www.legisquebec.gouv.qc.ca/en/document/cs/I-3

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Checked the two lines changed since the last check, on Québec's tax on insurance premiums. Section 178 of Bill 99 replaces 9% with 9.975% in section 512 of the Québec sales tax act for a premium paid after December 31, 2026, and the budget's additional information gives the same rate and date. Both lines agree. The rest of the page is unchanged since the check of 2026-12-24, and its sources are kept.
- sources_checked: Justice Canada, Income Tax Act, ss. 6(1)(a), 6(1)(e.1), 6(1)(f), 6(4), 248(1), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Canada Revenue Agency, T4130, Employers' Guide: Taxable Benefits and Allowances, on group insurance, private health services plans and recreational facilities — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4130/employers-guide-taxable-benefits-allowances.html; Canada Revenue Agency, IT-428, Wage Loss Replacement Plans, paragraphs 16 to 21 (archived) — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it428/archived-wage-loss-replacement-plans.html; Ontario, Retail Sales Tax: Insurance and benefits plans — https://www.ontario.ca/document/retail-sales-tax/insurance-and-benefits-plans; Québec, Act respecting the Québec sales tax (CQLR, c. T-0.1), ss. 507 to 524, consolidated to 15 October 2026, sha256:9c5b00e5f38c6c5a9fa897b84956b929c246fc7e10781597193f85d712f697f7 — https://www.legisquebec.gouv.qc.ca/en/document/cs/T-0.1; Québec, Taxation Act (CQLR, c. I-3), ss. 37.0.1.1 to 37.0.1.6 and 38, consolidated to 15 October 2026, sha256:aad026b369c353715d24b5e052253a86a52c398d391934e138bbf292c399bf81 — https://www.legisquebec.gouv.qc.ca/en/document/cs/I-3; Québec, Bill 99 (2025, chapter 27), section 178, sha256:5e4af60198827a6ed25a2d9ff57897ea33ddd3ad8c8bc9a17b80087cd13e66a8 — https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/LoisAnnuelles/en/2025/2025C27A.PDF; Québec, Budget 2025-2026, Renseignements additionnels, p. A.75, sha256:252f83ab02871f5648c0c9d37730db5e9e9f77b8315b878a8dd1fab857f5c7e4 — https://www.finances.gouv.qc.ca/Budget_et_mise_a_jour/budget/documents/Budget2526_RenseignementsAdd.pdf
