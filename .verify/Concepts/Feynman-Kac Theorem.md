---
target: Concepts/Feynman-Kac Theorem.md
created: 2026-12-25
---

## [F-001] The page names no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: whole page
- claim: The page states its definitions and results without naming a document.
- evidence: Kohn's NYU lecture notes state the theorem with a discount rate that depends on the process (section 1, equations 2 and 3).
- source_rank: 1
- proposed_action: Link the theorem to https://math.nyu.edu/~kohn/pde.finance/2014/section1.pdf
- applied: false
- fingerprint: 789cf5e1f971

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Definitions and formulas were compared with the sources listed. Every worked example was recalculated in code and agrees.
- sources_checked: R. Kohn (NYU), PDE for Finance, 2014 lecture notes, section 1, equations 2 and 3, pp.2-3, sha256:3ac4b4c0a82335fb8ff11cefc7132d4ebff4891296b272ad29576442f33ed179 — https://math.nyu.edu/~kohn/pde.finance/2014/section1.pdf; Black-Scholes Pricing and Hedging (Chapter 6) - Introduction to Stochastic Finance with Market Examples, Proposition 6.1, sha256:167696a4bbddc0a46390bb60e20e70fa3912df0a1ff520012d1405561eba3b38 — https://personal.ntu.edu.sg/nprivault/MA5182/black-scholes-pde.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Kohn's section 1, equations 2 and 3, has the same argument with a discount factor. It is on the author's own site.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: new link opened
- sources_checked: R. Kohn (NYU), PDE for Finance, 2014 lecture notes, section 1, equations 2 and 3, pp.2-3, sha256:3ac4b4c0a82335fb8ff11cefc7132d4ebff4891296b272ad29576442f33ed179 — https://math.nyu.edu/~kohn/pde.finance/2014/section1.pdf; Black-Scholes Pricing and Hedging (Chapter 6) - Introduction to Stochastic Finance with Market Examples, Proposition 6.1, sha256:167696a4bbddc0a46390bb60e20e70fa3912df0a1ff520012d1405561eba3b38 — https://personal.ntu.edu.sg/nprivault/MA5182/black-scholes-pde.pdf
