---
target: Concepts/Elasticity.md
created: 2026-12-23
---

## [F-001] Revenue rule overstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: minor
- status: open
- locus: Elastic and inelastic demand
- claim: The revenue rule is exact for small price changes.
- evidence: With an elasticity of 1, revenue changes by the factor (1+x)(1-x), which is below 1. OpenStax limits the rule to moderate changes.
- proposed_action: Added the 10% case, 99%.
- applied: true
- fingerprint: 0a022a33abac

## [F-002] Regulators' view needs a source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: minor
- status: open
- locus: Practical considerations, item 6
- claim: U.S. regulators treat price based on retention as unfair discrimination.
- evidence: NAIC white paper, paragraph 48, PDF p. 16.
- proposed_action: Named the paper.
- applied: true
- fingerprint: 30a6c8f8e04d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every statement compared with the sources. Every calculation redone in code.
- sources_checked: OpenStax, Principles of Economics 3e, section 5.1, https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply, sha256:b0bbd6454546f648400ac68eada50f2ce94956918be20593e4cf845760fe729a; OpenStax, Principles of Economics 3e, section 5.3, Table 5.3, https://openstax.org/books/principles-economics-3e/pages/5-3-elasticity-and-pricing, sha256:7f6bab0c9aa8c8100973f54380c702296193f55872d1c701382caa6455301e2a; Guven and McPhail, Beyond the Cost Model, CAS E-Forum, Spring 2013, pp. 1-23, 27, https://www.casact.org/pubs/forum/13spforum/Guven_McPhail.pdf, sha256:bad9c9dcb47c30c293a9633a94fbc4c3138f9a52e4ccf009217a5b4a8b0dc3b0; Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 258-260, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c; NAIC, Price Optimization White Paper (2015), paragraphs 46-49, PDF pp. 15-16, https://www.casact.org/sites/default/files/2021-03/6U_NAIC_Price.pdf, sha256:9c7db398166cedfbdf8f0e115b0923224db2a6d803fd22817d991612be5af636; AIRB, Filing Guidelines for Change in Rates & Rating Programs, effective January 1, 2027, pp. 1-5, https://www.airbfordrivers.ca/wp-content/uploads/2026/12/Filing-Guidelines-Effective-January-1-2027-Final.pdf, sha256:885b931f1abace7b866b7decd9c3688ba89371f4caf442c5c5ef57e969a54fa9

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file: Added the 10% case, 99%.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Fixed in the file: Named the paper.
