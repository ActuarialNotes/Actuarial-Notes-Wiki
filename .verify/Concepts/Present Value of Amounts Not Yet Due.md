---
target: Concepts/Present Value of Amounts Not Yet Due.md
created: 2026-12-23
---

## [F-001] Runoff trap overstated its effect
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: trap card
- claim: Using the whole year-end reserve makes any growing block look deficient.
- evidence: The test compares an old reserve with later payments and reserves on the same claims (SOA CP 321 solutions, November 2025, PDF p.121). Including newer claims adds amounts the old reserve never covered, but a large enough margin can still leave it looking adequate.
- source_rank: 1
- proposed_action: Say that an adequate reserve can look deficient.
- applied: true
- fingerprint: 36fecf93bb25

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
- checks_run: every sentence read against the sources; worked numbers recomputed in code; links, headings and exam objective lines read; the accrued and unaccrued split and the experience rule compared with the model regulation itself
- sources_checked: NAIC Health Insurance Reserves Model Regulation (MO-10, 2nd Quarter 2017), NAIC posting, Sections 2A-2C, Appendix A II and Appendix B, pp.2-6 and 21-22 — https://content.naic.org/sites/default/files/model-law-10.pdf (sha256 f93d002ae49666897419d0b0f5e94341fd18f8f431d8c35535d8715c734a3133); NAIC Annual Statement Instructions, Life, Accident & Health/Fraternal, 2026, free NAIC download, Exhibit 6 line 10 and Exhibit 8 Part 1 line 3, PDF pp.156 and 159 — https://content.naic.org/sites/default/files/publication-asi-lua-25.pdf (sha256 40386c6d1183a4a34d738738703e70c7f8dbe6d025bc2115538cca1b2695ccbc); SOA, CP 321 Curated Past Exam Solutions, November 2025, PDF pp.121-123 (tabular reserve formula, runoff studies with interest, sufficiency) — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf (sha256 80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698); American Academy of Actuaries, Claim Reserve Assumption Basis for Long-Term Disability Policies (July 2017), p.2 — https://actuary.org/wp-content/uploads/2017/07/Acad_taxwg_brief_LTD_072817.pdf (sha256 249a344e9cbad95e8c7632b7083aac6213cf242d4d483da2b7d849ab044ded42); NAIC Valuation Manual, 2025 edition, NAIC posting, VM-26 — https://content.naic.org/sites/default/files/pbr-data-valuation-manual-2025-edition.pdf (sha256 d48f5ee7576b92c76d2e60f9dac51134d4240c32ff98653afbe6d8bb28191add)
- note: The runoff inequality is the present value identity behind the SOA's description, with payments placed at mid-year.
