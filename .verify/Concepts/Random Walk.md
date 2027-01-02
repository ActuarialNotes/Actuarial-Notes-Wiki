---
target: Concepts/Random Walk.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:16Z/09a7
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: Recomputed before reading the answer: 218 + 3*1.4 = 222.2; sd = sqrt(27) = 5.196; 222.2 ± 10.18 = (212.0, 232.4); 3*sqrt(6) = 7.35 (agree). Var = t sigma^2 and Corr = sqrt(t/(t+k)) recomputed from Y_t = Y_0 + sum of shocks. ARIMA(0,1,0), drift as ARIMA(0,1,0) with constant (Table 9.1); differencing gives white noise (§9.1); flat naive forecast and sqrt(h) widening (§5.2, Table 5.2). Links resolve.
- sources_checked: Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §9.1 random walk and random walk with drift, Table 9.1, read 2026-10-18, sha256:35587d5a25830d81dcb41d6196d18eaee424556c40cae948bf52a5a1d1a79650 — https://otexts.com/fpp3/arima.html; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §5.2 naive forecasts optimal for a random walk, §5.5 Table 5.2 naive h-step sd = sigma*sqrt(h), read 2026-10-18, sha256:d72117b50768eed014ba8ec8bc835940cdfa2b34ca7ec76b22ce2b0484877f9a — https://otexts.com/fpp3/toolbox.html
- note: Assigned reading Cowpertwait & Metcalfe (2009) is commercial and was not read beyond its front matter; checked against an open text covering the same ground (decision D7), so confidence is capped at medium.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Definition, sum form, variance, first difference, drift, h-step forecast and its standard deviation σ√h compared with the sources. Recomputed mean 100 and SD 10; 222.2, 5.20, 212.0 to 232.4. The added autocorrelation box 1/√(1 + k/t) matches the BYU-Idaho notes ch. 4 lesson 1 and was re-derived as tσ²/(√(tσ²)·√((t+k)σ²)) for a fixed start and k ≥ 0.
- sources_checked: White Noise and Random Walks - Part 1 – BYU-Idaho Time Series, random walk, covariance tσ², autocorrelation 1/√(1 + k/t), slowly falling correlogram (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:d869ecc6d09a6de21c160eca2715e54f1af5b3c23ae40aacf268cc06e857e7f0 — https://byuistats.github.io/timeseries/chapter_4_lesson_1.html; White Noise and Random Walks - Part 2 – BYU-Idaho Time Series, differences are white noise; random walk with drift (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:a0ec9bdd7bb25541d79311fa146b675f617bd348932a19d558928a6bba922dfb — https://byuistats.github.io/timeseries/chapter_4_lesson_2.html; Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, p.138: ∇x_t = w_t, sha256:e18e5cf802be378a9843b9a9419c2a435a8be1ccf95f26e73e877a206b41b641 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_7; Wang (University of South Carolina), STAT 720 Time Series notes, pp.12, 22: random walk with drift, mean δt, covariance min(t, t+h)σ², sha256:38231699290fcf695e635e5bca31f19bedfdd7d2466afd1bb75aa8f93762a1ad — https://people.stat.sc.edu/wang528/Stat%20720/STAT720%20Notes.pdf; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Table 5.2: naive forecast SD σ√h, read 2027-01-02, sha256:c8689247b16c40ad8c63fecc40649839a98528b7ef425ce87e3737d2ea8974fc — https://otexts.com/fpp3/toolbox.html
- note: The assigned book (Cowpertwait & Metcalfe) is not free, so only the publisher's two-page chapter previews were read; the rest was checked against open references for the same facts. With an estimated drift, FPP3 Table 5.2 gives σ√(h(1 + h/(T − 1))); the page's σ√h treats the drift as known, as its example does. Found and corrected this run: the variance box did not say that x_0 is fixed; it now does.
