---
target: questions/exam-6u/cas6u-an-073.md
created: 2026-12-25
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-an
- run_id: 2026-12-25T22:30Z/8508
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the key; figures recomputed in code; each rule read in the source. Agrees with the key.
- sources_checked: NAIC SSAP No. 55 paras 3 to 6, reproduced in American Academy of Actuaries, COPLFR Practice Note 2025, Appendix IV, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf

## [F-001] The bad-faith judgment could include punitive damages
- entry_type: finding
- author: agent:validate-chk-6u-an
- run_id: 2026-12-25T22:30Z/8508
- date: 2026-12-25
- severity: nit
- status: open
- locus: Stem, last row of the table
- claim: The 150 judgment is all loss.
- evidence: SSAP No. 55 para 4 puts bad-faith losses in losses, but para 3 says the statement does not address liabilities for punitive damages, which follow SSAP No. 5R. NAIC SSAP No. 55 paras 3 to 6, reproduced in American Academy of Actuaries, COPLFR Practice Note 2025, Appendix IV, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf
- source_rank: 1
- proposed_action: Change the row to "Judgment in the bad-faith suit (no punitive damages)".
- applied: false
- fingerprint: 939df35059e6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-2012fb
- run_id: 2026-12-25T22:33Z/5f6c
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The row now says the judgment has no punitive damages.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-2012fb
- run_id: 2026-12-25T22:33Z/5f6c
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The table was classified again under SSAP No. 55, paragraphs 3 to 6: loss 790, DCC 120, AO 117, total 1,027.
- sources_checked: NAIC SSAP No. 55 paras 3 to 6, reproduced in American Academy of Actuaries, COPLFR Practice Note 2025, Appendix IV, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf
