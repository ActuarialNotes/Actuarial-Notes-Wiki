---
target: Concepts/Financial Ratio.md
created: 2026-12-23
---

## [F-001] Price-to-earnings multiple tied to growth alone
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Market value
- claim: A high multiple usually means investors expect growth.
- evidence: Thompson, Financial Management, 7.4, derives the multiple from growth, risk and the payout ratio. OpenStax 6.5 does not discuss growth. The sentence now names growth and risk.
- source_rank: 3
- applied: true
- fingerprint: 05a4624d1a98

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page.

## [F-002] Unsourced cause of movement in ratios
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Interpreting ratios
- claim: Year-end timing moves ratios.
- evidence: OpenStax 6.1 and Thompson 7.4 support accounting policies and nonrecurring items. Nothing opened supports year-end timing, so it was cut.
- source_rank: 3
- applied: true
- fingerprint: 6cdd705e8a7e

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
- sources_checked: OpenStax: 6-1-ratios-condensing-information-into-smaller-pieces, whole page — https://openstax.org/books/principles-finance/pages/6-1-ratios-condensing-information-into-smaller-pieces (sha256 dd2b7f60822d1e54e7023515e88977723e14795db6ada11f0a621e833b9d44a8); OpenStax: 6-2-operating-efficiency-ratios, whole page — https://openstax.org/books/principles-finance/pages/6-2-operating-efficiency-ratios (sha256 ac0d07b056e9e5a0900ab484794c7687b646f324bb9a9e2134c095cefb327834); OpenStax: 6-3-liquidity-ratios, whole page — https://openstax.org/books/principles-finance/pages/6-3-liquidity-ratios (sha256 b8be76f654fbfe43c892b98bfbe16ff6ffb63a5ba86a729d0b39e3950a5afb32); OpenStax: 6-4-solvency-ratios, whole page — https://openstax.org/books/principles-finance/pages/6-4-solvency-ratios (sha256 b9daceee644b98c2d83f586c372d0131a55e07e4fc01db158809f3be56a60b09); OpenStax: 6-5-market-value-ratios, whole page — https://openstax.org/books/principles-finance/pages/6-5-market-value-ratios (sha256 5932da00d0ec5d083524deeece0e27eb2dfbaba24e863cdd86e78b4616b297c3); OpenStax: 6-6-profitability-ratios-and-the-dupont-method, whole page — https://openstax.org/books/principles-finance/pages/6-6-profitability-ratios-and-the-dupont-method (sha256 71b3c6b6c0a6ef43c783a5f2f3dc1708b0a4a222f82f2ba56e1fc66524cf939f); Thompson, Financial Management (Thompson Rivers University), Module 7, 7.4 — https://financialmanagement.pressbooks.tru.ca/chapter/module-7-business-valuation/ (sha256 dca99574ece2c0774e4598287c19d111bbbeaaacce6dcbfcea9c1176bd63c723)
