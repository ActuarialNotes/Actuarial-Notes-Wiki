---
target: Concepts/Time Series.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:16Z/09a7
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: Worked both examples before reading the answers (trend + period-12 seasonality; slow ACF decay -> non-stationary, difference) - agree. Components table per fpp3 §2.3 (cycle = rises and falls not of fixed frequency); weak stationarity conditions per NIST 6.4.4.2; differencing and seasonal differencing per §9.1. Links resolve.
- sources_checked: Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §2.3 trend, seasonal, cyclic patterns, §2.8 ACF, read 2026-10-18, sha256:a13a2a978731e95537586c671e4b4edda0fbb1711e81a1f01e2c2b967f4212b7 — https://otexts.com/fpp3/graphics.html; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §9.1 stationarity, differencing, seasonal differencing; §9.5 partial autocorrelations, read 2026-10-18, sha256:35587d5a25830d81dcb41d6196d18eaee424556c40cae948bf52a5a1d1a79650 — https://otexts.com/fpp3/arima.html; NIST/SEMATECH e-Handbook of Statistical Methods (public domain), 6.4.4.2 Stationarity, sha256:bdd8bd72f717c2b0488542dade0efc709ed5cf65224e586ceb9af681f08c2099 — https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc442.htm
- note: Assigned reading Cowpertwait & Metcalfe (2009) is commercial and was not read beyond its front matter; checked against an open text covering the same ground (decision D7), so confidence is capped at medium.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Autocovariance definition and its dependence on the lag only, components, and the order of modelling steps compared with the sources. Recomputed ρ1 = 10/25 = 0.4.
- sources_checked: Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, pp.121-122: autocovariance depends only on the lag, sha256:f4dcd2cfc8e8414d9ef6445c8a00d2454b7f86dbdc935858c896b2bb59d7dba8 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_6; Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, pp.67-68: white noise and residual series, sha256:90bb93bfb386ccc793b6d0090c34e0da5d9b524b3bbae9e298c4acc3e80d8eb8 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_4; Autocorrelation Concepts – BYU-Idaho Time Series, autocovariance, autocorrelation and their sample versions (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:d4b082f9698357486b1844f8727f64b304e48911bc98782a6d36cce12e353668 — https://byuistats.github.io/timeseries/chapter_2_lesson_2.html; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §2.3 trend, seasonal, cyclic; §2.8 slow ACF decay, read 2027-01-02, sha256:b1fe80c17d0a15c810296d9b276b38316f9b5e6fe51c6a02fb47e85d459ba83b — https://otexts.com/fpp3/graphics.html
- note: The assigned book (Cowpertwait & Metcalfe) is not free, so only the publisher's two-page chapter previews were read; the rest was checked against open references for the same facts.
