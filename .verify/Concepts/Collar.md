---
target: Concepts/Collar.md
created: 2026-12-23
---

## [F-001] Computed premiums read like exchange quotes
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- severity: minor
- status: open
- locus: Zero-cost collar table
- claim: It said the calls were listed.
- evidence: The premiums are Black-Scholes values for a stock at 100 with a 5% rate, 25% volatility and six months. Recomputing gives the same figures.
- source_rank: 5
- proposed_action: Say that they are Black-Scholes values.
- applied: true
- fingerprint: 10e3f90dd1b4

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The page now says so.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read the whole page. Payoff, zero-cost collars and a zero-width collar at the forward price were read. The oil producer example uses made-up premiums. Stock premiums are Black-Scholes values. Every table and example figure was recomputed in code or by hand and matches.
- sources_checked: Options Industry Council, Collar (Protective Collar), maximum gain and loss, breakeven, sha256:cdfaed56464ecf4d1e0f197fdba3156235ff8e10d33b3ad2c03ede287eba200b — https://www.optionseducation.org/strategies/all-strategies/collar-protective-collar; SOA, Exam IFM Derivatives Sample Questions and Solutions, Questions 1 and 59 and solution 1, pp. 2, 30 and 59; Question 74 on hedging jet fuel, p. 37, sha256:cc7a79d610e7057202ab0ac5c7164f6ff997459341fdcdbefbd9f81cff13f29b — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-derivatives-questions-solutions.pdf
