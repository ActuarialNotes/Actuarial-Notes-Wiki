---
target: Concepts/Short-Term Financing.md
created: 2026-12-23
---

## [F-001] Security column not taken from a source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Sources table
- claim: Trade credit and commercial paper: "None, usually".
- evidence: Thompson, Module 2, says a supplier may require a promissory note, and that a line of credit is normally secured by inventory and receivables. Hahn (Federal Reserve Bank of Richmond) defines commercial paper as unsecured; the Federal Reserve also lists asset-backed paper.
- source_rank: 3
- applied: true
- fingerprint: 9cf0b24450c8

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page.

## [F-002] Closing trap overstated the result
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Closing trap
- claim: The business fails if the loan cannot be renewed.
- evidence: Thompson, Module 2.1, says the company is forced to negotiate much more expensive funding quickly. Failure is possible and not certain.
- source_rank: 3
- applied: true
- fingerprint: 8ed39822192b

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page.

## [F-003] Working capital called a gap in timing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Opening paragraph
- claim: Net working capital measures the gap between paying for inventory and collecting from customers.
- evidence: Thompson, Module 2.1, defines it as current assets not funded by current liabilities. It is an amount of money, not a gap in time.
- source_rank: 3
- applied: true
- fingerprint: 87acede53517

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-003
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
- sources_checked: OpenStax: 19-1-what-is-working-capital, whole page — https://openstax.org/books/principles-finance/pages/19-1-what-is-working-capital (sha256 ff52aa3aa4ad37f534b729212473a7d0e771ae270e8000b641a555ae2632d5ca); OpenStax: 19-2-what-is-trade-credit, whole page — https://openstax.org/books/principles-finance/pages/19-2-what-is-trade-credit (sha256 045b5bd3e43fc07fcd153e561943d190445f3533edc7977774d95ec96df12bc0); OpenStax: 19-3-cash-management, Table 19.3 — https://openstax.org/books/principles-finance/pages/19-3-cash-management (sha256 011ac8234479628f48d5a74ff7cf7c2e6c81edba375a71429b82b6d077675cfc); OpenStax: 12-4-prepare-journal-entries-to-record-short-term-notes-payable, whole page — https://openstax.org/books/principles-financial-accounting/pages/12-4-prepare-journal-entries-to-record-short-term-notes-payable (sha256 51c3c688e5fe13644112b727386aa3d1dfe294d03809ce5e7fb56642c797fcab); FDIC examination modules, Commercial and Industrial Lending (10/25), pp. 1-2 — https://www.fdic.gov/risk-management-manual-examination-policies/commercial-and-industrial-lending (sha256 be916f6079730f2ad6712ec3d6d0d003eb8c1b7847d24c71cac745015f59cd98); Federal Reserve, Commercial Paper: About, about — https://www.federalreserve.gov/releases/CP/about.htm (sha256 2f33f962796e9e597a92171c583e1d59ddedeeae1306c892c5f618b215b09ce4); BDC glossary, Factoring, whole page — https://www.bdc.ca/en/articles-tools/entrepreneur-toolkit/templates-business-guides/glossary/factoring (sha256 e4ca48fcf0c09818acb714f0b2a346689ac01003a586d98414b2e7ab551fdd86); Thompson, Financial Management (Thompson Rivers University), Module 2, 2.1-2.3 — https://financialmanagement.pressbooks.tru.ca/chapter/module-2-maturity-matching/ (sha256 cd534f218297836702fe9214a2acbc4fb621e2f61e501e256102941e04253485); Thompson, Financial Management (Thompson Rivers University), Module 4, 4.4 (factoring, commercial paper) — https://financialmanagement.pressbooks.tru.ca/chapter/module-4-working-capital-management/ (sha256 cf5fcba367622de68353017785e506fe6fe4817e3de4bb580d0f71ae2cbbba61); Hahn, Commercial Paper, in Instruments of the Money Market (Federal Reserve Bank of Richmond), pp. 105-106 and backup liquidity — https://www.richmondfed.org/-/media/richmondfedorg/publications/research/special_reports/instruments_of_the_money_market/pdf/chapter_09.pdf (sha256 a0dc4e4e91eb47b604b6ba744bba6709fd1fc11da9db7bce126011f6ba417cc9)
- note: The 37.2% cost uses 365 days; OpenStax uses 360 days and gets 36.73%. The page prints both.
