---
target: Concepts/Time Series Decomposition.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:16Z/09a7
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: Recomputed before reading the answer: 1150-1000 = +150, 1150/1000 = 1.15 (agree). Centred quarterly MA weights match fpp3 §3.3 exactly; seasonal estimation and re-centring per §3.4 (multiplicative indexes sum to m, i.e. average 1); end loss of m/2 observations per §3.4; log equivalence per §3.2; seasonal adjustment per §3.2. Links resolve.
- sources_checked: Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §3.2 components, additive/multiplicative and log equivalence; §3.3 2x4-MA weights [1/8,1/4,1/4,1/4,1/8]; §3.4 classical decomposition (seasonal averaged per season and adjusted to add to zero / m; no trend estimate for the first and last m/2 observations); seasonally adjusted series, read 2026-10-18, sha256:c11e3a143a4e52c5365ce641b76b17dd41e682b285de613906a5a661dab3e00f — https://otexts.com/fpp3/decomposition.html
- note: Assigned reading Cowpertwait & Metcalfe (2009) is commercial and was not read beyond its front matter; checked against an open text covering the same ground (decision D7), so confidence is capped at medium.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Additive and multiplicative forms, 2×12 and 2×4 weights, seasonal adjustment and lost end points compared with the sources. Recomputed 1,005; 145; 1.144.
- sources_checked: Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §3.2-3.4: components, 2×m moving average weights, classical decomposition, read 2027-01-02, sha256:a34c7f8fc5726dd8bc5910967a1135b881d4096d84a70ee5b0a90780e5ca4984 — https://otexts.com/fpp3/decomposition.html; Multiplicative Models – BYU-Idaho Time Series, centred moving average and seasonal effects (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:fb183b0ff86791c651ad7199ebf520ec540a4c93624e1386a9f57562b8006850 — https://byuistats.github.io/timeseries/chapter_1_lesson_5.html; R: Classical Seasonal Decomposition by Moving Averages, decompose(): additive and multiplicative models, symmetric window, sha256:e29ee62a2e4e806082508c64437d415e423d0f6aa734935ab925eb2053b8799c — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/decompose.html; Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, p.92: trend m_t, sha256:4b28ba38212632bb40a078bc297d34212d88e71f459e4d16c23a15d5523b8ccb — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_5
- note: The assigned book (Cowpertwait & Metcalfe) is not free, so only the publisher's two-page chapter previews were read; the rest was checked against open references for the same facts. Found and corrected this run: the 12-month average box did not say it is for monthly data; it now does.
