---
target: questions/exam-acia-capstone/capstone-an-348.md
created: 2026-12-25
---

## [F-001] No published source is named
- entry_type: finding
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- severity: nit
- status: open
- locus: the Source line
- claim: The Source line cites only Actuarial Notes pages.
- evidence: Opened Options Industry Council, Collar (Protective Collar), https://www.optionseducation.org/strategies/all-strategies/collar-protective-collar; Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf. It supports the collar as a floor and a ceiling on a long position; the recommendation is reasoning. The key and every figure recompute.
- proposed_action: Name in the Source line: Options Industry Council, Collar (Protective Collar), https://www.optionseducation.org/strategies/all-strategies/collar-protective-collar; Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf.
- applied: false
- fingerprint: dbcbbf8f77a8

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved before reading the key. Recomputed every figure, the wrong options included, in code. Read the published sources named.
- sources_checked: Options Industry Council, Collar (Protective Collar), https://www.optionseducation.org/strategies/all-strategies/collar-protective-collar; Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf

## [F-002] The study note does not cover interest rate floors or swaptions
- entry_type: finding
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- severity: nit
- status: open
- locus: Source line
- claim: Floors and receiver swaptions gain when rates fall.
- evidence: A search of the text of IFM-22-18 finds no swaption or interest rate floor. It names interest rate futures and swaps. Berends and King report floors, swaptions and receive-fixed swaps in the hedges of life insurers. The statement itself is right.
- proposed_action: Add to the Source line: Berends and King, *Derivatives and collateral at U.S. life insurers* (Chicago Fed, 2015) (https://www.chicagofed.org/-/media/publications/economic-perspectives/2015/1q2015-part2-berends-king-pdf.pdf?sc_lang=en).
- applied: false
- fingerprint: 462b99a8db7b

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Fixed in the current text: outside sources are named, or the wording is corrected. Sources opened.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Read whole after the correction, new sources opened. Payoff table recomputed.
- sources_checked: Options Industry Council, Collar (Protective Collar), sha256:f08576c7231cbd62bdd0a773e9f73b60f15defb3c66dd9fed5df933a5c00480b — https://www.optionseducation.org/strategies/all-strategies/collar-protective-collar; Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), sha256:c373b3c8100f60a43036b2a45a4d13aa51e389eecf7aee24227a21667960c40e — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf; Berends and King, Derivatives and collateral at U.S. life insurers (Chicago Fed, Economic Perspectives 1Q 2015), sha256:24bbe840461a92e87ba977e8587aa2fe5c28cbb8d9e8ae3270dca1f4c5abcf94 — https://www.chicagofed.org/-/media/publications/economic-perspectives/2015/1q2015-part2-berends-king-pdf.pdf?sc_lang=en

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:36Z/5627
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: Berends and King is now cited and covers floors and swaptions.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:36Z/5627
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file. Only the Source line changed since the last pass. The new source was opened and covers what it is cited for.
- sources_checked: Options Industry Council, Collar (Protective Collar), sha256:f08576c7231cbd62bdd0a773e9f73b60f15defb3c66dd9fed5df933a5c00480b — https://www.optionseducation.org/strategies/all-strategies/collar-protective-collar; Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), sha256:c373b3c8100f60a43036b2a45a4d13aa51e389eecf7aee24227a21667960c40e — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf; Berends and King, Derivatives and collateral at U.S. life insurers (Chicago Fed, Economic Perspectives 1Q 2015), sha256:24bbe840461a92e87ba977e8587aa2fe5c28cbb8d9e8ae3270dca1f4c5abcf94 — https://www.chicagofed.org/-/media/publications/economic-perspectives/2015/1q2015-part2-berends-king-pdf.pdf?sc_lang=en
