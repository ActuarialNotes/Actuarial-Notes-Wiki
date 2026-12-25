---
target: Concepts/Money.md
created: 2026-12-25
---

## [F-001] M1++ is defined too narrowly
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:09Z/4a07
- date: 2026-12-25
- severity: minor
- status: open
- locus: Measuring money
- claim: M1++ adds their non-chequable deposits that can be withdrawn on notice.
- evidence: Bank of Canada, Selected monetary aggregates and their components, read by WebFetch — https://www.bankofcanada.ca/rates/banking-and-financial-statistics/selected-monetary-aggregates-and-their-components-formerly-e1/: M1++ is M1+ plus non-chequable notice deposits at chartered banks plus all non-chequable deposits at trust and mortgage loan companies, credit unions and caisses populaires.
- proposed_action: Replace with: M1++ adds banks' non-chequable deposits that can be withdrawn on notice, and all non-chequable deposits at the other institutions.
- applied: false
- fingerprint: 89519b245d66

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:09Z/4a07
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Definitions, formulas and dated figures compared with the sources; worked examples reworked. The fourth function, deferred payment, was not located in a source.
- sources_checked: Bank of Canada, Selected monetary aggregates and their components, read by WebFetch — https://www.bankofcanada.ca/rates/banking-and-financial-statistics/selected-monetary-aggregates-and-their-components-formerly-e1/; Reserve Bank of Australia, Explainer: What is Money?, sha256:c6ee2efe8e6caf6df9f1a8683db1133276f3c6e609d5d037eac258c44efc3812 — https://www.rba.gov.au/education/resources/explainers/what-is-money.html; Federal Reserve Bank of St. Louis, What Does Money Velocity Tell Us about Low Inflation in the U.S.?, 2014, sha256:0fa03572584dfc9ad1aeca6f161262bc3b88537f339eb57e18a393378471e35e — https://www.stlouisfed.org/on-the-economy/2014/september/what-does-money-velocity-tell-us-about-low-inflation-in-the-us; Saylor Foundation, International Economics: Theory and Policy, s. 18.6 Money Demand, sha256:cf22e3214118410176565440392a695dbe323090c76e9a660acc1bf472992f21 — https://saylordotorg.github.io/text_international-economics-theory-and-policy/s21-06-money-demand.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:31Z/81ba
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The definition of M1++ is now right.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:31Z/81ba
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The changes were compared with the sources and every example was recalculated.
- sources_checked: Bank of Canada, Selected monetary aggregates and their components, read by WebFetch — https://www.bankofcanada.ca/rates/banking-and-financial-statistics/selected-monetary-aggregates-and-their-components-formerly-e1/; Reserve Bank of Australia, Explainer: What is Money?, sha256:c6ee2efe8e6caf6df9f1a8683db1133276f3c6e609d5d037eac258c44efc3812 — https://www.rba.gov.au/education/resources/explainers/what-is-money.html; Federal Reserve Bank of St. Louis, What Does Money Velocity Tell Us about Low Inflation in the U.S.?, 2014, sha256:0fa03572584dfc9ad1aeca6f161262bc3b88537f339eb57e18a393378471e35e — https://www.stlouisfed.org/on-the-economy/2014/september/what-does-money-velocity-tell-us-about-low-inflation-in-the-us; Saylor Foundation, International Economics: Theory and Policy, s. 18.6 Money Demand, sha256:cf22e3214118410176565440392a695dbe323090c76e9a660acc1bf472992f21 — https://saylordotorg.github.io/text_international-economics-theory-and-policy/s21-06-money-demand.html
