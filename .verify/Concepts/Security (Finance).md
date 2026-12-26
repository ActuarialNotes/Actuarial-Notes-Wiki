---
target: Concepts/Security (Finance).md
created: 2026-12-25
---

## [F-001] The page names no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: whole page
- claim: The page states its definitions and results without naming a document.
- evidence: The terms agree with FINRA, the SEC, Investor.gov and a Bank of Canada note on clean price. Section 3(a)(8) of the U.S. Securities Act exempts insurance and annuity contracts, in line with the page's remark that they are usually not traded securities.
- source_rank: 1
- proposed_action: Link the terms to https://www.finra.org/investors/investing/investment-products/bonds, https://www.sec.gov/files/ib_corporatebonds.pdf and https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf
- applied: false
- fingerprint: 789cf5e1f971

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Definitions and formulas were compared with the sources listed. Every worked example was recalculated in code and agrees.
- sources_checked: Bonds | FINRA.org, buying and selling bonds; accrued interest, sha256:d6ac3165ca76e8a0e77c22e1e65bcf942af72c8825f63ee8125c2d9b1ccd371a — https://www.finra.org/investors/investing/investment-products/bonds; SEC, Investor Bulletin: What Are Corporate Bonds?, p.4, covenants, sha256:fcdfdef506909c8ddff4587923fdad418638510edea880df08bf514f3dbf1c37 — https://www.sec.gov/files/ib_corporatebonds.pdf; CALCULATION OF THE CLEAN PRICE OF A BOND IN A CASH MANAGEMENT BOND REPURCHASE OPERATION, p.1, sha256:f70b78eac8c75adc9556da14d6594b89de73c156332dcc8e9ea5b9f1bb34f6ff — https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf; Bid Price | Investor.gov, definition, sha256:d48b6893e751222be1695bbcf429218587b1969e3a2c032daf5c5cf9d4e9d172 — https://www.investor.gov/introduction-investing/investing-basics/glossary/bid-price; U.S. Securities Act of 1933, section 3(a)(8), sha256:c67e553505b0329d7c00c49efc2503685cbb2b107883b025025320478522bfc8 — https://www.govinfo.gov/content/pkg/COMPS-1884/pdf/COMPS-1884.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: FINRA, the SEC and the Bank of Canada support the terms they are linked for. All three are official copies.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: new links opened
- sources_checked: Bonds | FINRA.org, buying and selling bonds; accrued interest, sha256:d6ac3165ca76e8a0e77c22e1e65bcf942af72c8825f63ee8125c2d9b1ccd371a — https://www.finra.org/investors/investing/investment-products/bonds; SEC, Investor Bulletin: What Are Corporate Bonds?, p.4, covenants, sha256:fcdfdef506909c8ddff4587923fdad418638510edea880df08bf514f3dbf1c37 — https://www.sec.gov/files/ib_corporatebonds.pdf; CALCULATION OF THE CLEAN PRICE OF A BOND IN A CASH MANAGEMENT BOND REPURCHASE OPERATION, p.1, sha256:f70b78eac8c75adc9556da14d6594b89de73c156332dcc8e9ea5b9f1bb34f6ff — https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf; Bid Price | Investor.gov, definition, sha256:d48b6893e751222be1695bbcf429218587b1969e3a2c032daf5c5cf9d4e9d172 — https://www.investor.gov/introduction-investing/investing-basics/glossary/bid-price; U.S. Securities Act of 1933, section 3(a)(8), sha256:c67e553505b0329d7c00c49efc2503685cbb2b107883b025025320478522bfc8 — https://www.govinfo.gov/content/pkg/COMPS-1884/pdf/COMPS-1884.pdf
