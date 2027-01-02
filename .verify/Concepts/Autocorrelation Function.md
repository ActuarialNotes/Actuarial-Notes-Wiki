---
target: Concepts/Autocorrelation Function.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:16Z/09a7
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: Recomputed band ±1.96/√144 = ±0.163 and the MA(1)/ARIMA(0,1,1) reading before the answer (agrees). Sample ACF formula matches fpp3 §2.8 r_k (same sum, index shifted); bounds ±1.96/√T per §2.9; slow decay with trend and spikes at seasonal lags per §2.8 and NIST 6.4.4.6; cut-off/tail-off rules per §9.5. Links resolve.
- sources_checked: Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Ch.2 §2.8 Autocorrelation (r_k formula, trend and seasonal ACF patterns), §2.9 White noise (bounds ±1.96/√T), read 2026-10-18, sha256:a13a2a978731e95537586c671e4b4edda0fbb1711e81a1f01e2c2b967f4212b7 — https://otexts.com/fpp3/graphics.html; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §9.5 ACF/PACF identification, read 2026-10-18, sha256:35587d5a25830d81dcb41d6196d18eaee424556c40cae948bf52a5a1d1a79650 — https://otexts.com/fpp3/arima.html; NIST/SEMATECH e-Handbook of Statistical Methods (public domain), 6.4.4.6 Box-Jenkins Model Identification, sha256:f6bec26320777b285bb8a39e47608912daa869d9303a23d4d47dc3f5678e8ee7 — https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc446.htm
- note: Assigned reading Cowpertwait & Metcalfe (2009) is commercial and was not read beyond its front matter; checked against an open text covering the same ground (decision D7), so confidence is capped at medium.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: ρ_k, c_k (divisor n) and r_k compared with the sources. Variance of the sample mean compared with Dufour's theorem and recomputed by summing all 100 covariances for the example (1.71). AR(1) autocorrelation with its condition and the MA cut-off checked. Recomputed 0.4; 0.1 and 0; 0.7, 0.49, 0.343; ±0.2.
- sources_checked: Autocorrelation Concepts – BYU-Idaho Time Series, sample autocovariance and autocorrelation with divisor n (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:d4b082f9698357486b1844f8727f64b304e48911bc98782a6d36cce12e353668 — https://byuistats.github.io/timeseries/chapter_2_lesson_2.html; Dufour (McGill), Estimation of the mean and autocorrelations of a stationary process, p.3: c_k, r_k and Theorem 1.2(2), exact Var of the sample mean, sha256:d3799c9429201930714a93c83247320d6bfa7c320308699fb0ddddec63bb8a0b — https://www.jeanmariedufour.research.mcgill.ca/ResE/Dufour_2008_C_TS_Autocorrelations.pdf; Autoregressive (AR) Models – BYU-Idaho Time Series, ρ_k = α^k for |α| < 1 (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:b085e58ae4830445af7382634a34303532e27b1ba194e463b83ebcee7ff7076c — https://byuistats.github.io/timeseries/chapter_4_lesson_3.html; Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, p.122 eq. 6.3: zero beyond lag q, sha256:f4dcd2cfc8e8414d9ef6445c8a00d2454b7f86dbdc935858c896b2bb59d7dba8 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_6; R: Auto- and Cross- Covariance and -Correlation Function..., sample covariance and lag 0 autocorrelation of 1, sha256:508d1a5d5becad172a7f5b67d0aa2411a233c1c04e5031730600c24734d15517 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/acf.html; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §2.8-2.9, read 2027-01-02, sha256:b1fe80c17d0a15c810296d9b276b38316f9b5e6fe51c6a02fb47e85d459ba83b — https://otexts.com/fpp3/graphics.html
- note: The assigned book (Cowpertwait & Metcalfe) is not free, so only the publisher's two-page chapter previews were read; the rest was checked against open references for the same facts. Found and corrected this run: the sample mean variance box did not say "for a stationary series"; it now does.
