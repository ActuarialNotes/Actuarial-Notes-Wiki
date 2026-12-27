---
target: Concepts/Cash Flow Testing.md
created: 2026-12-23
---

## [F-001] Trap overstated what a level-lapse test does
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: trap card
- claim: A block tested with level lapses under rising rates never has to sell bonds at a loss.
- evidence: ASOP No. 7 section 3.6 asks only that interdependent assumptions, such as interest and lapse rates, be consistent within a scenario. A block with level lapses can still have a negative net cash flow and sell bonds at a loss.
- source_rank: 2
- proposed_action: Say that such a test understates the sales at a loss.
- applied: true
- fingerprint: 53f15fed70e3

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
- sources_checked: ASOP No. 22, Statements of Actuarial Opinion Based on Asset Adequacy Analysis (ASB), sections 2.5 and 3.1.1 — https://www.actuarialstandardsboard.org/wp-content/uploads/2021/11/asop022_203.pdf (sha256 0a8bcae0c39f88948e4ec8c4faf54645e67fe28a075c277a64af2abc9a8b0baa); ASOP No. 7, Life or Health Cash Flow Analysis (ASB, December 2025), sections 2.3-2.4, 3.1-3.7 and Appendix 1 — https://www.actuarialstandardsboard.org/wp-content/uploads/2026/01/asop007_219.pdf (sha256 762b399b8849da5f99c470573cee1ef00be4d2bd04df00cd1b566a3b86fb1d86); NAIC Life and Health Reinsurance Agreements Model Regulation (MO-791, October 2002), NAIC posting, Section 4A(6), definitions of reinvestment and disintermediation risk, pp.2-3 — https://content.naic.org/sites/default/files/model-law-791.pdf (sha256 8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56); NAIC Actuarial Guideline LI (AG 51), amended August 2024, NAIC posting, Background and assumption sections — https://content.naic.org/sites/default/files/inline-files/Pages%20from%202024_Ag.pdf (sha256 b12c011c0e9166a4b253152a4ddd921624d5e4aedb1df2ecb9113dcaf5c9e336); American Academy of Actuaries, Claim Reserve Assumption Basis for Long-Term Disability Policies (July 2017), pp.2-3 (level premiums, claim termination) — https://actuary.org/wp-content/uploads/2017/07/Acad_taxwg_brief_LTD_072817.pdf (sha256 249a344e9cbad95e8c7632b7083aac6213cf242d4d483da2b7d849ab044ded42); SOA, CP 321 Curated Past Exam Solutions, November 2025, PDF p.140 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf (sha256 80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698)
- note: Two unsourced reasons were reworded: why falling rates hurt, and why reinvestment risk matters on level-premium health business.
