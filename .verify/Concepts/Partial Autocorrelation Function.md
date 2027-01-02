---
target: Concepts/Partial Autocorrelation Function.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:16Z/09a7
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: Recomputed before reading the answer: bands ±1.96/10 = ±0.196; ACF geometric, PACF single spike -> AR(1); 0.71^2 = 0.504, 0.71^3 = 0.358 (agree). AR(1) phi=0.8 acf lag 2 = 0.64 recomputed. Definition, phi_11 = rho_1, AR(k) last-coefficient estimate, critical values and the identification table per fpp3 §9.5 (ARMA both tailing is the Box-Jenkins rule; fpp3 adds that the plots do not pin p and q when both are positive, consistent). Links resolve.
- sources_checked: Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §9.5 partial autocorrelations (removing lags 1..k-1; first PACF = first ACF; last coefficient of an AR(k); same ±1.96/√T critical values; identification rules), read 2026-10-18, sha256:35587d5a25830d81dcb41d6196d18eaee424556c40cae948bf52a5a1d1a79650 — https://otexts.com/fpp3/arima.html
- note: Assigned reading Cowpertwait & Metcalfe (2009) is commercial and was not read beyond its front matter; checked against an open text covering the same ground (decision D7), so confidence is capped at medium.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Definition as the last coefficient of a fitted AR(k), the ACF/PACF table and the bounds compared with the sources. Examples recomputed: 0.64 and 0; four ACF values outside ±0.2.
- sources_checked: Autoregressive (AR) Models – BYU-Idaho Time Series, PACF as the kth coefficient of a fitted AR(k), quoting the book p.81 (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:b085e58ae4830445af7382634a34303532e27b1ba194e463b83ebcee7ff7076c — https://byuistats.github.io/timeseries/chapter_4_lesson_3.html; Autoregressive Moving Average (ARMA) Models – BYU-Idaho Time Series, ACF/PACF table for AR, MA and ARMA (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:4bb7a86c62bb1bcb9a875270bd2c488b5c4384532c8c36f2ce5fc564b649cc1a — https://byuistats.github.io/timeseries/chapter_6_lesson_2.html; 6.4.4.6. Box-Jenkins Model Identification, PACF zero beyond lag p; bounds ±2/√N, sha256:fb284aa9f1ef67b9886732830e084b0612736e6be45246993dfb48af47a5433d — https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc446.htm; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Ch.9 §9.5 PACF bounds ±1.96/√T, read 2027-01-02, sha256:b47f4229b3706c5257a99aeb8c1b13f89bd6cdb4d977b804f37f384911b67c7b — https://otexts.com/fpp3/arima.html
- note: The assigned book (Cowpertwait & Metcalfe) is not free, so only the publisher's two-page chapter previews were read; the rest was checked against open references for the same facts. Found and corrected this run: the trap said a significant lag-2 value "rules out" AR(1); it now says it is evidence against it.
