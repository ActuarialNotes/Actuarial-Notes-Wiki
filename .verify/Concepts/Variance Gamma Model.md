---
target: Concepts/Variance Gamma Model.md
created: 2026-12-25
---

## [F-001] The options were on futures
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- severity: minor
- status: open
- locus: Skewness and kurtosis, last paragraph
- claim: Madan, Carr and Chang fitted the model to S&P 500 index options.
- evidence: The paper’s option data are S&P 500 futures options, although its abstract speaks of options on the index. The findings on skew and tails are as the page says.
- proposed_action: "Madan, Carr and Chang fitted the model to options on S&P 500 futures."
- applied: false
- fingerprint: ff53c624ce23

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Every formula and worked figure recomputed. The martingale correction, moments and kurtosis hold.
- sources_checked: Madan, Carr and Chang, The Variance Gamma Process and Option Pricing (1998), sha256:6bc56ca586e9367325ae8cbefe4404a9ce1829bd67e4b1511083e9cb9e570e40 — https://engineering.nyu.edu/sites/default/files/2018-09/CarrEuropeanFinReview1998.pdf; Haugh, The Black-Scholes Model, sha256:a84225df571d081f2eb2079d8e1160d51af50c72e4fd2c52f5073ac39d6884bb — http://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The page now says options on S&P 500 futures.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The changes were compared with the sources and every example was recalculated.
- sources_checked: Madan, Carr and Chang, The Variance Gamma Process and Option Pricing (1998), sha256:6bc56ca586e9367325ae8cbefe4404a9ce1829bd67e4b1511083e9cb9e570e40 — https://engineering.nyu.edu/sites/default/files/2018-09/CarrEuropeanFinReview1998.pdf; Haugh, The Black-Scholes Model, sha256:a84225df571d081f2eb2079d8e1160d51af50c72e4fd2c52f5073ac39d6884bb — http://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf
