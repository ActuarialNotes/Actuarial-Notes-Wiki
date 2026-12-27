---
target: Concepts/Itō Integral.md
created: 2026-12-23
---

## [F-001] A statement about one integrand was written for all of them
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- severity: minor
- status: open
- locus: The start of each interval
- claim: Using the end of each interval in place of the start adds the sum of the squared increments, which tends to T.
- evidence: The difference between the two sums is the sum of (change in the integrand) × (change in W). That is the sum of squared increments only when the integrand is W itself. For an integrand that is not random and changes smoothly, it tends to zero.
- source_rank: 5
- proposed_action: Limit the sentence to the integral of W.
- applied: true
- fingerprint: 57593b36b650

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected in the page: Limit the sentence to the integral of W.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Definition with the start of each interval, square-integrable adapted integrands, zero mean and the normal result for non-random integrands matched to the source. Every example figure was recomputed with separate code and agrees after any fix logged in this run.
- sources_checked: Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 4, Definitions 4.17 and 4.18, Propositions 4.12, 4.20 and 4.21, sha256:450f58a061c576493c1908c80487c92e198583cb464c01b4fd83a0d06fb791b4 — https://personal.ntu.edu.sg/nprivault/MA5182/brownian-motion-stochastic-calculus.pdf
- note: The sentence on using the end of each interval was derived, and corrected in this run.
