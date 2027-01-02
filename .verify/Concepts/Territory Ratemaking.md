---
target: Concepts/Territory Ratemaking.md
created: 2026-09-12
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/4385
- date: 2026-09-12
- status_set: verified
- confidence: high
- checks_run: Every structural claim diffed against Werner Ch. 11: geography as a primary claims driver and one of the most established rating variables (p.188), the two phases (boundaries then relativities), the basic geographic unit trade-off between homogeneity and having observations (p.189), signal-vs-noise and the univariate estimator's bias from correlation with non-geographic variables (p.189 and fn.37), the two spatial smoothing types — distance-based and adjacency-based — and the over/under-smoothing balance (p.190), and smoothing applied before clustering units into territories (pp.190-191); both examples recomputed from scratch ($200 and $300 pure premiums, relativity 1.50, urban rate $600; the five postal codes sum to 8,390 exposures and their exposure-weighted relativity is 1.466, matching the page's 'near 1.47', with 0.95 a 35% fall below that level).
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 11 pp.188-191 (PDF pp.200-203), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf
- note: Clean pass — the smoothing-then-grouping order and both smoothing types match Werner Ch. 11, and both examples reproduce.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:34Z/ceab
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: geographic-unit bullet diffed against Werner Ch.11 p.189 read this session; off-balance bullet against Balancing Back's content; rest unchanged since its prior pass
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.11 printed p.189 (PDF 201), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 11 pp.188-191 (PDF pp.200-203), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf
- note: No findings. Zip codes most readily available but change over time; counties static and readily available but large and heterogeneous; census blocks relatively static but need mapping; unit refined enough to be homogeneous while having observations in most units: Werner p.189 verbatim in substance.

## [F-001] Range of the three large codes' relativities misstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: nit
- status: open
- locus: Example on five coastal postal codes, first answer point
- claim: The three large codes agree that coastal loss costs run about 1.45 to 1.50.
- evidence: The example gives the three large codes relativities of 1.42, 1.48 and 1.51, so their range is 1.42 to 1.51. Their exposure-weighted average is 11,626/7,900 = 1.47, as the last answer point says. These are relativities, not loss costs.
- source_rank: 5
- proposed_action: Give the range as 1.42 to 1.51.
- applied: true
- fingerprint: 249545b841c4

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: Now reads 'The three large codes agree that coastal relativities run from 1.42 to 1.51.' The selected 1.47 is unchanged.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The two challenges against Werner p.188; geographic units p.189; signal, noise, bias and the multivariate model pp.189-190; distance-based and adjacency-based smoothing and over- and under-smoothing p.190; quantile and similarity clustering, contiguity and the number of clusters p.191; relativities modeled in a GLM pp.191-192; catastrophe losses in classification data Ch.9 p.162. Recomputed: 200, 300, 1.50 and 600; 8,390 exposures and a weighted relativity of 1.466.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.11 pp.188-192 (PDF pp.200-204); Ch.9 p.162 (PDF p.174), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: One small issue found and fixed (F-001). Medium because the worked examples are the page's own. The old address for the same book, cited before, holds the identical file.
