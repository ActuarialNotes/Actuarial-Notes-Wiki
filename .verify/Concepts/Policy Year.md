---
target: Concepts/Policy Year.md
created: 2026-09-13
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/9e59
- date: 2026-09-13
- status_set: verified
- confidence: high
- checks_run: Definition diffed against Werner p.43 ('considers all premium and loss transactions on policies that were written during a twelve-month period, regardless of when the claim occurred') and Friedland p.41; 'underwriting year / year of account' synonym confirmed at both; 'best match of premium and loss' is Werner p.43 and Friedland p.42 ('a true match between claims and exposures'); the 24-month span and 'not fully earned until 24 months' confirmed at Werner p.43 and Friedland p.41; the maturity claim recomputed independently - uniform writing puts PY 2024's average loss date at 1/1/2025 against AY 2024's 7/1/2024, so PY at 24 months is comparable to AY at 18, as the page says; example 1 recomputed (6,000,000 x 0.50 = 3,000,000 earned in CY 2024, remainder in 2025); example 2's conclusion is Friedland's own, Ch. 13 p.283 citing Berquist-Sherman: 'Substituting policy year data for accident year data when there has been a significant change in policy limits or deductibles between successive policy years.' No findings.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 3 p.43 (PDF p.55), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 3rd ed. 2010), Ch. 3 pp.41-42 (PDF pp.47-48), and Ch. 13 p.283 (PDF p.289), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf

## [F-001] A single event does not always fall in two policy years
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: nit
- status: open
- locus: section 'Disadvantages of policy year aggregation', last sentence of paragraph 1
- claim: A single large event falls across two policy years.
- evidence: Friedland Ch.3 p.41 (PDF p.47) says claims from a policy year 'can extend over a 24-month calendar period', and p.42 (PDF p.48) says only that policy year data 'can also make it difficult to understand and isolate the effect of a single large event'. An event on the last day of a year falls on annual policies from that policy year only.
- source_rank: 2
- proposed_action: Change 'falls' to 'can fall'.
- applied: true
- fingerprint: 943230c2098f

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: Now reads 'which can fall across two policy years', the wording used on the Accident Year page.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Definition, underwriting year name, earned premium and reported loss rules against Werner & Modlin pp.43, 91 and Friedland p.41; 24-month earning period against Werner & Modlin pp.43, 56; best match and the disadvantages against Werner & Modlin pp.43, 92-93 and Friedland p.42; Berquist and Sherman's substitution against Friedland p.283; policy-date and accident-date changes against Werner & Modlin Figures 6.7 to 6.10. Recomputed: 1,200 x 9/12 = 900; average written date 7/1/2024, average accident date 1/1/2025, half the premium earned in each calendar year.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.3 p.43 (PDF p.55); Ch.4 pp.53-56 (PDF pp.65-68); Ch.5 p.69 (PDF p.81); Ch.6 pp.91-93, 103-105 (PDF pp.103-105, 115-117), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 pp.38, 41-42 (PDF pp.44, 47-48); Ch.13 p.283 (PDF p.289), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: One nit opened, fixed and closed. Medium: the examples are the page's own. Both earlier sources were reopened and are cited at their current addresses, which hold the same files.
