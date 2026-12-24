---
target: Concepts/Credit Derivative.md
created: 2026-12-23
---

## [F-001] One row of the contract table had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- severity: minor
- status: open
- locus: Other credit derivatives
- claim: It described a credit spread option.
- evidence: OCC Bulletin 1996-43 and Lesniewski, Lecture 3, cover default swaps, total return swaps and indices, not this contract.
- source_rank: 3
- proposed_action: Remove the row.
- applied: true
- fingerprint: fc07cc251c4c

## [F-002] The loss when both sides fail was overstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- severity: minor
- status: open
- locus: Uses and remaining risk
- claim: It said the buyer gets nothing if the seller fails too.
- evidence: OCC Bulletin 1996-43 says the buyer is exposed to the seller failing to perform. It does not say that nothing is recovered.
- source_rank: 3
- proposed_action: Say that the buyer may get nothing.
- applied: true
- fingerprint: 3573318c28f8

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The row was removed.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Reworded.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Read the whole page. Settlement, accrued premium, differences from insurance, value after the trade and the short formula with its 3.33% and 15.4% were read. The annual par spread formula is not printed in the source: it is the source's formula with default paid at year end and accrued premium left out, as the page states. Every table and example figure was recomputed in code or by hand and matches.
- sources_checked: Lesniewski, Interest Rate and Credit Models, Lecture 3 (Baruch, 2019), pp. 3-26 and 41-45, sha256:cd4a2b97f7a5439c3d6dfdf2d9413b7c1835c80d1a74a7bd6c120dc6e6099758 — https://mfe.baruch.cuny.edu/wp-content/uploads/2019/12/IRC_Lecture3_2019.pdf; OCC Bulletin 1996-43, Credit Derivatives: Guidelines for National Banks, types of credit derivatives; counterparty risk, sha256:ba6553dca69b38d6f456465b2bdc359b543f6cc07c78d4a1d9e0164b46d4ce8d — https://occ.gov/news-issuances/bulletins/1996/bulletin-1996-43.html; Bank for International Settlements, International finance through the lens of BIS statistics: derivatives markets, Quarterly Review (December 2025), central clearing of credit derivatives, sha256:d787247e69b011ea48ee28d3b2e2d4221108c9f66ed925df73754f2f6077d3c5 — https://www.bis.org/publ/qtrpdf/r_qt2512d.htm
