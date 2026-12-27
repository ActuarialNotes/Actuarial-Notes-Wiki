---
target: Concepts/Caplet Volatility.md
created: 2026-12-25
---

## [F-001] Stripping needs caps with the same strike
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- severity: minor
- status: open
- locus: Caps and caplets, first paragraph
- claim: The difference between the prices of a two-year and a three-year cap is the price of the caplets in the third year.
- evidence: That is so only if the caps have the same strike. With different strikes the first two years’ caplets don’t cancel.
- proposed_action: "The difference between the prices of a two-year and a three-year cap with the same strike is the price of the caplets in the third year."
- applied: false
- fingerprint: a345e5ecded2

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Every formula and worked figure recomputed. The Hull-White example gives 0.003506, 29.3% and 0.94%, as printed.
- sources_checked: Haugh, Market Models, equations (3) and (26) and the smile section, sha256:659cf486dc8fcd226c99d8f660388362cee0baa0e7f89728ebfe08a55d856a54 — http://www.columbia.edu/~mh2078/market_models.pdf; Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The page now says that the caps have the same strike.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The changes were compared with the sources and every example was recalculated.
- sources_checked: Haugh, Market Models, equations (3) and (26) and the smile section, sha256:659cf486dc8fcd226c99d8f660388362cee0baa0e7f89728ebfe08a55d856a54 — http://www.columbia.edu/~mh2078/market_models.pdf; Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf
