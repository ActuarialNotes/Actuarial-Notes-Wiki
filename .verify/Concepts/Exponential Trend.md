---
target: Concepts/Exponential Trend.md
created: 2026-10-31
---

## [F-001] Exponential model called 'the standard model' — Werner names linear and exponential as the two most common
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/275d
- date: 2026-10-31
- severity: minor
- status: open
- locus: definition, line 14
- claim: Page: the exponential trend 'is the standard model for loss, premium and exposure trend.'
- evidence: Werner & Modlin Ch. 6 p. 110 (PDF p. 122): 'Linear and exponential regression models are the most common methods used to measure the trend in the data ... Both types of models may be appropriate when measuring increasing trends.' Ch. 5 p. 84 (PDF p. 96) on premium trend: 'Sometimes the actuary fits an exponential or linear trend to the data ... curve-fitting is usually not necessary.' Nothing in Ch. 4-6 calls the exponential model the standard for premium or exposure trend.
- source_rank: 2
- proposed_action: Restate as one of the two most common models (Werner), preferred for decreasing series because a linear fit eventually projects negative values; drop 'the standard model' for premium and exposure trend.
- applied: false
- fingerprint: 1b3e392122ad

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/275d
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: independent recomputation of both worked examples before reading their answers (logs, Σt·ln y = 0.46538 with 5-dp logs, b = 0.04654, T = 4.76%, 1.048^2.5 = 1.12435, $13,267.38 → $13,268; end-point 4.752%; quarterly Σ(t−t̄)ln y = −0.130662, b = −0.0074664, annual −2.942%, 0.971×1.048 = 1.017608, ^4.5 = 1.08171); formulas against Werner's exponential fit and trend-factor text; trend-period convention (average accident date 7/1 to 12/31 of the year after the effective year) against Werner p. 113; fit windows 20/16/12/8/6/4 against Table 6.14; R² as the most common diagnostic; catastrophe/rolling-year and benefit-change bullets against p. 112; wiki-links and math delimiters
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 6 pp. 110-116 (PDF pp. 122-128: linear vs exponential, Table 6.14 windows, R², pure premium trend combination, catastrophes/rolling years fn. 22, benefit changes, trend period 4.5 years); Ch. 5 p. 84 (PDF p. 96), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Formulas and both examples check; one minor overstatement ('the standard model') left open for an editor.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The sentence now says exponential and linear trends are the most common models for loss trend (Werner & Modlin p. 110, PDF p. 122) and that either is sometimes fitted for premium trend (Ch. 5 p. 84, PDF p. 96). 'Standard model' and the claim about exposure trend are gone.

## [F-002] 'Used far more often' is not in Werner & Modlin
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: minor
- status: open
- locus: 'Exponential and linear trends', last sentence
- claim: The exponential model is therefore used far more often.
- evidence: Werner & Modlin Ch. 6 p. 110 (PDF p. 122) says 'Linear and exponential regression models are the most common methods used to measure the trend in the data' and does not rank one above the other. A search of the whole book finds no such comparison.
- source_rank: 2
- proposed_action: Delete the sentence.
- applied: true
- fingerprint: 9f88416b7790

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: Sentence deleted.

## [F-003] ASOP 13 does not ask for the trend selection to be 'reasoned and disclosed'
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: minor
- status: open
- locus: 'Fitting trend data in practice', last sentence
- claim: ASOP 13 requires the selection to be reasoned and disclosed.
- evidence: ASOP 13 Section 3.6 asks the actuary to 'evaluate the results produced by each selected trending procedure for reasonableness', and Section 3.8 to keep documentation of 'the methods, assumptions, procedures, and the sources of the data used'. The disclosures in Section 4 cover purpose, significant adjustments, ranges and changes, not the basis of a selection.
- source_rank: 2
- proposed_action: Restate the requirement in the standard's terms.
- applied: true
- fingerprint: dac246cac01e

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The sentence now says ASOP 13 asks the actuary to evaluate each procedure's results for reasonableness and to document the methods, assumptions and data sources.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Constant-rate definition against p. 110; log-linear least-squares form and annualizing of quarterly slopes rederived; trend factor and period against p. 113; short-tailed rolling calendar-year data and long-tailed ultimate accident-year data against p. 110; windows of 20, 16, 12, 8, 6 and 4 points and R-squared against p. 111; one event in four rolling points against footnote 22; benefit changes against p. 112; frequency and severity combination against p. 112. Recomputed: logs, sum 0.46538 on five-decimal logs, 4.76%, 7/1/2024 to 12/31/2026 = 2.5, 1.1244, 13,267 to 13,268; quarterly sum -0.13066, slope -0.007466, -2.94%, 0.971 x 1.048 = 1.0176, 1.0817; end points 4.75%. Links resolve.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 6 pp.110-116 (PDF pp.122-128), Table 6.14; Ch. 5 p.84 (PDF p.96); Appendix B p.B-2 and Appendix C p.C-5 (PDF pp.360, 378), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; ASOP No. 13, Trending Procedures in Property/Casualty Insurance (ASB, 2009), Sections 3.4, 3.6, 3.8 and 4.1-4.2, pp.3-4 (PDF pp.7-8), sha256:5d985e9cbf666cda56b67bb6489e2f1430313278145e87816c7b2297dcd59acd — https://www.casact.org/sites/default/files/2021-03/5_ASOP_13.pdf
- note: Earlier open issue resolved; two minor issues corrected. Medium: both examples are the page's own.
