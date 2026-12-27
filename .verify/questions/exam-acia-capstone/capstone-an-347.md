---
target: questions/exam-acia-capstone/capstone-an-347.md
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
- evidence: Opened D'Arcy and Gorvett, Measuring the Interest Rate Sensitivity of Loss Reserves (CAS Proceedings, 2000), https://www.casact.org/sites/default/files/database/proceed_proceed00_00365.pdf. It supports an insurer's net worth moves when assets and liabilities don't move together; the percentage is arithmetic. The key and every figure recompute.
- proposed_action: Name in the Source line: D'Arcy and Gorvett, Measuring the Interest Rate Sensitivity of Loss Reserves (CAS Proceedings, 2000), https://www.casact.org/sites/default/files/database/proceed_proceed00_00365.pdf.
- applied: false
- fingerprint: dbcbbf8f77a8

## [F-002] Option E is not the result of the mistake it describes
- entry_type: finding
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- severity: minor
- status: open
- locus: option E and its explanation
- claim: E) 36%, explained as adding a loss on assets and one on liabilities of the same percentage.
- evidence: A 6% fall in assets is 90 and a 6% rise in liabilities is 72, and (90 + 72)/300 = 54%. No version of the described mistake gives 36%. Recomputed in code.
- proposed_action: Change option E to 54%, and its explanation to: "This adds a 6% rise in the liabilities to the 6% fall in the assets: (90 + 72)/300. The liabilities did not change."
- applied: false
- fingerprint: b2e4388d3083

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- status_set: in_review
- checks_run: Solved before reading the key. Recomputed every figure, the wrong options included, in code. Read the published sources named.
- sources_checked: D'Arcy and Gorvett, Measuring the Interest Rate Sensitivity of Loss Reserves (CAS Proceedings, 2000), https://www.casact.org/sites/default/files/database/proceed_proceed00_00365.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Fixed in the current text: outside sources are named, or the wording is corrected. Sources opened.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: Option E is now 54%, which is (90 + 72)/300.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Read whole after the correction, new sources opened. 30% recomputed, and option E is now 54%, (90 + 72)/300.
- sources_checked: D'Arcy and Gorvett, Measuring the Interest Rate Sensitivity of Loss Reserves (CAS Proceedings, 2000), section 7, sha256:9ae45f870df26195c3f6b77fb93c88a96b1bad4da315b90f1f70edbd142bd506 — https://www.casact.org/sites/default/files/database/proceed_proceed00_00365.pdf
