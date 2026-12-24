---
target: Concepts/Counterparty Risk.md
created: 2026-12-23
---

## [F-001] The CVA formula did not state all its assumptions
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- severity: minor
- status: open
- locus: The cost of counterparty risk
- claim: CVA is given as LGD × Σ D(t)·EE(t)·q, with only independence between exposure and credit quality stated.
- evidence: OFR Working Paper 15-16, pages 4 and 7, gives the same sum when exposure and default are independent, with defaults placed on a set of dates. BIS MAR50.3 averages the discounted exposure at the two ends of each period, where the page uses the end only. Neither the timing nor the survival of the other party was stated on the page.
- source_rank: 3
- proposed_action: State that a default falls at the end of a period, that exposure and credit quality are independent, and that the surviving party cannot default.
- applied: true
- fingerprint: dcd2fd3f8097

## [F-002] An unsupported statement about when dealers fail
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- severity: minor
- status: open
- locus: Managing it, last paragraph
- claim: A market fall is when a dealer is also more likely to fail.
- evidence: No source read for this page says this of dealers in general. BIS CRE50 only says that wrong-way risk arises where default and exposure are linked.
- source_rank: 3
- proposed_action: Make the statement conditional.
- applied: true
- fingerprint: 99caccf478ee

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected in the page: State that a default falls at the end of a period, that exposure and credit quality are independent, and that the surviving party cannot default.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected in the page: Make the statement conditional.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Definition, netting, margin, exposure, general and specific wrong-way risk matched to CRE50. The CVA sum was matched to OFR Working Paper 15-16 for independent exposure and default. Every example figure was recomputed with separate code and agrees after any fix logged in this run.
- sources_checked: BIS, Basel Framework CRE50, paragraphs 50.1, 50.15-50.18, 50.26, 50.28, 50.32, 50.35-50.36, sha256:2de98610a89dab143627a20eecb45a3c1064fec547ecde35f49878139037d15b — https://www.bis.org/committees/bcbs/basel-framework/81382/chapter.pdf; Glasserman and Yang, Wrong-Way Risk in Measuring Counterparty Risk, OFR Working Paper 15-16, pp.4 and 7 of the paper, sha256:ba6ae763ba6ca3e6e4080953a9f78cc15262d0f5dc5733810405517d1e351d37 — https://www.financialresearch.gov/working-papers/files/OFRwp-2015-16_Wrong-Way-Risk-in-Measuring-Counterparty-Risk.pdf; BIS, Basel Framework MAR50 (December 2019 version), MAR50.3, sha256:797be9d2421a639d9bf825a7248a6cb391207e3ee6d1a77f71c40dff011bd3b3 — https://www.bis.org/committees/bcbs/basel-framework/81302/chapter-no-footnotes.pdf
- note: BIS MAR50.3 uses the average of the two ends of each period and the page uses the end only, which the page now states. In the MAR50 PDF the formula is an image, so it was read from the text around it. The uses of credit default swaps, rating clauses and clearing houses under Managing it were not matched to a source.
