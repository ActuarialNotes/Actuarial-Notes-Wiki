---
target: questions/exam-acia-capstone/capstone-an-326.md
created: 2026-12-25
---

## [F-001] A forced sale of assets is given as a direct cost
- entry_type: finding
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- severity: minor
- status: open
- locus: part b, the direct costs
- claim: Losses from selling assets in a hurry are listed as a direct cost.
- evidence: Andrade and Kaplan (1997), section 5.2, give direct costs as about 3% of value from earlier studies and count asset sales at depressed prices among the costs of operating changes, beside lost customers and suppliers.
- proposed_action: Give court costs, and the fees of lawyers, accountants and the trustee, as the direct costs. Move the forced sale of assets to the indirect costs.
- applied: false
- fingerprint: fcd2b45d00c8

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- status_set: in_review
- checks_run: Solved before reading the key. Recomputed every figure, the wrong options included, in code. Read the published sources named.
- sources_checked: https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/NewDistress.pdf; Andrade and Kaplan, How Costly is Financial (not Economic) Distress? (NBER working paper 6145, 1997), https://www.nber.org/papers/w6145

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
- checks_run: Read whole after the correction, new sources opened. Table recomputed. A forced sale is now an indirect cost.
- sources_checked: Damodaran, Dealing with Distress in Valuation, sha256:bde6bad1ff1fee2a095641d9f79429db780397f465253ffff50473b874e3a957 — https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/NewDistress.pdf; Andrade and Kaplan, How Costly is Financial (not Economic) Distress? (NBER working paper 6145, 1997), abstract, sha256:f02de4e9b0eb479a419eae6378f8e226f27c14eaa26a303f39208eda5d562b28 — https://www.nber.org/papers/w6145
