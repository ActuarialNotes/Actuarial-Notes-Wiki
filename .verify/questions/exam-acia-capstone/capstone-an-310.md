---
target: questions/exam-acia-capstone/capstone-an-310.md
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
- evidence: Opened Kogan and Wang, 15.415x Lecture 7: Arbitrage Pricing Theory, https://courses.edx.org/assets/courseware/v1/188cac18ccf077b2bc1a5a9dae8f1f46/asset-v1:MITx+15.415.1x+3T2022+type@asset+block/Lec_07.pdf. It supports the return equation with factor surprises and a firm-specific shock, and risk premium = price of risk x loading. The key and every figure recompute.
- proposed_action: Name in the Source line: Kogan and Wang, 15.415x Lecture 7: Arbitrage Pricing Theory, https://courses.edx.org/assets/courseware/v1/188cac18ccf077b2bc1a5a9dae8f1f46/asset-v1:MITx+15.415.1x+3T2022+type@asset+block/Lec_07.pdf.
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
- sources_checked: Kogan and Wang, 15.415x Lecture 7: Arbitrage Pricing Theory, https://courses.edx.org/assets/courseware/v1/188cac18ccf077b2bc1a5a9dae8f1f46/asset-v1:MITx+15.415.1x+3T2022+type@asset+block/Lec_07.pdf
