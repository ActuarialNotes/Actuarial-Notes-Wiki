---
target: Concepts/Automatic Reinsurance.md
created: 2026-12-23
---

## [F-001] Unsupported claim about how common automatic reinsurance is
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: opening paragraph
- claim: In life insurance automatic reinsurance is the usual way to reinsure new business.
- evidence: None of the sources read (SOA treaty reports, ACLI Fact Book, Swiss Re guide, SOA CP 341 solutions) says so.
- source_rank: 2
- proposed_action: Remove the claim.
- applied: true
- fingerprint: d31887fc3b95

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
- sources_checked: SOA, Life Reinsurance Treaty Construction (2013), sections 5.13 and 5.14 and Appendix 2, PDF pp.11-12, 49-53, 84-85 — https://www.soa.org/globalassets/assets/files/research/projects/research-2013-life-reins-treaty-cons-report.pdf (sha256 8d816d5b96875a0f77c50b980c2b755473a60ead77743f1078278dff8637753e); Swiss Re, The Essential Guide to Reinsurance (CP 341 reading), printed pp.23-27 — https://www.swissre.com/dam/jcr:d06472ab-2625-48cf-8b4e-7c7ac8aa63f0/The-essential-guide-to-reinsurance.pdf (sha256 e142d20405d58ba328254364815c89aadf120ab649f4f2b08643da1662a25fc9); ACLI Life Insurers Fact Book 2025, chapter 6, printed pp.80-82 — https://www.acli.com/-/media/public/pdf/news-and-analysis/publications-and-research/2025fb/6_reinsurance_acli_fact_book_2025.pdf (sha256 de68f5b9131d7b3c9420c6d257dd442c64f628d1b1deef63121b1fad93e557b9); SOA, CP 341 July 2026 solutions, PDF pp.31-32 — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf (sha256 acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe)
- note: The three amounts are defined from the treaty report's discussion of retention, binding and jumbo limits. The examples follow from the treaty terms stated in them.
