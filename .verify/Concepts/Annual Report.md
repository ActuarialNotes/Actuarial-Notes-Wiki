---
target: Concepts/Annual Report.md
created: 2026-12-23
---

## [F-001] Canadian delivery rule is out of date
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: major
- status: open
- locus: Rules in the United States and Canada, To shareholders row
- claim: A form is sent each year on which holders can ask for the statements and MD&A.
- evidence: National Instrument 51-102 was amended with effect from 22 September 2026 (new sections 4.5.1 to 4.5.4). An issuer may now issue a news release saying the documents are on SEDAR+ instead of sending the yearly request form, and sends copies on request. The Ontario Gazette of 3 October 2026 confirms the date.
- source_rank: 3
- applied: true
- fingerprint: cbcf61017592

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page.

## [F-002] U.S. filing deadline missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Rules in the United States and Canada, deadline row
- claim: Set by SEC rules.
- evidence: 17 CFR 249.310 gives 60 days for large accelerated filers, 75 for accelerated filers and 90 for all others.
- source_rank: 3
- applied: true
- fingerprint: c80ddba03cae

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page.

## [F-003] Unsourced account of who uses the report
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Why companies must report
- claim: Managers know far more than directors; governments use the accounts to tax; an audit adds assurance.
- evidence: No source opened supports these statements. The IFRS Conceptual Framework, paragraphs 1.2 to 1.10, names the users and why they rely on published reports. The section now follows it.
- source_rank: 3
- applied: true
- fingerprint: 73ef2e9ee881

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page.

## [F-004] Auditor's duty for the rest of the report left out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Closing trap
- claim: Claims in the letter and MD&A are checked against the statements.
- evidence: PCAOB AS 2710.04: the auditor reads the other information for material inconsistency and has no obligation to corroborate it.
- source_rank: 3
- applied: true
- fingerprint: b7a81b7cd6f2

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-004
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
- sources_checked: Investor.gov, How to Read a 10-K, whole page — https://www.investor.gov/introduction-investing/getting-started/researching-investments/how-read-10-k (sha256 b4ddd2e76103d9e7b72be83d3a049ec09acc3ad284e78d020b2238250a9d69ca); Investor.gov glossary, Form 10-K, whole page — https://www.investor.gov/introduction-investing/investing-basics/glossary/form-10-k (sha256 6b440305ba096a0f053926701cc836ad14d9d0d462fc5e6bc12bd0c124e1b687); Investor.gov glossary, Annual report, whole page — https://www.investor.gov/introduction-investing/investing-basics/glossary/annual-report (sha256 467de749a2c3a4806440a41b5b361a929174ff6fa75dc7284d06b6de056b2d32); 15 U.S.C. 78m, (a) — https://www.law.cornell.edu/uscode/text/15/78m (sha256 5ab84288ab697cb8a60819b1dd603daa7301535dfb7ffea1fd65656e7a468d53); 17 CFR 240.14a-3, (b) — https://www.law.cornell.edu/cfr/text/17/240.14a-3 (sha256 77a23da7a43bcae9369d6d9a2b3bbc766ffb1ed75d59154f3b55c9ce5d0aae32); NI 51-102, unofficial consolidation (9 June 2023), 4.1, 4.2, 4.5, 4.6, 5.1, 6.1 — https://www.osc.ca/sites/default/files/2025-08/ni_20230609_51-102_unofficial-consolidation.pdf (sha256 0cfe8b96d862deefaa55a97d756ff8f85b8614cd8f01def2c301a07b1ca08b86); Amendments to National Instrument 51-102, in force 22 September 2026, ss. 4.5.1-4.5.4, 4.6 — https://fcaa.gov.sk.ca/public/plugins/pdfs/2401/51_102_amendments_september_22_2026.pdf (sha256 d328adcbba7b074244be8f7c147bce481539063f8eca5dd11fe08c25f38c4114); CSA Notice of Amendments, access model for continuous disclosure documents, 25 June 2026, whole notice — https://www.asc.ca/-/media/ASC-Documents-part-1/Regulatory-Instruments/2026/06/6289139-v1-CSA-Notice-Access-Model-CD-Docs-NI-51-102-and-54-101-Amendments-51-102.pdf (sha256 de25b0ad2ce584fadafeb0da5409175c03d028d08c24097465f75bc3ecc3e96e); Ontario Gazette, 3 October 2026, notice on NI 51-102 — https://www.ontario.ca/document/ontario-gazette-volume-159-issue-40-october-3-2026/government-notices-other (sha256 8ef65e291d386559423e898395bd0f7676a304255766297972ec95c9350ec82c); OSC, National Instrument 51-102 (list of amendments), amendments since June 2023 — https://www.osc.ca/en/securities-law/instruments-rules-policies/5/51-102 (sha256 87606a15db199f73635361d7799aa2738b91a3c5fdb8e476c42d230db97c8d9f); 17 CFR 249.310, Form 10-K, deadlines — https://www.law.cornell.edu/cfr/text/17/249.310 (sha256 165fd683ae0dc2ec440f6c0d149c6689695c8829efcfe19a58baeb773435fff4); Willkie, 2027 SEC Filing Dates (December 2026), filer deadlines for 2027 — https://www.willkie.com/publications/2026/12/2027-sec-filing-and-financial-staleness-dates-for-calendar-year-companies (sha256 80928d10fb139ba94d1ac7bf21a344f807736223f35f00cb3321f06decdcdc04); PCAOB AS 2710, Other Information in Documents Containing Audited Financial Statements, .04 — https://pcaobus.org/oversight/standards/auditing-standards/details/AS2710 (sha256 85ef208bdd9854d6315ba726e965d8a7f0005b6dafd1f3d4eec3c1e93b167620)
- note: The June 2023 consolidation was read with the amendments in force from 22 September 2026. SEC proposals to change filer classes were pending in December 2026 and are not on the page.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against a source; worked figures recomputed; links and headings
- sources_checked: Investor.gov, How to Read a 10-K, whole page — https://www.investor.gov/introduction-investing/getting-started/researching-investments/how-read-10-k (sha256 b4ddd2e76103d9e7b72be83d3a049ec09acc3ad284e78d020b2238250a9d69ca); Investor.gov glossary, Form 10-K, whole page — https://www.investor.gov/introduction-investing/investing-basics/glossary/form-10-k (sha256 6b440305ba096a0f053926701cc836ad14d9d0d462fc5e6bc12bd0c124e1b687); Investor.gov glossary, Annual report, whole page — https://www.investor.gov/introduction-investing/investing-basics/glossary/annual-report (sha256 467de749a2c3a4806440a41b5b361a929174ff6fa75dc7284d06b6de056b2d32); 15 U.S.C. 78m, (a) — https://www.law.cornell.edu/uscode/text/15/78m (sha256 5ab84288ab697cb8a60819b1dd603daa7301535dfb7ffea1fd65656e7a468d53); 17 CFR 240.14a-3, (b) — https://www.law.cornell.edu/cfr/text/17/240.14a-3 (sha256 77a23da7a43bcae9369d6d9a2b3bbc766ffb1ed75d59154f3b55c9ce5d0aae32); NI 51-102, unofficial consolidation (9 June 2023), 4.1, 4.2, 4.5, 4.6, 5.1, 6.1 — https://www.osc.ca/sites/default/files/2025-08/ni_20230609_51-102_unofficial-consolidation.pdf (sha256 0cfe8b96d862deefaa55a97d756ff8f85b8614cd8f01def2c301a07b1ca08b86); IFRS Conceptual Framework (2026 issued standards), paras 1.2-1.10, 1.17, 2.11, 2.16-2.17, 3.9 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/cf.html (sha256 8b6b3b2ea3d9af65a615f2102a086b02c495f86ec5e21a5469c139e3a8b27766); OpenStax: 14-1-explain-the-process-of-securing-equity-financing-through-the-issuance-of-stock, whole page — https://openstax.org/books/principles-financial-accounting/pages/14-1-explain-the-process-of-securing-equity-financing-through-the-issuance-of-stock (sha256 21e5cfde5df76e5594dd39daf09d4fca294586eda16f6b59dbd76e03863f7a3e); Amendments to National Instrument 51-102, in force 22 September 2026, ss. 4.5.1-4.5.4, 4.6 — https://fcaa.gov.sk.ca/public/plugins/pdfs/2401/51_102_amendments_september_22_2026.pdf (sha256 d328adcbba7b074244be8f7c147bce481539063f8eca5dd11fe08c25f38c4114); CSA Notice of Amendments, access model for continuous disclosure documents, 25 June 2026, whole notice — https://www.asc.ca/-/media/ASC-Documents-part-1/Regulatory-Instruments/2026/06/6289139-v1-CSA-Notice-Access-Model-CD-Docs-NI-51-102-and-54-101-Amendments-51-102.pdf (sha256 de25b0ad2ce584fadafeb0da5409175c03d028d08c24097465f75bc3ecc3e96e); Ontario Gazette, 3 October 2026, notice on NI 51-102 — https://www.ontario.ca/document/ontario-gazette-volume-159-issue-40-october-3-2026/government-notices-other (sha256 8ef65e291d386559423e898395bd0f7676a304255766297972ec95c9350ec82c); OSC, National Instrument 51-102 (list of amendments), amendments since June 2023 — https://www.osc.ca/en/securities-law/instruments-rules-policies/5/51-102 (sha256 87606a15db199f73635361d7799aa2738b91a3c5fdb8e476c42d230db97c8d9f); 17 CFR 249.310, Form 10-K, deadlines — https://www.law.cornell.edu/cfr/text/17/249.310 (sha256 165fd683ae0dc2ec440f6c0d149c6689695c8829efcfe19a58baeb773435fff4); Willkie, 2027 SEC Filing Dates (December 2026), filer classes and deadlines for 2027 — https://www.willkie.com/publications/2026/12/2027-sec-filing-and-financial-staleness-dates-for-calendar-year-companies (sha256 80928d10fb139ba94d1ac7bf21a344f807736223f35f00cb3321f06decdcdc04); PCAOB AS 2710, Other Information in Documents Containing Audited Financial Statements, .04 — https://pcaobus.org/oversight/standards/auditing-standards/details/AS2710 (sha256 85ef208bdd9854d6315ba726e965d8a7f0005b6dafd1f3d4eec3c1e93b167620)
- note: Adds the sources for the section on why companies report. SEC proposals to change filer classes were pending in December 2026 and are not on the page.
