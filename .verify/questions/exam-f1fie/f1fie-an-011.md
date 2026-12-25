---
target: questions/exam-f1fie/f1fie-an-011.md
created: 2026-12-25
---

## [F-001] The source line names no document
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: source line
- claim: Standard definitions of the terms used in bond markets.
- evidence: The four definitions agree with FINRA (primary and secondary markets), the SEC's bulletin on corporate bonds (covenants), a Bank of Canada note (clean price) and Investor.gov (short sales).
- source_rank: 1
- proposed_action: Cite them: https://www.finra.org/investors/investing/investment-products/bonds, https://www.sec.gov/files/ib_corporatebonds.pdf, https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf, https://www.investor.gov/introduction-investing/investing-basics/glossary/short-sales
- applied: false
- fingerprint: bdccb6b4af60

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the question before reading the key. Every figure, including those in the working, was recalculated in code and agrees. The sources listed were opened.
- sources_checked: Bonds | FINRA.org, buying and selling bonds; accrued interest, sha256:d6ac3165ca76e8a0e77c22e1e65bcf942af72c8825f63ee8125c2d9b1ccd371a — https://www.finra.org/investors/investing/investment-products/bonds; SEC, Investor Bulletin: What Are Corporate Bonds?, p.4, covenants, sha256:fcdfdef506909c8ddff4587923fdad418638510edea880df08bf514f3dbf1c37 — https://www.sec.gov/files/ib_corporatebonds.pdf; CALCULATION OF THE CLEAN PRICE OF A BOND IN A CASH MANAGEMENT BOND REPURCHASE OPERATION, p.1, sha256:f70b78eac8c75adc9556da14d6594b89de73c156332dcc8e9ea5b9f1bb34f6ff — https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf; Short Sales | Investor.gov, definition, sha256:3fec47f4961d89a89887ce0662fa25bc725d2dca1755b0593f799ede73540d9b — https://www.investor.gov/introduction-investing/investing-basics/glossary/short-sales

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Each source supports the term it is cited for. All four are the publishers' own pages.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: four new sources opened
- sources_checked: Bonds | FINRA.org, buying and selling bonds; accrued interest, sha256:d6ac3165ca76e8a0e77c22e1e65bcf942af72c8825f63ee8125c2d9b1ccd371a — https://www.finra.org/investors/investing/investment-products/bonds; SEC, Investor Bulletin: What Are Corporate Bonds?, p.4, covenants, sha256:fcdfdef506909c8ddff4587923fdad418638510edea880df08bf514f3dbf1c37 — https://www.sec.gov/files/ib_corporatebonds.pdf; CALCULATION OF THE CLEAN PRICE OF A BOND IN A CASH MANAGEMENT BOND REPURCHASE OPERATION, p.1, sha256:f70b78eac8c75adc9556da14d6594b89de73c156332dcc8e9ea5b9f1bb34f6ff — https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf; Short Sales | Investor.gov, definition, sha256:3fec47f4961d89a89887ce0662fa25bc725d2dca1755b0593f799ede73540d9b — https://www.investor.gov/introduction-investing/investing-basics/glossary/short-sales
