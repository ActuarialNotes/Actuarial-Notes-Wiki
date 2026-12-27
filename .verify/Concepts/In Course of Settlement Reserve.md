---
target: Concepts/In Course of Settlement Reserve.md
created: 2026-12-23
---

## [F-001] Pending claim reserve left out payments already owed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: major
- status: open
- locus: Pending long-term disability claims
- claim: Pending reserve = pending factor x tabular reserve, for claims in the elimination period or still being assessed.
- evidence: SOA CP 321 solutions, November 2025, PDF pp.125-126: past the elimination period the reserve is the pending factor times the sum of the tabular reserve and 'the accumulated value of past claim payments that have not yet been made'. PDF p.123 says most candidates lost credit by leaving those payments out. The tabular reserve alone is right only during the elimination period.
- source_rank: 1
- proposed_action: Add the accumulated past payments to the formula and the example.
- applied: true
- fingerprint: 0dbe566a007f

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
- sources_checked: NAIC Annual Statement Instructions, Life, Accident & Health/Fraternal, 2026, free NAIC download, Exhibit 6 line 10 and Exhibit 8 Part 1 lines 1-3, PDF pp.156 and 159 — https://content.naic.org/sites/default/files/publication-asi-lua-25.pdf (sha256 40386c6d1183a4a34d738738703e70c7f8dbe6d025bc2115538cca1b2695ccbc); NAIC 2026 Annual Statement Blank, Life, Accident & Health/Fraternal, NAIC posting, Exhibit 8 Part 1 and its footnote (b), PDF p.33 — https://content.naic.org/sites/default/files/publication-asb-life.pdf (sha256 74fbde77100b982b3f28d554c2cf80cc3d5e5fd252a8c6999279de09dddc7d9a); NAIC Health Insurance Reserves Model Regulation (MO-10, 2nd Quarter 2017), NAIC posting, Section 2E and Appendix B, pp.6 and 21-22 — https://content.naic.org/sites/default/files/model-law-10.pdf (sha256 f93d002ae49666897419d0b0f5e94341fd18f8f431d8c35535d8715c734a3133); ASOP No. 5, Incurred Health and Disability Claims (ASB), sections 2.5, 2.9, 2.17, 3.4.1 and 3.4.2 — https://www.actuarialstandardsboard.org/wp-content/uploads/2017/04/asop005_186.pdf (sha256 82eb32ba5231dc434cbe4779c34e19e901f69cb85b035ffe06af21cd8c4093c9); SOA, CP 321 Curated Past Exam Solutions, November 2025, PDF pp.123, 125-126 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf (sha256 80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698); SOA, CP 321 Curated Past Exam Questions, September 2026, PDF pp.82-83 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf (sha256 7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6)
- note: The formula and example for pending disability claims were corrected. The symbols in the average-cost formula are this page's own; the method, cost per claim times claim volume, is ASOP No. 5 section 3.4.2.
