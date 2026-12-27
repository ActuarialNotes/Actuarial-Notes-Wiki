---
target: Concepts/Markov Chain Monte Carlo.md
created: 2026-12-23
---

## [F-001] Convergence threshold treated as proof
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- severity: minor
- status: open
- locus: PSRF example and trap
- claim: Draws above the target are not a sample from the posterior
- evidence: Meyers 2015 p. 52: Brooks et al. accept 1.1, he uses 1.05 and runs longer
- proposed_action: Say he would run longer and the draws cannot be relied on
- applied: true
- fingerprint: 688195d5a917

## [F-002] CAY improvement stated for all lines
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- severity: minor
- status: open
- locus: Mack and bootstrap comparison
- claim: Correlation improved the fit on incurred claims
- evidence: Meyers 2019 p. 40: improved for CA, PA and WC; almost identical for OL
- proposed_action: Say three of the four lines
- applied: true
- fingerprint: 6a515d6e7626

## [F-003] Reserve step presented as part of the source
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- severity: minor
- status: open
- locus: From posterior samples to a reserve distribution
- claim: Reserve is simulated ultimate less paid
- evidence: Meyers stops at ultimate claims; Friedland defines unpaid claims as ultimate less paid
- proposed_action: Separate the two
- applied: true
- fingerprint: b2a1bb315618

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Applied: Say he would run longer and the draws cannot be relied on. Text re-read after the edit against the cited source.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Applied: Say three of the four lines. Text re-read after the edit against the cited source.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Applied: Separate the two. Text re-read after the edit against the cited source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Algorithm, phases, acceptance rates, PSRF and thinning read in Monograph 1 Appendix B-C; model, priors, diagnostics, Tables 4.1 and 5.2 and every test result read in Monograph 8; four examples recomputed
- sources_checked: Meyers, Stochastic Loss Reserving Using Bayesian MCMC Models (CAS Monograph 1, 2015), Appendices B and C, pp. 46-54, sha256:adcde6fc6b09e78fbbfeb56b823303fa6af9671b0bd404e4e0ce3ed10aa1b723 — https://www.casact.org/sites/default/files/2021-02/01-Meyers.PDF; Meyers, Stochastic Loss Reserving Using Bayesian MCMC Models (CAS Monograph 8, 2nd ed.), pp. 2-3, 7-21, 29-31, 34-40 and 77-78, sha256:3c01999f6c8a170dc412968658d4f7d673d637e74cb27d84b4173ea60532d2d1 — https://www.casact.org/sites/default/files/2021-02/08-Meyers.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), p. 102, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
