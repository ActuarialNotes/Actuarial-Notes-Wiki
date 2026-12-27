---
target: Concepts/Funds Withheld Reinsurance.md
created: 2026-12-23
---

## [F-001] Unsupported claim that the withheld amount is often below the reserve
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Why it is used, last paragraph
- claim: The amount withheld is often smaller than the ceded reserve.
- evidence: No source that may be cited says how often. The SOA's CP 341 example (PDF pp.18-20) and this page's own formula show the opening balance is the ceded reserve less the allowance.
- source_rank: 2
- proposed_action: State the arithmetic instead, and name the exceptions to segregation from Model 791 section 4A(7)(b).
- applied: true
- fingerprint: b064c9bc129c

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
- checks_run: every sentence read against the sources; worked numbers recomputed in code; links, headings and exam objective lines read
- sources_checked: SOA, CP 341 Curated Past Exam Questions and Solutions, September 2026, PDF pp.17-20, 36-37 and 54-56 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-341-questions.pdf (sha256 94be26207a669e8837c8899f7115605d0c9c9691a3a07ace1a73168381da3491); SOA, CP 341 July 2026 solutions, PDF pp.3 and 30 — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf (sha256 acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe); American Academy of Actuaries, Asset-Intensive Reinsurance Ceded Offshore From U.S. Life Insurers (February 2024), pp.13-15 — https://actuary.org/wp-content/uploads/2024/02/risk-brief-bermuda-reinsurance_0.pdf (sha256 847c1632b7d785190303c5c917f928f14ff9dff6abdec7af27b0a1db2564f86e); NAIC Life and Health Reinsurance Agreements Model Regulation (MO-791, October 2002), NAIC posting, Section 4A(7), pp.4-5 — https://content.naic.org/sites/default/files/model-law-791.pdf (sha256 8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56)
- note: The segregation sentence was compared with Model 791 section 4A(7) and now names the main exceptions.
