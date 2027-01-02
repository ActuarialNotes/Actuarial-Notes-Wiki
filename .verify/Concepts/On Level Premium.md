---
target: Concepts/On Level Premium.md
created: 2026-09-12
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/f2bc
- date: 2026-09-12
- status_set: verified
- confidence: high
- checks_run: Recomputed both examples before reading the answers. Index build: 1.08, 1.08 x 1.05 = 1.1340, 1.1340 x 0.97 = 1.0999 -> 1.1000; OLF 1.1000/1.0800 = 1.01852. Indication example: CY 2024 average index 0.5(1.000) + 0.5(1.100) = 1.050 (the 1/1 change area of 1 - 0.5(1)^2 = 0.5, confirmed against Werner's Table 5.18 where the 1/1/11 change takes area 0.500 of CY 2011); OLFs 1.1000 and 1.047619; on-level EP 11,000/11,550/12,571,429; loss ratios 65.45/65.45/62.99%; weighted 22,680/35,121 = 64.58% and 0.6458/0.65 - 1 = -0.65%; unadjusted 72.0/72.0/66.0%, 22,680/32,500 = 69.78%, 0.698/0.65 - 1 = +7.36%. Every figure reproduces. The on-level factor definition (current cumulative rate level index / average rate level index for the historical period) is Werner's Step 5 verbatim, p. 76 (PDF p. 88); the compounding of indices is Werner's Step 3 (1.05 x 1.10 = 1.155). No findings.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 5 pp. 72-79 (PDF pp. 84-91), Current Rate Level: parallelogram method Steps 1-6, Tables 5.18-5.21, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf

## [F-001] The trap calls the first example's figure 'a 2022 factor'
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: nit
- status: open
- locus: trap callout, 'Leaving out a change made after the experience period'
- claim: In the first example, stopping at 1.1340 gives a 2022 factor of 1.0500 instead of 1.0185.
- evidence: The example is a year earned entirely at the rate level that began on 1/1/2022, with an average index of 1.0800. Calendar year 2022 of annual policies is not that year: under Werner & Modlin's method (Ch.5 pp.75-76, PDF pp.87-88) a 1/1 change earns only half the year's premium, so its average index would be 0.5(1.0000) + 0.5(1.0800) = 1.0400. The factors 1.0500 and 1.0185 are right for the example's year.
- source_rank: 2
- proposed_action: Delete '2022' before 'factor'.
- applied: true
- fingerprint: 10333f1e0f88

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: Deleted '2022'. The sentence now reads 'stopping at 1.1340 gives a factor of 1.0500 instead of 1.0185'.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: On-level factor and compounding of indices against Steps 3 and 5 (p.76); current index taken after the experience period (p.76); extension of exposures (p.73); premium trend as a separate adjustment (pp.64, 72); no on-leveling in the pure premium method (pp.64, 146). Recomputed: 1.0800, 1.1340, 1.1000; 1.0185 and 0.9700; factors 1.1000 and 1.0476, $35,121,429, 64.6% and -0.7%; 69.8% and +7.4%; 1.0500 in the trap.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.5 pp.64, 71-80 (PDF pp.76, 83-92), incl. Steps 1-6 and Tables 5.18-5.19; Ch.8 p.146 (PDF p.158), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: One nit opened, fixed and closed. Medium: both examples are the page's own. Werner & Modlin is now cited at its current address; the file is identical to the one cited before.
