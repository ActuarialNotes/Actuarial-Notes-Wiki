---
target: Concepts/Interest Rate Model.md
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
- evidence: Privault's notes on short rates agree on the Vasicek and Cox-Ingersoll-Ross models, the Feller condition and the time-dependent models.
- source_rank: 1
- proposed_action: Link the models to https://personal.ntu.edu.sg/nprivault/MA5182/short-rates-bond-pricing.pdf
- applied: false
- fingerprint: 789cf5e1f971

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Definitions and formulas were compared with the sources listed. Every worked example was recalculated in code and agrees.
- sources_checked: Short Rates and Bond Pricing (Chapter 17) - Introduction to Stochastic Finance with Market Examples, sections 17.1 and 17.4, Proposition 17.2, sha256:3ff44894bcc442a707b359681391a7bccbec41a3a56236e49d1f248bae550cf4 — https://personal.ntu.edu.sg/nprivault/MA5182/short-rates-bond-pricing.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Privault's chapter 17 covers the short-rate models, their bond prices and the time-dependent versions. It is on the author's own site.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: new link opened
- sources_checked: Short Rates and Bond Pricing (Chapter 17) - Introduction to Stochastic Finance with Market Examples, sections 17.1 and 17.4, Proposition 17.2, sha256:3ff44894bcc442a707b359681391a7bccbec41a3a56236e49d1f248bae550cf4 — https://personal.ntu.edu.sg/nprivault/MA5182/short-rates-bond-pricing.pdf
