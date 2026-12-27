---
target: Concepts/Taxation of Investments.md
created: 2026-12-23
---

## [F-001] Excise tax on foundations and endowments missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: major
- status: open
- locus: Types of institution, charity or endowment row
- claim: An exempt U.S. organization is generally exempt, except on unrelated business income.
- evidence: 26 U.S.C. 4940(a) taxes a private foundation at 1.39 percent of net investment income. 26 U.S.C. 4968 taxes certain private colleges at 1.4, 4 or 8 percent depending on the endowment per student. Both fall on exactly the income this page is about.
- source_rank: 3
- applied: true
- fingerprint: f91cbf263133

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page.

## [F-002] Insurers' exception left out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Taxable corporations, Canadian dividends
- claim: The deduction is often denied to financial institutions on portfolio shares.
- evidence: PwC Tax Summaries (reviewed 16 December 2026) says it is not denied for dividends received by an insurance corporation, subject to conditions. The Canada Revenue Agency T2 guide confirms the general denial for shares held as mark-to-market property.
- source_rank: 3
- applied: true
- fingerprint: 1335a02deedd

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
- confidence: medium
- checks_run: statute and guide text read against each cell; yields and break-even rate recomputed; links and headings
- sources_checked: 26 U.S.C. 103, (a)-(b) — https://www.law.cornell.edu/uscode/text/26/103 (sha256 1acc980d09620121e0dde1a56350fa9e6634946d3c53ba5ca1d0d6f4db7237de); 26 U.S.C. 243, (a),(c) — https://www.law.cornell.edu/uscode/text/26/243 (sha256 8f5fc13a4dae1dd6b1eeec8439a621b2fdb7d28ab1f7b01f45d54f46c2cb5b1b); 26 U.S.C. 11, (b) — https://www.law.cornell.edu/uscode/text/26/11 (sha256 ea8be7a83f51e8ebdd52a838f26076e5c65647638c2247c1f9154e31d51bc96c); 26 U.S.C. 1211, (a) — https://www.law.cornell.edu/uscode/text/26/1211 (sha256 4d506f9dac40fd07e71776bf4a53f2803fba40ba992c40244703ff8bcb3577c3); 26 U.S.C. 1212, (a) — https://www.law.cornell.edu/uscode/text/26/1212 (sha256 481382529b1b685f50923a3c284c588ada664ec82cb0f3e62ffc2bc860d1caec); 26 U.S.C. 501, (a)-(c) — https://www.law.cornell.edu/uscode/text/26/501 (sha256 60eec45ac4a1c9e706d0544940baf0e47e230d521ef4c23e4cd664b317aa8a64); 26 U.S.C. 852, (a)-(b) — https://www.law.cornell.edu/uscode/text/26/852 (sha256 0cff3ade90206ff7fb1bece5c4a7ade74ab5f04dc6aeb419603a6918e4cfba2a); IRS Publication 542, Corporations, dividends-received deduction — https://www.irs.gov/publications/p542 (sha256 09f449373469f691e2aebcc7e343f05532b11cd76877d5fb81a5dd44be313084); PwC Tax Summaries, US: Income determination (reviewed 17 Dec 2026), capital gains, dividends — https://taxsummaries.pwc.com/united-states/corporate/income-determination (sha256 43731b12902d326edd66bb4fa252bef6020e3859bfe234c3eba8204d8a4d51f1); PwC Tax Summaries, Canada: Income determination (reviewed 16 Dec 2026), capital gains, dividend and interest income — https://taxsummaries.pwc.com/canada/corporate/income-determination (sha256 96637b579ffd6c6ea2b145524cdd52ef563b7bb8ace83918d55b40cb77ac2b9a); 26 U.S.C. 832, (b)(5)(B) — https://www.law.cornell.edu/uscode/text/26/832 (sha256 0d5d77ef973a25b9bffe986e22bf805369d4b712392edd826c2ce0d819bb7bdd); 26 U.S.C. 801, (a) — https://www.law.cornell.edu/uscode/text/26/801 (sha256 7e3cecd85052d15dc4add73a4745198810eb3340d20272bb56a625eb5fbd82a3); 26 U.S.C. 4940, (a) — https://www.law.cornell.edu/uscode/text/26/4940 (sha256 bdb1fb11190274187a5cf6c6e2b69ab82b1e24581e8a5962dbca112086bfbdf8); 26 U.S.C. 4968, (a)-(b) — https://www.law.cornell.edu/uscode/text/26/4968 (sha256 bedc8d98d9ed64b49413754cc9367179d03d5d617ac883a49abb246ae5bd8717); Canada Revenue Agency, T2 Corporation Income Tax Guide T4012, ch. 3, losses and section 112 dividends (modified 28 May 2026), read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-3-page-3-t2-return.html; Canada Revenue Agency, T2 Corporation Income Tax Guide T4012, ch. 7, line 604 (modified 28 May 2026), read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-7-page-8-t2-return.html; Canada Revenue Agency, T2142 Part XII.3 Tax Return, read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2142.html
- note: The Canadian dividend deduction, its denial to financial institutions, the loss carry periods and the 38 1/3% refund rate were checked against the Canada Revenue Agency guide. The half inclusion of gains, the insurers' exception and who pays the refundable tax rest on PwC; the statute site could not be opened.
