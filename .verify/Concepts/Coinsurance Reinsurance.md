---
target: Concepts/Coinsurance Reinsurance.md
created: 2026-12-23
---

## [F-001] Trap said the allowance is the only way to recover expenses
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: trap card
- claim: The allowance is the cedant's only recovery of commission and administration, so any allowance below cost leaves a loss on the ceded share.
- evidence: The ACLI Fact Book 2025, p.82, says the allowance covers the reinsurer's share of the costs of administering the policy. It is a contribution to costs, and the cedant also has the premium it keeps.
- source_rank: 2
- proposed_action: Say that the cedant bears any difference.
- applied: true
- fingerprint: 4257ff9e58c6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this check.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against the sources; worked numbers recomputed in code; links, headings and exam objective lines read; the risk table compared row by row with Model 791 section 4A(6)
- sources_checked: ACLI Life Insurers Fact Book 2025, chapter 6, printed pp.80-82 — https://www.acli.com/-/media/public/pdf/news-and-analysis/publications-and-research/2025fb/6_reinsurance_acli_fact_book_2025.pdf (sha256 de68f5b9131d7b3c9420c6d257dd442c64f628d1b1deef63121b1fad93e557b9); NAIC Life and Health Reinsurance Agreements Model Regulation (MO-791, October 2002), NAIC posting, Sections 2-4, pp.1-5 — https://content.naic.org/sites/default/files/model-law-791.pdf (sha256 8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56); SOA, CP 341 Curated Past Exam Questions and Solutions, September 2026, PDF pp.8-9, 17-20, 36-37 and 55-56 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-341-questions.pdf (sha256 94be26207a669e8837c8899f7115605d0c9c9691a3a07ace1a73168381da3491); American Academy of Actuaries, Asset-Intensive Reinsurance Ceded Offshore From U.S. Life Insurers (February 2024), pp.2 and 12-15 — https://actuary.org/wp-content/uploads/2024/02/risk-brief-bermuda-reinsurance_0.pdf (sha256 847c1632b7d785190303c5c917f928f14ff9dff6abdec7af27b0a1db2564f86e)
