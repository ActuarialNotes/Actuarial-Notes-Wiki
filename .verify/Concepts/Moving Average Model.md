---
target: Concepts/Moving Average Model.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:16Z/09a7
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: Recomputed before reading the answer: Var = 25*1.16 = 29, rho_1 = 0.4/1.16 = 0.345, one-step 50+0.4*(-3) = 48.8, two-step = mean 50 (agree). MA(q) definition per fpp3 §9.4; invertibility condition (|theta_1|<1 for MA(1)) per §9.4; ACF cut-off at q per §9.5; MA forecast beyond q = mean follows from §9.8 (future errors replaced by zero). |rho_1| <= 0.5 recomputed (max of theta/(1+theta^2) at theta=1). Over-differencing remark consistent with §9.1 ('more differences than required will induce false dynamics or autocorrelations'). Links resolve.
- sources_checked: Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §9.4 Moving average models (definition, invertibility, MA(1) constraint), §9.5 identification, §9.8 MA(q) forecast variance, read 2026-10-18, sha256:35587d5a25830d81dcb41d6196d18eaee424556c40cae948bf52a5a1d1a79650 — https://otexts.com/fpp3/arima.html
- note: Assigned reading Cowpertwait & Metcalfe (2009) is commercial and was not read beyond its front matter; checked against an open text covering the same ground (decision D7), so confidence is capped at medium.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: General MA(q) variance and autocorrelation compared symbol for symbol with the assigned book's own p.122, eq. 6.3, including β0 = 1, the sum limits and zero for k > q. MA(1) is the q = 1 case; its maximum |ρ1| of 0.5 is at β1 = ±1. Recomputed 48.8, 50; 1.41, 0.496, 0.284; 29, 0.345.
- sources_checked: Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, p.122 eqs 6.1-6.3: MA(q) definition, variance σ²(1+β1²+…+βq²), ρ(k), sha256:f4dcd2cfc8e8414d9ef6445c8a00d2454b7f86dbdc935858c896b2bb59d7dba8 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_6; Moving Average (MA) Models – BYU-Idaho Time Series, MA(q) autocorrelation, invertibility theorem, ACF/PACF table (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:20f4f7c05781e8ace7a6718c9f22a05b4aac072488fc52c157e180e96714a387 — https://byuistats.github.io/timeseries/chapter_6_lesson_1.html; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Ch.9 §9.4 invertibility limits, read 2027-01-02, sha256:b47f4229b3706c5257a99aeb8c1b13f89bd6cdb4d977b804f37f384911b67c7b — https://otexts.com/fpp3/arima.html
- note: The MA(q) formulas were read in the assigned book itself (publisher's preview page).
