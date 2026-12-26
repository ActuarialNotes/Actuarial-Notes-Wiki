---
target: questions/exam-f3ret/f3ret-an-010.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved before the answer was read. 1.33, 1.018 and 13.5 days recomputed.
- sources_checked: NYU Stern V-Lab, GARCH Model Documentation (long-run variance, mean reversion, half-life), sha256:c99a03db1a70d063687a62c3809f4de92372518f6c49a8af762ea6fe340f5f40 — https://vlab.stern.nyu.edu/docs/volatility/GARCH; Ratliff-Crain, Van Oort, Bagrow, Koehler & Tivnan, Revisiting Cont's Stylized Facts for Modern Stock Markets (arXiv 2311.07738), list of the facts and results for each, sha256:b496e23411069a9643fcc75ed3ccbf680d6da48196486454e2d8489bf53200fb — https://arxiv.org/pdf/2311.07738

## [F-001] Leverage effect stated as settled
- entry_type: finding
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part c
- claim: In real markets a fall tends to raise volatility more than a rise of the same size does.
- evidence: Ratliff-Crain et al., the paper the vault cites for these facts, found no support for the leverage effect in its recent data.
- source_rank: 1
- proposed_action: Say 'in many studies'.
- applied: false
- fingerprint: 680ccb1e1d35

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The explanation now says one intraday study found no support for the leverage effect, which is what the paper reports.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the answer; key agrees; arithmetic recomputed
- sources_checked: NYU Stern V-Lab, GARCH Model Documentation (long-run variance, mean reversion, half-life), sha256:c99a03db1a70d063687a62c3809f4de92372518f6c49a8af762ea6fe340f5f40 — https://vlab.stern.nyu.edu/docs/volatility/GARCH; Ratliff-Crain, Van Oort, Bagrow, Koehler & Tivnan, Revisiting Cont's Stylized Facts for Modern Stock Markets (arXiv 2311.07738), list of the facts and results for each, sha256:b496e23411069a9643fcc75ed3ccbf680d6da48196486454e2d8489bf53200fb — https://arxiv.org/pdf/2311.07738
