---
target: Concepts/Exchange-Traded Derivative.md
created: 2026-12-23
---

## [F-001] The open interest example misdescribed the trades
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- severity: minor
- status: open
- locus: How a position is closed, example, last line
- claim: It said one trader left as another came in on days 2 and 3.
- evidence: In the table, A goes from 10 to 6 and B from -10 to -4, so neither trader left. The BIS Quarterly Review of December 2025 describes open interest as the net outstanding positions.
- source_rank: 3
- proposed_action: Say that one trader closed contracts as another opened the same number.
- applied: true
- fingerprint: f61d64aea80e

## [F-002] A strength of exchange trading had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- severity: minor
- status: open
- locus: Strengths and weaknesses, last row
- claim: It said traders stay anonymous.
- evidence: The BIS Quarterly Review of December 2025 and OpenStax Section 20.3 describe the exchange and clearing house and say nothing about this. The BIS article does say that an equal and opposite trade brings the exposure to zero.
- source_rank: 3
- proposed_action: Replace it with the point on opposite trades.
- applied: true
- fingerprint: 3100fa7696a3

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The line now says so.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Replaced.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read the whole page. Order book, clearing house, closing trades, open interest, the 100-share option and the third Wednesday were read. The volume and open interest table was worked through trade by trade. Every table and example figure was recomputed in code or by hand and matches.
- sources_checked: Bank for International Settlements, International finance through the lens of BIS statistics: derivatives markets, Quarterly Review (December 2025), exchange trading, clearing houses, open interest and note 13, sha256:d787247e69b011ea48ee28d3b2e2d4221108c9f66ed925df73754f2f6077d3c5 — https://www.bis.org/publ/qtrpdf/r_qt2512d.htm; OpenStax, Principles of Finance, Section 20.3, sha256:e6bda6128f24f9dfebd629a7cc7ff5c4856e508ddd3b7a07fbd926d0936b5edd — https://openstax.org/books/principles-finance/pages/20-3-exchange-rates-and-risk; Options Industry Council, Options Basics, contract size and strikes, sha256:cf60c65b736fce86e0f7cf69a8dfc7db4550a671d12c0e8234671bbb31c1cb33 — https://www.optionseducation.org/optionsoverview/options-basics
