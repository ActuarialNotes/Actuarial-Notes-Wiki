---
target: Concepts/Non-proportional Reinsurance.md
created: 2026-12-23
---

## [F-001] Trap did not say that writers differ
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: trap card
- claim: Excess-of-retention life reinsurance is proportional, stated as settled.
- evidence: The ACLI Fact Book 2025, p.82, lists excess of retention under proportional reinsurance, and Swiss Re, a CP 341 reading, calls surplus reinsurance the most common proportional cover (printed p.26). A Milliman article of January 2021 groups surplus cover with nonproportional reinsurance.
- source_rank: 2
- proposed_action: Keep the classification the exam reading uses and say that some writers differ.
- applied: true
- fingerprint: 4aef0f07b950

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
- sources_checked: Swiss Re, The Essential Guide to Reinsurance (CP 341 reading), printed pp.24-30 — https://www.swissre.com/dam/jcr:d06472ab-2625-48cf-8b4e-7c7ac8aa63f0/The-essential-guide-to-reinsurance.pdf (sha256 e142d20405d58ba328254364815c89aadf120ab649f4f2b08643da1662a25fc9); ACLI Life Insurers Fact Book 2025, chapter 6, printed pp.80-82 — https://www.acli.com/-/media/public/pdf/news-and-analysis/publications-and-research/2025fb/6_reinsurance_acli_fact_book_2025.pdf (sha256 de68f5b9131d7b3c9420c6d257dd442c64f628d1b1deef63121b1fad93e557b9); SOA, CP 341 Curated Past Exam Questions and Solutions, September 2026, PDF pp.17-18 and 90-93 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-341-questions.pdf (sha256 94be26207a669e8837c8899f7115605d0c9c9691a3a07ace1a73168381da3491); NAIC Life and Health Reinsurance Agreements Model Regulation (MO-791, October 2002), NAIC posting, Section 3, p.1 — https://content.naic.org/sites/default/files/model-law-791.pdf (sha256 8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56); NAIC Statutory Accounting Principles Working Group, agenda item 2024-06, Risk Transfer Analysis on Combination Reinsurance Contracts, NAIC posting, scope question and answer on YRT and nonproportional treaties — https://content.naic.org/sites/default/files/inline-files/24-06%20-%20RT%20YRT-Combo%20contracts_0.docx (sha256 1e966166a1d0692ad56a510f8846a8fb584a3c5f2e87d4205a7b6243d1096b57); Milliman, Mortality and catastrophe risk reinsurance (January 2021) — https://www.milliman.com/en/insight/mortality-and-catastrophe-risk-reinsurance (sha256 3dded973d9f230464e5eb8882e87edef426c4cac0136f1e8721cf1ea77e12c7f)
- note: The classification of excess of retention follows Swiss Re and the ACLI. The Milliman article classes it differently.
