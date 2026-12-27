---
target: questions/exam-f1fie/f1fie-an-012.md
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
- claim: Worked from the standard definitions of quoted price and accrued interest.
- evidence: The Bank of Canada's note gives the settlement price as the clean price plus accrued interest. FINRA says the buyer pays the seller the interest earned since the last coupon.
- source_rank: 1
- proposed_action: Cite the note: https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf
- applied: false
- fingerprint: 4e6b5d434882

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the question before reading the key. Every figure, including those in the working, was recalculated in code and agrees. The sources listed were opened.
- sources_checked: CALCULATION OF THE CLEAN PRICE OF A BOND IN A CASH MANAGEMENT BOND REPURCHASE OPERATION, p.1, sha256:f70b78eac8c75adc9556da14d6594b89de73c156332dcc8e9ea5b9f1bb34f6ff — https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf; Bonds | FINRA.org, buying and selling bonds; accrued interest, sha256:d6ac3165ca76e8a0e77c22e1e65bcf942af72c8825f63ee8125c2d9b1ccd371a — https://www.finra.org/investors/investing/investment-products/bonds; Bid Price | Investor.gov, definition, sha256:d48b6893e751222be1695bbcf429218587b1969e3a2c032daf5c5cf9d4e9d172 — https://www.investor.gov/introduction-investing/investing-basics/glossary/bid-price

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The Bank of Canada note gives settlement price as clean price plus accrued interest, and FINRA says the buyer pays the seller accrued interest. Both are official copies.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: new sources opened
- sources_checked: CALCULATION OF THE CLEAN PRICE OF A BOND IN A CASH MANAGEMENT BOND REPURCHASE OPERATION, p.1, sha256:f70b78eac8c75adc9556da14d6594b89de73c156332dcc8e9ea5b9f1bb34f6ff — https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf; Bonds | FINRA.org, buying and selling bonds; accrued interest, sha256:d6ac3165ca76e8a0e77c22e1e65bcf942af72c8825f63ee8125c2d9b1ccd371a — https://www.finra.org/investors/investing/investment-products/bonds; Bid Price | Investor.gov, definition, sha256:d48b6893e751222be1695bbcf429218587b1969e3a2c032daf5c5cf9d4e9d172 — https://www.investor.gov/introduction-investing/investing-basics/glossary/bid-price
