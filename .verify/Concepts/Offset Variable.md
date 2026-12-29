---
target: Concepts/Offset Variable.md
created: 2026-10-04
---

## [F-001] Offset formula and 'carry forward relativities' bullet omit that an offset must be on the linear-predictor scale
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: major
- status: open
- locus: formula block (line 16) and bullet 4 (line 21)
- claim: g(mu_i) = ln(Exposure_i) + beta_0 + beta_1 x_i1 + ... ; Offsets are also used to carry forward previously-determined relativities (e.g., an established territory relativity) into a new model without re-estimating them.
- evidence: Monograph 5 sec.2.6 (printed p.17, PDF p.27): 'When including an offset in a model, it is crucial that it be on the same "scale" as the linear predictor. In the case of a log link model, this requires the offset variable to be logged prior to inclusion in the model' — deductible factors 0.95 and 0.90 enter as ln(0.95) = -0.0513 and ln(0.90) = -0.1054, and a base loss cost of 265 with factor 0.90 as ln 265 + ln 0.90 = 5.4744 (p.18, PDF p.28). Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; a PCPA syllabus reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf. The page writes ln(Exposure) against a generic link g and never states the condition, so a reader carrying forward a territory relativity of, say, 1.20 has no instruction to enter ln 1.20 = 0.182 rather than 1.20. The page's own example (log link, ln 2 for 2 car-years) is correct.
- source_rank: 3
- proposed_action: Write the formula for the log link (ln mu_i = ln(Exposure_i) + ...) and transcribe the Monograph's condition: offset values must be on the linear-predictor scale (logged for a log link), including carried-forward relativities.
- applied: false
- fingerprint: 35e94cd387e4

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: definition vs Monograph sec.2.6; exposure offset converting counts to a rate vs Monograph sec.2.6 and Rodriguez sec.4.3; contrast with control variables vs Monograph secs.2.6/5.1.3; F-001 re-confirmed (Monograph: offset must be on the linear-predictor scale, logged for a log link); example recomputed (ln mu = -1.407, mu = 0.245, frequency 0.122); figure read; links resolve
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; PCPA reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf, sec.2.6 Offsets (formal definition: 'a predictor whose coefficient is constrained to be 1'; linear-predictor scale; deductible and base-loss-cost examples; exposure offsets vs weights) printed pp.17-19, PDF pp.27-29; sec.5.1.3 control variable (PDF p.56); Rodriguez, GLM lecture notes (Princeton), ch.4 sec.4.3 offset log(n) for group totals (PDF p.10), sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), task C6 'Understand and apply control and offset variables in GLMs', PDF p.5, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: F-001 (major) confirmed and left open. Exam pages linking it: MAS-I, PCPA.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Formula block now gives the general form g(mu_i) = beta_0 + ... + offset_i (Monograph eq. in sec.2.6) and, separately, the log-link exposure form ln mu_i = ln(Exposure_i) + ...; new bullet: the offset must be on the same scale as the linear predictor, logged for a log link, several offsets added after each is transformed; carry-forward bullet now says relativities enter on the linear-predictor scale with the Monograph's own numbers (ln 0.90 = -0.1054; ln 265 + ln 0.90 = 5.4744, recomputed). Source: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.6 Offsets (printed pp.17-19, PDF pp.27-29), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf ('it is crucial that it be on the same "scale" as the linear predictor. In the case of a log link model, this requires the offset variable to be logged').

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: every edit re-read against Monograph sec.2.6 (general offset form, linear-predictor scale, adding offsets, deductible and base-loss-cost examples recomputed: ln 0.90 = -0.1054, ln 265 = 5.5797, sum 5.4744); exposure offset converting counts to a rate vs Monograph 2.6 and Rodriguez 4.3; example recomputed (ln mu = -1.407, mu = 0.245, frequency 0.122); links resolve
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.6 Offsets (printed pp.17-19, PDF pp.27-29), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Rodriguez, GLM lecture notes (Princeton), ch.4 sec.4.3 offset log(n) for group totals (PDF p.10), sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C task 6 'Understand and apply control and offset variables in GLMs' (PDF p.5), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Resolve run: F-001 (major) resolved. Medium: the page rests on the rank-3 Monograph.

## [F-002] The offset model is nested only when the predictor is the logarithm of exposure
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: Exposure as an offset, last paragraph
- claim: Entering exposure as an ordinary predictor instead, with an estimated coefficient, gives a different model. The model with the offset is nested in that model, because it fixes the coefficient at 1.
- evidence: Monograph 5 sec.2.6 (printed pp.17-18, PDF pp.27-28) defines an offset as a predictor whose coefficient is constrained to be 1, and under a log link the offset is the logged exposure. Fixing the coefficient at 1 therefore gives the offset model only if the added predictor is ln(Exposure). If exposure itself is the predictor, a coefficient of 1 multiplies the mean by e^Exposure, and no value of the coefficient reproduces ln(Exposure), so the offset model is not nested. The page says 'exposure', and its own warning box tells readers not to confuse the two. sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- source_rank: 3
- proposed_action: Say 'Entering ln(Exposure) as an ordinary predictor instead'.
- applied: false
- fingerprint: 9225388112aa

## [F-003] Rounded logarithms in the relativity example add to 0.0769, not the printed 0.0770
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: Relativities determined outside the model, worked example, last bullet
- claim: The offset is $-0.1054 + 0.1823 = 0.0770$.
- evidence: The printed terms add to 0.0769. The unrounded sum is ln(1.08) = 0.076961, which rounds to 0.0770, so the answer is right and only the displayed sum is off. The method is Monograph 5 sec.2.6 (PDF p.28), which adds logged factors: 5.5797 + (-0.1054) = 5.4744. sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- source_rank: 3
- proposed_action: Write the logarithms to five places (-0.10536 + 0.18232 = 0.07696), or say the terms are rounded.
- applied: false
- fingerprint: 3ea485828b37

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass on the rewritten page. Definition, general formula, scale, exposure offset and factor offsets against Monograph 5 sec.2.6 and 9.1; the section on other links against CAS Exam 8 Fall 2018 Q7. Examples recomputed: -1.4069, 0.2449, 0.1225; ln 1.08 = 0.07696; -1.3863, -1.1863, 0.2339. Figure read: expected claims 0.10 per year at 0.25, 0.5, 1 and 2 years. Links resolve.
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.5 Weights and sec.2.6 Offsets (coefficient constrained to 1, linear-predictor scale, adding offsets, exposure offsets; printed pp.16-19, PDF pp.26-29), sec.2.8 logit link (PDF pp.35-36), sec.9.1 deductible factors and increased limit factors as offsets (PDF pp.99-100), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam 8 Fall 2018, exam and examiner's report, Q7 sample answers (old model's logit as the offset, revised probability from the inverse logit; report PDF pp.62-63), sha256:7993ff15f4c6aae538bde337a57fbbf775aab27f3a232b8a828458ac52a330c4 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam8_18-8.pdf; Rodriguez, GLM lecture notes (Princeton), ch.4 sec.4.3 offset log(n) for group totals (PDF p.10), sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C task 6 'Understand and apply control and offset variables in GLMs' (PDF p.5), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: One minor issue (nesting needs the logarithm of exposure) and one nit left open. Medium: the page rests mostly on the rank-3 Monograph.
