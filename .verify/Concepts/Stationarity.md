---
target: Concepts/Stationarity.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:16Z/09a7
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: Recomputed before reading the answer: roots of 1-0.5B-0.6B^2 = -1.773 and 0.940 -> one inside the unit circle, not stationary; phi1+phi2 = 1.1 > 1 fails fpp3 §9.3's AR(2) condition (agrees). Definition (constant mean, variance, autocovariance depending on lag) per NIST 6.4.4.2 and fpp3 §9.1; fixes (differencing, log for variance, curve fit) per NIST 6.4.4.2; AR(1) |phi|<1 and random walk at phi=1 per §9.3. Links resolve.
- sources_checked: Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §9.1 stationarity, §9.3 AR(1) and AR(2) stationarity constraints, §9.4 MA always stationary/invertibility, §9.5 'I' = differences, read 2026-10-18, sha256:35587d5a25830d81dcb41d6196d18eaee424556c40cae948bf52a5a1d1a79650 — https://otexts.com/fpp3/arima.html; NIST/SEMATECH e-Handbook of Statistical Methods (public domain), 6.4.4.2 Stationarity, sha256:bdd8bd72f717c2b0488542dade0efc709ed5cf65224e586ceb9af681f08c2099 — https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc442.htm
- note: Assigned reading Cowpertwait & Metcalfe (2009) is commercial and was not read beyond its front matter; checked against an open text covering the same ground (decision D7), so confidence is capped at medium.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Second-order and strict stationarity, the AR(1) and AR(p) rules, and MA stationarity compared with the sources. Roots 0.940 and −1.773 and the random walk variance recomputed.
- sources_checked: Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, pp.121-122: strict and second-order stationarity; MA processes are stationary, sha256:f4dcd2cfc8e8414d9ef6445c8a00d2454b7f86dbdc935858c896b2bb59d7dba8 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_6; Autoregressive (AR) Models – BYU-Idaho Time Series, characteristic equation and stationarity of AR processes (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:b085e58ae4830445af7382634a34303532e27b1ba194e463b83ebcee7ff7076c — https://byuistats.github.io/timeseries/chapter_4_lesson_3.html; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Ch.9 §9.1 signs of non-stationarity; §9.3 −1 < φ1 < 1, read 2027-01-02, sha256:b47f4229b3706c5257a99aeb8c1b13f89bd6cdb4d977b804f37f384911b67c7b — https://otexts.com/fpp3/arima.html; White Noise and Random Walks - Part 1 – BYU-Idaho Time Series, random walk covariance tσ² (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:d869ecc6d09a6de21c160eca2715e54f1af5b3c23ae40aacf268cc06e857e7f0 — https://byuistats.github.io/timeseries/chapter_4_lesson_1.html
- note: The assigned book (Cowpertwait & Metcalfe) is not free, so only the publisher's two-page chapter previews were read; the rest was checked against open references for the same facts. Found and corrected this run: the AR(1) and AR(p) boxes did not carry the stationarity condition; both now do.
