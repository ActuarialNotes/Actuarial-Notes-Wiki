---
target: Concepts/Yearly Renewable Term Reinsurance.md
created: 2026-12-23
---

## [F-001] Rate guarantees described for the U.S. only
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Renewal and rate guarantees
- claim: Insurers have mostly chosen the lower rates without a guarantee.
- evidence: SOA, Life Reinsurance Treaty Recapture (2020), PDF p.39, says this of direct writers, and PDF p.31 says that in Canada rates are typically guaranteed.
- source_rank: 2
- proposed_action: Give both countries.
- applied: true
- fingerprint: 63f0b18daf42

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
- sources_checked: ACLI Life Insurers Fact Book 2025, chapter 6, printed pp.80-82 — https://www.acli.com/-/media/public/pdf/news-and-analysis/publications-and-research/2025fb/6_reinsurance_acli_fact_book_2025.pdf (sha256 de68f5b9131d7b3c9420c6d257dd442c64f628d1b1deef63121b1fad93e557b9); SOA, CP 341 Curated Past Exam Questions and Solutions, September 2026, PDF pp.8-9, 17-18, 56 and 87 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-341-questions.pdf (sha256 94be26207a669e8837c8899f7115605d0c9c9691a3a07ace1a73168381da3491); SOA, Life Reinsurance Treaty Recapture (2020), PDF pp.30-31 and 39 — https://www.soa.org/globalassets/assets/files/resources/research-report/2020/life-reinsurance-treaty-recapture.pdf (sha256 cc1f7c872bf6d3f7453ceb2b75463183af7f8fefdad960b3bd44e8ac24512270); American Academy of Actuaries, YRT Reinsurance Treatment Under VM-20 (July 2025), slides 3-6 — https://actuary.org/wp-content/uploads/2025/08/Life-Presentation-YRTReinsurance.pdf (sha256 9097c25702f27a315bd5668f8ce5283157435721ed2a619195f4b1b656acb854); NAIC Valuation Manual, 2025 edition, NAIC posting, VM-20 Section 8.B, PDF p.80 — https://content.naic.org/sites/default/files/pbr-data-valuation-manual-2025-edition.pdf (sha256 d48f5ee7576b92c76d2e60f9dac51134d4240c32ff98653afbe6d8bb28191add); NAIC Life and Health Reinsurance Agreements Model Regulation (MO-791, October 2002), NAIC posting, Section 3, p.1 — https://content.naic.org/sites/default/files/model-law-791.pdf (sha256 8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56); NAIC Statutory Accounting Principles Working Group, agenda item 2024-06, Risk Transfer Analysis on Combination Reinsurance Contracts, NAIC posting, scope question and answer on YRT and nonproportional treaties — https://content.naic.org/sites/default/files/inline-files/24-06%20-%20RT%20YRT-Combo%20contracts_0.docx (sha256 1e966166a1d0692ad56a510f8846a8fb584a3c5f2e87d4205a7b6243d1096b57)
- note: The limit on the YRT exemption is read from the NAIC's own posting, which quotes its accounting manual.
