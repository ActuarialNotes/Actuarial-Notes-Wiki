---
target: Concepts/Futures Contract.md
created: 2026-12-23
---

## [F-001] Contract size used a different symbol from Daily Settlement
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- severity: nit
- status: open
- locus: Opening formula
- claim: The contract size was M.
- evidence: Daily Settlement uses m for the contract size and M for the margin balance.
- source_rank: 4
- proposed_action: Use m.
- applied: true
- fingerprint: ff9f3d6162d0

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The page now uses m.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read the whole page. Pricing against forwards, the wheat hedge, the rate-futures quote and $25 a basis point were read. Ritchken states that one forward is matched by e^(-rT) futures. The futures delta e^(r(T-t)) itself is not printed in any source opened; it follows from that rule and from F = S e^(r(T-t)). Every table and example figure was recomputed in code or by hand and matches.
- sources_checked: Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), pp. 6-9, sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf; Ritchken, Forward and Futures Prices, chapter 2 (Case Western, 1999), pp. 6-7, sha256:81a4d1bc854292d14850b2802b0a4bb95f1f55b0247561413bc58166c32b6927 — https://faculty.weatherhead.case.edu/ritchken/textbook/chapter2ps.pdf; Lesniewski, Interest Rate and Credit Models, Lecture 1 (Baruch, 2019), pp. 13-15, Eurodollar futures, sha256:bff59e90295800bd8998a31f4e40a3219ed4f0fbeb28124d5794893685eb2c9a — https://mfe.baruch.cuny.edu/wp-content/uploads/2019/12/IRC_Lecture1_2019.pdf; OpenStax, Principles of Finance, Section 20.3, sha256:e6bda6128f24f9dfebd629a7cc7ff5c4856e508ddd3b7a07fbd926d0936b5edd — https://openstax.org/books/principles-finance/pages/20-3-exchange-rates-and-risk; Bank for International Settlements, International finance through the lens of BIS statistics: derivatives markets, Quarterly Review (December 2025), exchange trading and clearing, sha256:d787247e69b011ea48ee28d3b2e2d4221108c9f66ed925df73754f2f6077d3c5 — https://www.bis.org/publ/qtrpdf/r_qt2512d.htm
