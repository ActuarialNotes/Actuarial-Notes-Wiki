---
target: Concepts/Differencing.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:16Z/09a7
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: Example worked before reading the answer: slow linear ACF decay -> difference; ACF dying out after one difference; -0.48 at lag 1 after a second -> d = 1 (agrees). Operators per fpp3 §9.2; seasonal difference y_t - y_{t-m} per §9.1; over-differencing per §9.1; NIST 6.4.4.2 'one difference is usually sufficient' and fitting a curve to remove a trend. Links resolve.
- sources_checked: Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §9.1 Stationarity and differencing (first, second and seasonal differences; 'do as few differences as necessary'; false dynamics from over-differencing), §9.2 backshift form, read 2026-10-18, sha256:35587d5a25830d81dcb41d6196d18eaee424556c40cae948bf52a5a1d1a79650 — https://otexts.com/fpp3/arima.html; NIST/SEMATECH e-Handbook of Statistical Methods (public domain), 6.4.4.2 Stationarity, sha256:bdd8bd72f717c2b0488542dade0efc709ed5cf65224e586ceb9af681f08c2099 — https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc442.htm
- note: Assigned reading Cowpertwait & Metcalfe (2009) is commercial and was not read beyond its front matter; checked against an open text covering the same ground (decision D7), so confidence is capped at medium.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: First, repeated and seasonal differences and the difference of a linear trend compared with the sources. Recomputed 3, 4, 3, 5; mean 2; 24. Signs of over-differencing compared with Nau.
- sources_checked: Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, pp.137-138: ∇x_t; differencing a linear trend gives b + w_t − w_{t−1}; ∇^d = (1−B)^d, sha256:e18e5cf802be378a9843b9a9419c2a435a8be1ccf95f26e73e877a206b41b641 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_7; Introduction to Non-stationary Models and Differencing – BYU-Idaho Time Series, lag-12 difference; second difference removes a curved trend (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:bfeab49cbef462eb4d183a1e77b3b0874dd7f735921661b7822809acc7fd7259 — https://byuistats.github.io/timeseries/chapter_7_lesson_1.html; Nau (Duke), Identifying the order of differencing, over-differencing: lag-1 autocorrelation of −0.5 or more negative, higher variance, sha256:ab8cd6bad4963f5305f0342f2405a3731ad405a74601274c158122ca42ceac9e — https://people.duke.edu/~rnau/411arim2.htm; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), Ch.9 §9.1 seasonal differencing, read 2027-01-02, sha256:b47f4229b3706c5257a99aeb8c1b13f89bd6cdb4d977b804f37f384911b67c7b — https://otexts.com/fpp3/arima.html
- note: The assigned book (Cowpertwait & Metcalfe) is not free, so only the publisher's two-page chapter previews were read; the rest was checked against open references for the same facts.
