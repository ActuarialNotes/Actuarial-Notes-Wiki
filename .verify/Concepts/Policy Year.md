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

## [F-002] The earned premium formula did not say that premium is earned evenly
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- severity: minor
- status: open
- locus: introduction, PY Earned Premium formula
- claim: PY Earned Premium is the sum of each premium times the fraction of its term expired, with no condition.
- evidence: Werner & Modlin Ch.4, footnote 8 on p.52 (PDF p.64): 'This assumes the policy is earned evenly throughout the policy period. Some products (e.g., warranties) do not earn evenly.' Page 56 (PDF p.68) says the assumption 'does not hold true for lines such as warranty and those affected by seasonal fluctuations in writings (e.g., boat owners insurance)'. Chapter 5 p.64 aggregates premium the same way as exposures. Earned Premium gives the same formula with this condition.
- source_rank: 2
- proposed_action: Add 'when premium is earned evenly over the term' to the formula.
- applied: true
- fingerprint: c098efb46a81

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The formula now says 'when premium is earned evenly over the term', as on Earned Premium.

## [F-003] An endorsement's premium was earned from the start of the policy
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- severity: major
- status: open
- locus: introduction, bullet on Premium
- claim: Premium is the full-term premium of each policy effective in the policy year, with its endorsements.
- evidence: The formula multiplies this premium by the fraction of the whole term expired, which earns an endorsement as if it began with the policy. SSAP No. 53 paragraph 9 (PDF p.349) records additional premium for an endorsement on its effective date and accrues unearned premium 'related to the unexpired portion of the policy endorsement'. Werner & Modlin Ch.5 p.71 (PDF p.83) likewise weights a midterm change by the time at each premium: $600 = $400 x 0.5 + $800 x 0.5. For a $1,200 policy from 1/1/2024 with a $200 endorsement on 7/1/2024, the old wording gives 1,400 x 9/12 = $1,050 at 9/30/2024, against 1,200 x 9/12 + 200 x 3/6 = $1,000.
- source_rank: 1
- proposed_action: Take the endorsements out of the full-term premium and say that an endorsement's own premium is earned over the rest of the term.
- applied: true
- fingerprint: e849f89b57c5

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The bullet now reads: 'the full-term premium of each policy effective in the policy year. An endorsement adds its own premium, earned over the term left after it.'

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Read the whole page against its sources. Formula condition against Werner & Modlin footnote 8 on p.52 and p.56; endorsement bullet against SSAP No. 53 paragraph 9 and the midterm change on Werner & Modlin p.71. Definition, best match and 24-month span against Werner & Modlin pp.43, 53-56, 69 and 91-93; policy-date and accident-date changes against pp.103-105. Underwriting year, match of premium and claims, and the disadvantages against Friedland pp.38, 41-42; Berquist and Sherman's substitution against p.283. Recomputed: 900; the average dates 7/1/2024 and 1/1/2025; half the premium earned in each calendar year; 1,050 against 1,000 for the endorsement.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.3 p.43 (PDF p.55); Ch.4 pp.52-56 (PDF pp.64-68); Ch.5 pp.69, 71 (PDF pp.81, 83); Ch.6 pp.91-93, 103-105 (PDF pp.103-105, 115-117), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 pp.38, 41-42 (PDF pp.44, 47-48); Ch.13 p.283 (PDF p.289), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; NAIC, Accounting Practices and Procedures Manual, as of March 2025, Part 1 (Indiana DOI copy), SSAP No. 53 ¶9 (53-3, PDF p.349), sha256:a29e7223b53854eff1beb79c3fd6a969c54529d2dacc74510ea122a5c7b4ad13 — https://www.in.gov/idoi/files/INDAP25-Pt-1.pdf
- note: One major and one minor issue fixed and closed. Both were on the page at its earlier check today (2027-01-02T03:00Z/6066). Medium: the examples are the page's own.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The formula broken over more lines, against Werner & Modlin Ch.4 p.56 (PDF p.68) and footnote 8 on p.52. The sum still covers each premium times its own fraction expired. Undoing the edit reproduces the content hash recorded at the earlier check of this run exactly, so no term, symbol or word changed beyond what is named here. Everything else stands on the earlier pass of this run (2027-01-02T03:47Z/4016), which read the whole page; it was not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.3 p.43 (PDF p.55); Ch.4 pp.52-56 (PDF pp.64-68); Ch.5 pp.69, 71 (PDF pp.81, 83); Ch.6 pp.91-93, 103-105 (PDF pp.103-105, 115-117), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 pp.38, 41-42 (PDF pp.44, 47-48); Ch.13 p.283 (PDF p.289), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; NAIC, Accounting Practices and Procedures Manual, as of March 2025, Part 1 (Indiana DOI copy), SSAP No. 53 ¶9 (53-3, PDF p.349), sha256:a29e7223b53854eff1beb79c3fd6a969c54529d2dacc74510ea122a5c7b4ad13 — https://www.in.gov/idoi/files/INDAP25-Pt-1.pdf
- note: Re-check after a layout edit. Of the sources listed, only Werner & Modlin was reopened, at the pages named.
