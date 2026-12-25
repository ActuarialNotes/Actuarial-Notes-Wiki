---
target: Concepts/Heath-Jarrow-Morton Model.md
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
- evidence: Privault's notes give the model and its no-arbitrage condition (Definition 18.13, Proposition 18.14). Pirjol and Zhu (2019) report that rates grow without limit when the volatility is proportional to the rate.
- source_rank: 1
- proposed_action: Link the condition to https://personal.ntu.edu.sg/nprivault/MA5182/forward_rates.pdf and the last point under Strengths and difficulties to https://arxiv.org/pdf/1908.07102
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
- sources_checked: Forward Rates (Chapter 18) - Introduction to Stochastic Finance with Market Examples, Definition 18.13 and Proposition 18.14, pp.673-674, sha256:f376ffd3e35cc2c8ca55f94cdf3258f198c10b416bae04ced3e9968aa79b37d5 — https://personal.ntu.edu.sg/nprivault/MA5182/forward_rates.pdf; Pirjol and Zhu, Explosion in the quasi-Gaussian HJM model (2019), abstract and introduction, sha256:a9cde59de5444d4d96509d4bed5f96ea88e7caf3a12793c0e557b7fa73d0eb4f — https://arxiv.org/pdf/1908.07102

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Privault's Proposition 18.14 is the condition shown. Pirjol and Zhu say that rates explode in HJM models with log-normal volatility. Both copies were posted by the authors.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: new links opened
- sources_checked: Forward Rates (Chapter 18) - Introduction to Stochastic Finance with Market Examples, Definition 18.13 and Proposition 18.14, pp.673-674, sha256:f376ffd3e35cc2c8ca55f94cdf3258f198c10b416bae04ced3e9968aa79b37d5 — https://personal.ntu.edu.sg/nprivault/MA5182/forward_rates.pdf; Pirjol and Zhu, Explosion in the quasi-Gaussian HJM model (2019), abstract and introduction, sha256:a9cde59de5444d4d96509d4bed5f96ea88e7caf3a12793c0e557b7fa73d0eb4f — https://arxiv.org/pdf/1908.07102
