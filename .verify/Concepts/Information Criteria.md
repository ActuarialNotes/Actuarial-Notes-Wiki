---
target: Concepts/Information Criteria.md
created: 2026-12-23
---

## [F-001] One form presented as every information criterion
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- severity: minor
- status: open
- locus: Sentence above the formula
- claim: An information criterion is minus twice the log-likelihood plus a constant times the number of parameters.
- evidence: R documentation, stats::AIC, gives this form for the AIC and BIC. Forecasting: Principles and Practice, section 7.5, gives the corrected AIC, whose penalty is not a constant times the number of parameters.
- source_rank: 3
- proposed_action: The page now says the common criteria have this form.
- applied: true
- fingerprint: 4dcbc763de50

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this pass. The page now says the common criteria have this form.

## [F-002] Fit term said to fall with every added parameter
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- severity: minor
- status: open
- locus: Paragraph below the formula
- claim: The first term falls whenever a parameter is added.
- evidence: At the maximum likelihood estimate, adding a parameter cannot lower the likelihood, but it can leave it unchanged, so the term never rises and need not fall. R documentation, stats::AIC, defines the term at the maximized likelihood.
- source_rank: 3
- proposed_action: The page now says the term is never raised.
- applied: true
- fingerprint: 98f5a3b59664

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page in this pass. The page now says the term is never raised.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: both formulas against two sources; example recomputed (AIC 504 and 500, BIC 510.6 and 513.2); n of 8 or more recomputed; links
- sources_checked: R Core Team, stats::AIC documentation, sha256:49fd6ee491507d23fd514b1279e99b56f6ced9e75e240a6e85f7dcc2ea9b86d6 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/AIC.html; Hyndman and Athanasopoulos, Forecasting: Principles and Practice (3rd ed.), section 7.5, sha256:3c956f23116c2507936129390a4b0b6429e1cb683dd62bffa7eb97d38d55064c — https://otexts.com/fpp3/selecting-predictors.html; Loss Data Analytics, section 15.4.4, Information Criteria, sha256:0b4cd42bc767c79d0dc1d4fad0ba606cef20e154e39d521431c056aa53f6fb08 — https://openacttexts.github.io/Loss-Data-Analytics/CAppA.html; Loss Data Analytics, model selection chapter, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html
- note: Read in full.
