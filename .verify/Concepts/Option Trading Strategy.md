---
target: Concepts/Option Trading Strategy.md
created: 2026-12-25
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- status_set: in_review
- checks_run: Checked the new sections only: the ratio spread and the other strategies on the Capstone line. They agree with the sources and their figures recompute. The older sections still need a pass.
- sources_checked: Bourse de Montreal, Short ratio call spread, https://www.m-x.ca/f_publications_en/strategy_short_ratio_call_spread_en.pdf; Options Industry Council, Collar (Protective Collar), https://www.optionseducation.org/strategies/all-strategies/collar-protective-collar

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Whole page read. Butterfly table, ratio spread, capped short and collar recomputed; every payoff formula worked; the indexed annuity hedge checked in the Milliman report.
- sources_checked: Bourse de Montreal, Short Ratio Call Spread, sha256:74ff3b5df06370dd0fd031f06f1cb56602c89c12fc8b0fb49b9ca2a71cb03325 — https://www.m-x.ca/f_publications_en/strategy_short_ratio_call_spread_en.pdf; Options Industry Council, Collar (Protective Collar), sha256:f08576c7231cbd62bdd0a773e9f73b60f15defb3c66dd9fed5df933a5c00480b — https://www.optionseducation.org/strategies/all-strategies/collar-protective-collar; Milliman, Indexed annuities: U.S. statutory accounting (July 2022), sha256:24ed82b8bae329ab770b8a596800916ddf4950a1496d15ed08020adc400d102d — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/PDFs/2022-Articles/7-15-22_FIA-Reserving-and-Capital.pdf; SOA, Exam IFM Derivatives Sample Questions and Solutions, sha256:cc7a79d610e7057202ab0ac5c7164f6ff997459341fdcdbefbd9f81cff13f29b — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-derivatives-questions-solutions.pdf
