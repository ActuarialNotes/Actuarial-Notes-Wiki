---
target: Concepts/Over-the-Counter Derivative.md
created: 2026-12-23
---

## [F-001] One reason was given as the only reason
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- severity: minor
- status: open
- locus: Clearing OTC trades
- claim: It said most currency derivatives aren't cleared because many exchange the full principal.
- evidence: The BIS Quarterly Review of December 2025 gives this and a second reason: ways to settle both payments together already exist for much of the market.
- source_rank: 3
- proposed_action: Call it one reason.
- applied: true
- fingerprint: d8554a4ca4bb

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Reworded.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read the whole page. The $846 trillion, 79% and $21.8 trillion figures, the share cleared and netting were read. The exposure formula puts the netting and collateral rules into symbols. The insurer example and the choice in it are the page's own. Every table and example figure was recomputed in code or by hand and matches.
- sources_checked: Bank for International Settlements, International finance through the lens of BIS statistics: derivatives markets, Quarterly Review (December 2025), netting, collateral, share centrally cleared, exchange of principal, sha256:d787247e69b011ea48ee28d3b2e2d4221108c9f66ed925df73754f2f6077d3c5 — https://www.bis.org/publ/qtrpdf/r_qt2512d.htm; Bank for International Settlements, OTC derivatives statistics at end-June 2025, Key takeaways and Graph 3 text, sha256:aa87a53ae422a7a65c4d961086ff249655cc0d0babb583aaccaa4544489459b8 — https://www.bis.org/publ/otc_hy2512.htm; Comptroller's Handbook, Risk Management of Financial Derivatives, pp. 55, 64 and 73, netting, sha256:096e090e2070ac6711b8375c1e81197975223b66c253f3dc35c48eadeb569391 — https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/risk-mgmt-financial-derivatives/pub-ch-risk-mgmt-financial-derivatives.pdf
