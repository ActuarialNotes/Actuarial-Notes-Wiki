---
target: Concepts/Frequency-Severity Models.md
created: 2026-10-17
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-17T23:22Z/5d3a
- date: 2026-10-17
- status_set: verified
- confidence: high
- checks_run: definition, formulas and every bullet checked against the routed reading pages; every worked example recomputed before comparison; [[links]] and $$ balance checked
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §5.1.1-5.1.2, PDF pp.53-55, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: Goldburd §5.1.1: two models combined by multiplying relativities under log links; data and time constraints; four advantages (insight incl. offsetting effects, stability/underfitting, overfitting, Tweedie assumes frequency and severity move together) - all as the page states. §5.1.2: separate coverages and perils (fire and lightning, wind and hail, all other); combine by-peril models by scoring exposure data, adding peril predictions, refitting on the union of predictors; mix of business matters. Examples recomputed: e^0.40 = 1.4918, e^-0.10 = 0.9048, e^0.30 = 1.3499, PP = 539.94; peril cells 160/210/220/270, naive frame/coastal 288.75 (+6.9%); a Poisson log-link fit weighted by the stated mix (solved by iterative proportional fitting) gives 161.85, 1.282, 1.337, cells 161.85/207.54/216.31/277.38, errors +1.2/-1.2/-1.7/+2.7%, total 198 - matches the page.

## [F-001] Restating for a deductible given as a rule
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- severity: minor
- status: open
- locus: Deductible paragraph
- claim: Restate the older periods before fitting
- evidence: Werner & Modlin p. 112 describes restating for benefit levels, not deductibles
- proposed_action: Make it conditional and give the comparison
- applied: true
- fingerprint: 713c16704249

## [F-002] Trend-date table lacked its assumption
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- severity: minor
- status: open
- locus: Trend period table
- claim: Trend-to dates of 12 and 9 months
- evidence: Werner & Modlin pp. 113-114 use policies written over the year the rates are in effect
- proposed_action: State the assumption
- applied: true
- fingerprint: fa087e11c01c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Applied: Make it conditional and give the comparison. Text re-read after the edit against the cited source.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Applied: State the assumption. Text re-read after the edit against the cited source.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Four reasons, by-peril method and log-link structure read; trend combination, trend dates, deductible effect and indicated premium read; all examples recomputed, including the refit
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating (CAS Monograph 5, 2nd ed.), sec. 2.1.2 and 5.1.1-5.1.2, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), pp. 110-114 and 141-142, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
