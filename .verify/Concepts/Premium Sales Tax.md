---
target: Concepts/Premium Sales Tax.md
created: 2026-12-24
---

## [F-001] Saskatchewan's tax doesn't apply to group life and health premiums
- entry_type: finding
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- severity: minor
- status: open
- locus: rates by province, Saskatchewan
- claim: Saskatchewan charges 6% on certain premiums.
- evidence: The province has exempted individual and group life and health premiums since February 2018, with health taken to include disability, accident and sickness. In a list of group insurance rates the line suggests that group cover is taxed. Suggested text: Saskatchewan's 6% tax applies to other insurance, and has exempted life and health premiums, individual and group, since 2018. Read: Saskatchewan, news release, Exemption on insurance (February 26, 2018) — https://www.saskatchewan.ca/government/news-and-media/2018/february/26/exemption-on-insurance
- source_rank: 1
- applied: false
- fingerprint: a322e1af6293

## [F-002] One ground for taxing the employer's premium is missing
- entry_type: finding
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- severity: minor
- status: open
- locus: Ontario, table of group insurance
- claim: The employer pays tax for employees who work in Ontario.
- evidence: Ontario's page also taxes the employer's premium where the employee's salary is paid from an Ontario establishment. Read: Ontario, Retail Sales Tax: Insurance and Benefits Plans, group insurance, sha256:41acf8cbd509ab89062453ecd9f0167fec81307a7d8737f53b5e65673c860eee — https://www.ontario.ca/document/retail-sales-tax/insurance-and-benefits-plans
- source_rank: 1
- applied: false
- fingerprint: 18d062ddb500

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Read whole. Ontario's 8%, the employer and employee tests for group insurance, the funded, unfunded and qualifying trust rules, the 30-day test, the written designation and the Harmonized Sales Tax rule agree with Ontario's page, and the 2% tax with section 74.2. Manitoba's 7% and its health exemption agree with Bulletin 061. Section 178 of Bill 99 and the budget give 9.975% for premiums paid after December 31, 2026. Both examples recomputed. Two minor findings recorded, on Saskatchewan and on salaries paid from Ontario.
- sources_checked: Ontario, Retail Sales Tax: Insurance and Benefits Plans, group insurance and benefits plans, sha256:41acf8cbd509ab89062453ecd9f0167fec81307a7d8737f53b5e65673c860eee — https://www.ontario.ca/document/retail-sales-tax/insurance-and-benefits-plans; Québec, Bill 99 (2025, chapter 27), section 178, sha256:5e4af60198827a6ed25a2d9ff57897ea33ddd3ad8c8bc9a17b80087cd13e66a8 — https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/LoisAnnuelles/en/2025/2025C27A.PDF; Québec, Budget 2025-2026, Renseignements additionnels, p. A.75, sha256:252f83ab02871f5648c0c9d37730db5e9e9f77b8315b878a8dd1fab857f5c7e4 — https://www.finances.gouv.qc.ca/Budget_et_mise_a_jour/budget/documents/Budget2526_RenseignementsAdd.pdf; Manitoba, Retail Sales Tax Bulletin 061, Insurance, sha256:5ab5fd0c23c9a9808783cda6609e05943ab7a9647559deff464fe5d5813b4b1a — https://www.gov.mb.ca/finance/taxation/pubs/bulletins/061.pdf; Saskatchewan, news release, Exemption on insurance (February 26, 2018) — https://www.saskatchewan.ca/government/news-and-media/2018/february/26/exemption-on-insurance; Ontario, Corporations Tax Act, section 74.2 — https://www.ontario.ca/laws/statute/90c40

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: Saskatchewan has left the table, and the sentence below it gives the exemption.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: The page now says the employer's premium is taxed if the employee works in Ontario or is paid from there.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Changed sentences read against Ontario's page, Saskatchewan's release, CRA P-136R and SOR/91-26 section 4. The stop-loss exemption and its effect on the 8% are right. The ASO example is right as it now says the administrator provides no stop-loss: 40,000 + 3,900 + 10,600 = 54,500, 10.3% of 530,000.
- sources_checked: Ontario, Retail Sales Tax: Insurance and Benefits Plans, group insurance and benefits plans, sha256:41acf8cbd509ab89062453ecd9f0167fec81307a7d8737f53b5e65673c860eee — https://www.ontario.ca/document/retail-sales-tax/insurance-and-benefits-plans; Québec, Bill 99 (2025, chapter 27), section 178, sha256:5e4af60198827a6ed25a2d9ff57897ea33ddd3ad8c8bc9a17b80087cd13e66a8 — https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/LoisAnnuelles/en/2025/2025C27A.PDF; Québec, Budget 2025-2026, Renseignements additionnels, p. A.75, sha256:252f83ab02871f5648c0c9d37730db5e9e9f77b8315b878a8dd1fab857f5c7e4 — https://www.finances.gouv.qc.ca/Budget_et_mise_a_jour/budget/documents/Budget2526_RenseignementsAdd.pdf; Manitoba, Retail Sales Tax Bulletin 061, Insurance, sha256:5ab5fd0c23c9a9808783cda6609e05943ab7a9647559deff464fe5d5813b4b1a — https://www.gov.mb.ca/finance/taxation/pubs/bulletins/061.pdf; Saskatchewan, news release, Exemption on insurance (February 26, 2018) — https://www.saskatchewan.ca/government/news-and-media/2018/february/26/exemption-on-insurance; Ontario, Corporations Tax Act, section 74.2 — https://www.ontario.ca/laws/statute/90c40; Canada Revenue Agency, GST/HST policy statement P-136R, Administrative Services Only with Stop-Loss (revised April 2001) — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/p-136r/administrative-services-only-stop-loss.html; Justice Canada, Financial Services and Financial Institutions (GST/HST) Regulations, SOR/91-26, section 4, sha256:51694aaf75245381eab6b1c851891704680e5dfb5d77f8f2de760b6657bedee8 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-91-26.xml
