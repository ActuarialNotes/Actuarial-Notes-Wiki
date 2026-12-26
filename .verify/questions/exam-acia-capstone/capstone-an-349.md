---
target: questions/exam-acia-capstone/capstone-an-349.md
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
- evidence: Opened Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf. It supports max(S, K) = S + max(K - S, 0), so a guarantee on an account is a put the guarantor has written. The key and every figure recompute.
- proposed_action: Name in the Source line: Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf.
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
- sources_checked: Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf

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
- checks_run: Read whole after the correction, new sources opened. Payoff identity worked.
- sources_checked: Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), sha256:c373b3c8100f60a43036b2a45a4d13aa51e389eecf7aee24227a21667960c40e — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf
