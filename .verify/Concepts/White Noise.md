---
target: Concepts/White Noise.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:16Z/09a7
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: Recomputed before reading the answer: bands ±1.96/10 = ±0.196; rho_2 = -0.31 outside -> not white noise (agrees). Definition per fpp3 §2.9; bounds and chance breaches per §2.9; Ljung-Box statistic per §5.4 and df h-p-q per §9.7; normality needed for intervals per §9.8. Links resolve.
- sources_checked: Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §2.9 White noise (no autocorrelation; 95% of spikes within ±1.96/√T), read 2026-10-18, sha256:a13a2a978731e95537586c671e4b4edda0fbb1711e81a1f01e2c2b967f4212b7 — https://otexts.com/fpp3/graphics.html; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §5.4 Ljung-Box Q* = T(T+2) sum r_k^2/(T-k), read 2026-10-18, sha256:d72117b50768eed014ba8ec8bc835940cdfa2b34ca7ec76b22ce2b0484877f9a — https://otexts.com/fpp3/toolbox.html; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §9.7 portmanteau degrees of freedom l - K; §9.8 intervals assume uncorrelated, normal residuals, read 2026-10-18, sha256:35587d5a25830d81dcb41d6196d18eaee424556c40cae948bf52a5a1d1a79650 — https://otexts.com/fpp3/arima.html
- note: Cowpertwait's own definition of discrete white noise (§4.2.2) was not read; if it is the i.i.d. form, the page's uncorrelated (weak) form is the fpp3 one - a notation note for a later reader of §4.2.2, not a finding. Assigned reading Cowpertwait & Metcalfe (2009) is commercial and was not read beyond its front matter; checked against an open text covering the same ground (decision D7), so confidence is capped at medium.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Definition, second-order properties, Gaussian case and the 95% bounds compared with the sources. Recomputed 92 and ±0.196. The stricter definition in the added sentence is the one on the assigned book's p.68.
- sources_checked: Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), publisher's free chapter preview, p.68 §4.2.2: definition of discrete and Gaussian white noise, sha256:90bb93bfb386ccc793b6d0090c34e0da5d9b524b3bbae9e298c4acc3e80d8eb8 — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_4; Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. (OTexts, open online text), §2.9 95% of spikes within ±1.96/√T, read 2027-01-02, sha256:b1fe80c17d0a15c810296d9b276b38316f9b5e6fe51c6a02fb47e85d459ba83b — https://otexts.com/fpp3/graphics.html; Dufour (McGill), Estimation of the mean and autocorrelations of a stationary process, p.5 §2.2: √T r_k approximately N(0,1) for white noise, sha256:d3799c9429201930714a93c83247320d6bfa7c320308699fb0ddddec63bb8a0b — https://www.jeanmariedufour.research.mcgill.ca/ResE/Dufour_2008_C_TS_Autocorrelations.pdf; White Noise and Random Walks - Part 1 – BYU-Idaho Time Series, white noise properties; chance breaches (lesson notes that follow Cowpertwait & Metcalfe section by section), sha256:d869ecc6d09a6de21c160eca2715e54f1af5b3c23ae40aacf268cc06e857e7f0 — https://byuistats.github.io/timeseries/chapter_4_lesson_1.html
- note: The assigned book (Cowpertwait & Metcalfe) is not free, so only the publisher's two-page chapter previews were read; the rest was checked against open references for the same facts. Found and corrected this run: the box gave bounds with no level, and the page did not mention the stricter independent and identically distributed definition (Cowpertwait p.68); both added.
