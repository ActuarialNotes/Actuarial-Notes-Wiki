---
target: Concepts/Corporate Taxation.md
created: 2026-12-23
---

## [F-001] Interest cap applied to a company that is probably exempt
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: major
- status: open
- locus: Main principles, item 1, and the first example
- claim: The United States caps net business interest at 30% of adjusted taxable income; the example applies the cap to a company with $10.0 million of revenue.
- evidence: 26 U.S.C. 163(j)(3) exempts a taxpayer that meets the gross receipts test, which Rev. Proc. 2025-32, section .30, sets at an average of $32,000,000 for 2026. The example's tax is unchanged, because its interest is also below the cap.
- source_rank: 3
- applied: true
- fingerprint: 1c8062d9d9ed

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page.

## [F-002] Canadian interest limit missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Main principles, item 1
- claim: Only the United States is said to limit interest.
- evidence: The Canada Revenue Agency T2 guide, ch. 2, describes the excessive interest and financing expenses limitation, generally 30% of adjusted taxable income for tax years starting on or after 1 January 2024.
- source_rank: 3
- applied: true
- fingerprint: b08b87212f0c

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against a source; worked figures recomputed; links and headings
- sources_checked: 26 U.S.C. 11, (b) — https://www.law.cornell.edu/uscode/text/26/11 (sha256 ea8be7a83f51e8ebdd52a838f26076e5c65647638c2247c1f9154e31d51bc96c); 26 U.S.C. 55, (b)(2) — https://www.law.cornell.edu/uscode/text/26/55 (sha256 abb9f5e491e892fdacce5f127bef4758a6e53ec4f6ab263966cfd1d77774cef8); 26 U.S.C. 163, (j) — https://www.law.cornell.edu/uscode/text/26/163 (sha256 53ffe40298098e81a13e4f8a61f807299bd7e9856ff9ce55aee0dc5b6e1b091d); 26 U.S.C. 172, (a)-(b) — https://www.law.cornell.edu/uscode/text/26/172 (sha256 5cffd82a0a58851e6380264431082592227ba58fa927227ce319d704817a0ab2); 26 U.S.C. 1211, (a) — https://www.law.cornell.edu/uscode/text/26/1211 (sha256 4d506f9dac40fd07e71776bf4a53f2803fba40ba992c40244703ff8bcb3577c3); PwC Tax Summaries, US: Taxes on corporate income (reviewed 17 Dec 2026), whole page — https://taxsummaries.pwc.com/united-states/corporate/taxes-on-corporate-income (sha256 7a237f6362be03b3b04e571ca1846f644e8daad35e4873ae0d0ecd7931ba2f57); IRS Publication 542, Corporations, estimated tax — https://www.irs.gov/publications/p542 (sha256 09f449373469f691e2aebcc7e343f05532b11cd76877d5fb81a5dd44be313084); PwC Tax Summaries, Canada: Taxes on corporate income (reviewed 16 Dec 2026), whole page — https://taxsummaries.pwc.com/canada/corporate/taxes-on-corporate-income (sha256 5151fcc0f9ac3e20f336a64c238a1b00b3d7abb15af1ca47b92c4ee326cea7db); PwC Tax Summaries, Canada: Income determination (reviewed 16 Dec 2026), capital gains — https://taxsummaries.pwc.com/canada/corporate/income-determination (sha256 96637b579ffd6c6ea2b145524cdd52ef563b7bb8ace83918d55b40cb77ac2b9a); PwC Tax Summaries, Canada: Deductions (reviewed 16 Dec 2026), losses — https://taxsummaries.pwc.com/canada/corporate/deductions (sha256 fb273d89c8e638acd3956b3a985d348a52584db68d4c12eb2bdf51db2d99f7e0); OpenStax: 2-1-business-structures, whole page — https://openstax.org/books/principles-finance/pages/2-1-business-structures (sha256 cbae6ffb7c3d6518e10dbc19a34d7335db1b51598b16f16b5215ecc34b21f314); IRS, Questions and Answers on the Section 163(j) limitation, Q2-Q3 — https://www.irs.gov/newsroom/questions-and-answers-about-the-limitation-on-the-deduction-for-business-interest-expense (sha256 98b0cacccb57174a24d7bd319bf7294a34cabdabe4533787408a1131fd7ba37a); IRS Rev. Proc. 2025-32, section .30 — https://www.irs.gov/pub/irs-drop/rp-25-32.pdf (sha256 e9ada115fb43a4af5ea326ca91edd40ab0bf29b9be01d2c13d7b8fa96214635b); Canada Revenue Agency, Corporation tax rates (modified 21 October 2026), read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-tax-rates.html; Canada Revenue Agency, T2 Corporation Income Tax Guide T4012, ch. 2, interest limitation rules (modified 28 May 2026), read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-2-page-2-t2-return.html; Canada Revenue Agency, T2 Corporation Income Tax Guide T4012, ch. 3, losses and section 112 dividends (modified 28 May 2026), read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-3-page-3-t2-return.html
- note: The 2026 rates were checked against the Canada Revenue Agency page as well as PwC. Alberta and Quebec rates, the U.S. state range and the EUR 750 million threshold rest on PwC alone.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against a source; worked figures recomputed; links and headings
- sources_checked: 26 U.S.C. 11, (b) — https://www.law.cornell.edu/uscode/text/26/11 (sha256 ea8be7a83f51e8ebdd52a838f26076e5c65647638c2247c1f9154e31d51bc96c); 26 U.S.C. 55, (b)(2) — https://www.law.cornell.edu/uscode/text/26/55 (sha256 abb9f5e491e892fdacce5f127bef4758a6e53ec4f6ab263966cfd1d77774cef8); 26 U.S.C. 163, (j) — https://www.law.cornell.edu/uscode/text/26/163 (sha256 53ffe40298098e81a13e4f8a61f807299bd7e9856ff9ce55aee0dc5b6e1b091d); 26 U.S.C. 172, (a)-(b) — https://www.law.cornell.edu/uscode/text/26/172 (sha256 5cffd82a0a58851e6380264431082592227ba58fa927227ce319d704817a0ab2); 26 U.S.C. 1211, (a) — https://www.law.cornell.edu/uscode/text/26/1211 (sha256 4d506f9dac40fd07e71776bf4a53f2803fba40ba992c40244703ff8bcb3577c3); PwC Tax Summaries, US: Taxes on corporate income (reviewed 17 Dec 2026), whole page — https://taxsummaries.pwc.com/united-states/corporate/taxes-on-corporate-income (sha256 7a237f6362be03b3b04e571ca1846f644e8daad35e4873ae0d0ecd7931ba2f57); IRS Publication 542, Corporations, estimated tax — https://www.irs.gov/publications/p542 (sha256 09f449373469f691e2aebcc7e343f05532b11cd76877d5fb81a5dd44be313084); PwC Tax Summaries, Canada: Taxes on corporate income (reviewed 16 Dec 2026), whole page — https://taxsummaries.pwc.com/canada/corporate/taxes-on-corporate-income (sha256 5151fcc0f9ac3e20f336a64c238a1b00b3d7abb15af1ca47b92c4ee326cea7db); PwC Tax Summaries, Canada: Income determination (reviewed 16 Dec 2026), capital gains — https://taxsummaries.pwc.com/canada/corporate/income-determination (sha256 96637b579ffd6c6ea2b145524cdd52ef563b7bb8ace83918d55b40cb77ac2b9a); PwC Tax Summaries, Canada: Deductions (reviewed 16 Dec 2026), losses — https://taxsummaries.pwc.com/canada/corporate/deductions (sha256 fb273d89c8e638acd3956b3a985d348a52584db68d4c12eb2bdf51db2d99f7e0); OpenStax: 2-1-business-structures, whole page — https://openstax.org/books/principles-finance/pages/2-1-business-structures (sha256 cbae6ffb7c3d6518e10dbc19a34d7335db1b51598b16f16b5215ecc34b21f314); IRS, Questions and Answers on the Section 163(j) limitation, Q2-Q3 — https://www.irs.gov/newsroom/questions-and-answers-about-the-limitation-on-the-deduction-for-business-interest-expense (sha256 98b0cacccb57174a24d7bd319bf7294a34cabdabe4533787408a1131fd7ba37a); IRS Rev. Proc. 2025-32, section .30 — https://www.irs.gov/pub/irs-drop/rp-25-32.pdf (sha256 e9ada115fb43a4af5ea326ca91edd40ab0bf29b9be01d2c13d7b8fa96214635b); Canada Revenue Agency, Corporation tax rates (modified 21 October 2026), read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-tax-rates.html; Canada Revenue Agency, T2 Corporation Income Tax Guide T4012, ch. 2, interest limitation rules (modified 28 May 2026), read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-2-page-2-t2-return.html; Canada Revenue Agency, T2 Corporation Income Tax Guide T4012, ch. 3, losses and section 112 dividends (modified 28 May 2026), read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-3-page-3-t2-return.html; OpenStax: 17-2-the-costs-of-debt-and-equity-capital, whole page — https://openstax.org/books/principles-finance/pages/17-2-the-costs-of-debt-and-equity-capital (sha256 b18c9f050b8b279eb60463417939297a5ec82cf90e747f271950169fbc8040e6); Thompson, Financial Management (Thompson Rivers University), Module 5, 5.4 (dividends are not deductible) — https://financialmanagement.pressbooks.tru.ca/chapter/module-5-permanent-debt-and-equity-financing/ (sha256 a65d705061c3ca7479f05f5bcdb7a8e95710937bc5c9cdd00a51b9ddddf47655)
- note: Alberta and Quebec rates, the U.S. state range and the EUR 750 million threshold rest on PwC alone; the other 2026 rates were checked against the Canada Revenue Agency or the statute.
