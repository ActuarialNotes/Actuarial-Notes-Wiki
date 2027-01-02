---
target: Concepts/ARIMA.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:16Z/09a7
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: Recomputed before reading the answers: AR(1) forecast 10+0.7*15 = 20.5 (agrees); ACF cut-off at lag 1 + PACF tailing after one difference -> ARIMA(0,1,1) (agrees). Definition phi(B)(1-B)^d y = theta(B)e with theta(B)=1+theta_1B+... matches fpp3 §9.5 backshift form; p/d/q meanings; special cases (AR(p)=ARIMA(p,0,0), MA(q)=ARIMA(0,0,q), random walk=ARIMA(0,1,0)) match Table 9.1; identification rules match §9.5 (ARIMA(p,d,0): ACF decaying, PACF spike at p and none beyond; mirror for q); seasonal (p,d,q)(P,D,Q)_m per §9.9. Links resolve.
- sources_checked: Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Ch.9 §9.1 (differencing), §9.2 (backshift), §9.3-9.5 (AR, MA, ARIMA definition, Table 9.1 special cases, ACF/PACF identification), §9.9 (seasonal ARIMA), read 2026-10-18, sha256:35587d5a25830d81dcb41d6196d18eaee424556c40cae948bf52a5a1d1a79650 — https://otexts.com/fpp3/arima.html; NIST/SEMATECH e-Handbook of Statistical Methods (public domain), 6.4.4.6 Box-Jenkins Model Identification, sha256:f6bec26320777b285bb8a39e47608912daa869d9303a23d4d47dc3f5678e8ee7 — https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc446.htm
- note: Assigned reading Cowpertwait & Metcalfe (2009) is commercial and was not read beyond its front matter; checked against an open text covering the same ground (decision D7), so confidence is capped at medium.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: ARIMA operator form, ARMA stationarity and invertibility rules, special cases, ACF/PACF identification and the seasonal operator form compared with the sources. ARMA(1,1) variance and autocorrelation re-derived from the MA(∞) form and compared with Bingham. Seasonal example matches the ARIMA(0,1,0)(0,0,1)_4 special case with lag 12 in place of 4. Recomputed: 105.6, 106.24; roots 1.11 and −0.67; 1.95, 3.824, 0.831, 0.582.
- sources_checked: Bingham (Imperial College), SMF Lecture 10, ARMA processes, pp.1-3: ARMA(1,1) γ0 = σ²(1+2φθ+θ²)/(1−φ²) and ρ_τ = φ^(τ−1)(φ+θ)(1+φθ)/(1+2φθ+θ²) for τ ≥ 1, |φ| < 1, sha256:1e9084f2d6aee00c5acccba8575336d3bff3496968a490812b24fa72ca906395 — https://www.ma.ic.ac.uk/~bin06/SMF/2016/2015/2011/smfl10.pdf; Seasonal ARIMA Models – BYU-Idaho Time Series, seasonal ARIMA definition and special cases (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:4a3493f77aba749a9fe2410ab6c493d9fa174cb2b0aacc19c9f9ef15097ff03c — https://byuistats.github.io/timeseries/chapter_7_lesson_2.html; Introduction to Non-stationary Models and Differencing – BYU-Idaho Time Series, ARIMA(p,d,q) definition (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:bfeab49cbef462eb4d183a1e77b3b0874dd7f735921661b7822809acc7fd7259 — https://byuistats.github.io/timeseries/chapter_7_lesson_1.html; Autoregressive Moving Average (ARMA) Models – BYU-Idaho Time Series, ARMA definition, stationarity, invertibility, ACF/PACF table (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:4bb7a86c62bb1bcb9a875270bd2c488b5c4384532c8c36f2ce5fc564b649cc1a — https://byuistats.github.io/timeseries/chapter_6_lesson_2.html; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Ch.9 §9.5 ARIMA special cases and order identification, read 2027-01-02, sha256:b47f4229b3706c5257a99aeb8c1b13f89bd6cdb4d977b804f37f384911b67c7b — https://otexts.com/fpp3/arima.html; 6.4.4.6. Box-Jenkins Model Identification, p.1: slow ACF decay, differencing, choosing p and q, sha256:fb284aa9f1ef67b9886732830e084b0612736e6be45246993dfb48af47a5433d — https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc446.htm
- note: The assigned book (Cowpertwait & Metcalfe) is not free, so only the publisher's two-page chapter previews were read; the rest was checked against open references for the same facts. The book names the AR polynomial θ and the MA polynomial φ; the page uses α and β for both, which avoids the clash. Strictly, a root inside the unit circle still has a stationary solution that depends on future noise (Wang, STAT 720 notes p.39); the page follows the usual textbook rule, which the exam reading also uses. Found and corrected this run: the ARMA(1,1) variance box did not state the model or |α| < 1; it now does.
