---
target: Concepts/Pure Premium Method.md
created: 2026-09-12
---

## [F-001] Exposure-trend aside restated a +6.2% indication as +6.3%
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/4385
- date: 2026-09-12
- severity: minor
- status: open
- locus: Example 'Pure Premium Indication', closing note after the answer
- claim: Omitting exposure trend (dividing by 5,000 instead of 5,126) gives a pure premium of $304.43 and 'an indication of +6.3%'.
- evidence: Recomputed from the page's own figures: 1,522,167/5,000 = 304.43; (304.43+25)/0.73 = 451.28; 451.28/425 - 1 = +6.18%, i.e. +6.2%, not +6.3%. The main indication on the same page (+3.8%) reproduces exactly, so this is an isolated slip in the aside. Formula itself matches Werner Ch. 8 p.141-142 (PDF pp.153-154): Indicated Avg Rate = (Pure Premium incl LAE + Fixed UW Expense per Exposure)/(1.0 - Variable Expense % - Target UW Profit %).
- source_rank: 5
- proposed_action: Change +6.3% to +6.2%.
- applied: true
- fingerprint: 1bdc779307f2

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/4385
- date: 2026-09-12
- resolves: F-001
- status: resolved
- note: Corrected in this PR: the no-exposure-trend aside now reads +6.2%, which is what 451.28/425 - 1 gives.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/4385
- date: 2026-09-12
- status_set: verified
- confidence: high
- checks_run: Indicated rate formula diffed word-for-word against Werner's pure premium indication formula and its derivation from the fundamental insurance equation; full worked example recomputed from scratch before reading the answer (1.15 CDF, 1.04^2.5 = 1.10302, 1.01^2.5 = 1.02519, PP $296.95, rate $441.03, +3.77%); the pure-premium/loss-ratio equivalence example re-derived independently (LR 69.87%, factor 1.0352; F% = 25/425 = 5.88% forces exact agreement at +3.77%); new-line-only and no-on-levelling claims checked against Werner pp.143,146; advisory loss-cost claim checked against Werner p.29; wiki-links, embed and $$ balance checked.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 8 pp.141-142 and 145-147 (PDF pp.153-154, 157-159), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 2 p.29 (PDF p.41) — NCCI loss costs adjusted by each insurer for its own expenses, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf
- note: One arithmetic slip found and fixed (F-001, +6.3% -> +6.2%); formulas and the main indication reproduce exactly.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:34Z/ceab
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: new 'In classification ratemaking' block diffed against Werner Ch.9 pp.161-168 and Ch.10 pp.171-174 read this session; rest of page unchanged since its prior pass
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.9 printed pp.161-168 (PDF 173-180); Ch.10 pp.171-174 (PDF 183-186), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 8 pp.141-142 and 145-147 (PDF pp.153-154, 157-159), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 2 p.29 (PDF p.41) — NCCI loss costs adjusted by each insurer for its own expenses, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf
- note: No findings. Distributional bias and double counting (p.164), same-mix test 'need not be one-third each' (p.164), adjusted pure premium approach when premium at current rate level is impractical (pp.166-167), equal to the loss ratio result with current relativities and exact only with the true ones (p.168), 'merely an approximation' (Ch.10 p.171), sequential analysis one pass and order-dependent (pp.173-174): all as Werner says. Older content and the example unchanged; its sources are restated from the prior pass.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Indicated rate formula against pp. 141-143; no premium at current rate level needed against p. 146; exposure trend consistency against p. 119; full indication with catastrophe and net reinsurance cost per exposure against Appendix B rows 16-22; reinsurance example figure by figure against the Appendix B Reinsurance exhibit (458,673; 673,248; 214,575; 13,411; 13,681; 15.68); method comparison table against pp. 146-148; relativity to base, distributional bias and the adjusted approach against pp. 161-168 and 171; advisory loss costs against p. 29, Appendix D and the New Jersey form. Recomputed: 1,380,000, 1,522,167, 5,126, 296.95, 441.03, +3.8%, 304.43 and +6.2%; 69.87%, +3.5%, 24.23, and +3.8% at 5.88%. Links and figure resolve.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 2 p.29 (PDF p.41); Ch. 4 p.50 (PDF p.62); Ch. 6 p.119 (PDF p.131); Ch. 8 pp.141-148 (PDF pp.153-160); Ch. 9 pp.161-168 (PDF pp.173, 175-180); Ch. 10 p.171 (PDF p.183); Appendix B pp.B-1-B-3, B-5 and B-8 (PDF pp.359-361, 363, 366); Appendix D p.D-1 (PDF p.394), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; New Jersey Department of Banking and Insurance, Insurer Rate Filing: Adoption of Advisory Organization Prospective Loss Cost, item 6, p.1, sha256:450386b686e56c87c18900161a5696640f9d4ee75b45f8b2394fdf6908eea4b8 — https://nj.gov/dobi/division_insurance/propcasualty/losscostfiling.pdf
- note: No issues. Medium: two of the examples are the page's own. Ch. 10 pp. 172-174, cited by an earlier check for material since removed, was not reopened.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The full indication formula, now with 'Pure Premium' spelled out, compared with Werner & Modlin Appendix B pp.B-1-B-3: ULAE factor on the non-catastrophe losses, non-modeled and modeled catastrophe pure premiums added, then fixed expense and net reinsurance cost per exposure, over the variable permissible loss ratio. The reinsurance figures with p.B-8. The basic formula with Ch.8 pp.141-143. Claims and examples that did not change stand on the earlier pass today, run 2027-01-02T02:21Z/1a50 and were not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 2 p.29 (PDF p.41); Ch. 4 p.50 (PDF p.62); Ch. 6 p.119 (PDF p.131); Ch. 8 pp.141-148 (PDF pp.153-160); Ch. 9 pp.161-168 (PDF pp.173, 175-180); Ch. 10 p.171 (PDF p.183); Appendix B pp.B-1-B-3, B-5 and B-8 (PDF pp.359-361, 363, 366); Appendix D p.D-1 (PDF p.394), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; New Jersey Department of Banking and Insurance, Insurer Rate Filing: Adoption of Advisory Organization Prospective Loss Cost, item 6, p.1, sha256:450386b686e56c87c18900161a5696640f9d4ee75b45f8b2394fdf6908eea4b8 — https://nj.gov/dobi/division_insurance/propcasualty/losscostfiling.pdf
- note: Re-check after a change of labels only. The New Jersey form, Ch.2, 4, 6 and 10 and Appendix D were not reopened.
