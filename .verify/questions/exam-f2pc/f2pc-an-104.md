---
target: questions/exam-f2pc/f2pc-an-104.md
created: 2026-12-23
---

## [F-001] Share of the gap from the higher mean understated
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:28Z/f830
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b
- claim: Roughly 900 of 1,617 comes from the higher mean
- evidence: The means differ by 944; recomputed, the effect is about 967
- proposed_action: Say a little under 1,000
- applied: true
- fingerprint: a1f40465904e

## [F-002] ODP limitation stated wrongly
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:28Z/f830
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part a table
- claim: Negative increments cause trouble
- evidence: Meyers p. 12: negative increments are allowed while column sums stay positive
- proposed_action: State the column-sum condition
- applied: true
- fingerprint: e49cd133c2f2

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:28Z/f830
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Tables 4.1 and 5.2 read; lognormal percentiles recomputed
- sources_checked: Meyers, Stochastic Loss Reserving Using Bayesian MCMC Models (CAS Monograph 8, 2nd ed.), pp. 7-18, 31, 37 and 78, sha256:3c01999f6c8a170dc412968658d4f7d673d637e74cb27d84b4173ea60532d2d1 — https://www.casact.org/sites/default/files/2021-02/08-Meyers.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:29Z/0fff
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Applied: Say a little under 1,000. Text re-read after the edit against the cited source.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:29Z/0fff
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Applied: State the column-sum condition. Text re-read after the edit against the cited source.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:29Z/0fff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Tables 4.1 and 5.2 read; lognormal percentiles recomputed
- sources_checked: Meyers, Stochastic Loss Reserving Using Bayesian MCMC Models (CAS Monograph 8, 2nd ed.), pp. 7-18, 31, 37 and 78, sha256:3c01999f6c8a170dc412968658d4f7d673d637e74cb27d84b4173ea60532d2d1 — https://www.casact.org/sites/default/files/2021-02/08-Meyers.pdf
