---
target: Concepts/Life Annuity.md
created: 2026-10-04
---

## [F-001] Defines the whole life annuity as continuous; the MAS-I reading and papers use the annual annuity-due, whose recursion and temporary form are missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: major
- status: open
- locus: lead definition and opening formulas; annuity-due recursion, annuity-immediate and temporary annuity-due (absent)
- claim: The whole life annuity pays 1 continuously per unit time for as long as the insured lives; its EPV is ā_x — the annuity-due ä_x = (1 - A_x)/d appears only in a bullet, the temporary annuity only in its continuous form, and there is no recursion and no annuity-immediate.
- evidence: Struppeck (MAS-I reading for task A6, 2026 outline p.3 and p.6, sha256:24589236…; note sha256:8ea3f762…) defines the life annuity in annual payments only: the life-annuity-due ä_x (payments at the start of each year while (x) is alive) and the life-annuity-immediate a_x (at the end) (p.6); the recursion ä_x = 1 + ν p_x ä_{x+1} (p.7); 1 = d ä_x + A_x and ä_x = (1 - A_x)/d (p.7); and the annuity paying until death or n years, whichever is first, and the one guaranteed for n years (p.8; worked with the ä_x column in ch.4 p.9). The exam's ILT tabulates ä_x (PDF p.4, sha256:cb567413…). The MAS-I papers ask exactly these: Spring 2019 Q11, the APV of a 20-year temporary annuity-due on (30) from the ILT at 6%, and Q12, the change in a whole life annuity-due of 10,000 when p_{x+1} drops by 0.01, given q_x, q_{x+1}, i and ä_{x+1} — the recursion (PDF pp.15-16, sha256:02debe7c…). The page offers neither the recursion nor a discrete temporary annuity. Its formulas are right — ā_x = ∫ e^{-δt} tpx dt and the temporary version (Slud (4.26)-(4.27)); ā_x = 1/(μ+δ) (Slud (4.34), n -> ∞; SOA MLC Q14); ä_x = (1 - A_x)/d reproduces the ILT (ä_40 = 14.8167 from A_40 vs 14.8166 tabulated) — but they define the contract by the continuous variant and leave out the forms the exam is set in.
- source_rank: 2
- proposed_action: Lead with the life-annuity-due ä_x and the annuity-immediate a_x as Struppeck defines them, the recursion ä_x = 1 + v p_x ä_{x+1}, and the temporary / guaranteed annuities (pp.6-8); keep ā_x as the continuous variant. Authoring; not applied.
- applied: false
- fingerprint: 4b7cf959a522

## [C-001] Exam DISC-IA links this page in a different sense
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- locus: exam usage
- note: Exam DISC-IA (CAS).md links this page as [[Life Annuity|Types of Annuities]] (line 82), transcribing the DISC IA course syllabus p.3, topic 7 c 'Evaluating Types of Annuities', beside term, whole and universal life and health plans (CAS DISC IA syllabus, (c)2023 The Institutes, sha256:e9ce8e88d95d49d9154b6aac841f04fec43c68392171d59ca1fca10b058dd50b, https://www.casact.org/sites/default/files/2022-12/DISC_IA.pdf). In a coverage course 'types of annuities' is the product sense; this page is the actuarial-valuation sense the MAS-I page uses (EPVs, ā_x, ä_x) and lists no types of annuity product at all, so the DISC-IA link lands on content that does not answer it. Not reconciled here; flagged for whoever maintains the DISC-IA page. The Institutes' course text is sold and was not read, so what DISC-IA means by 'types' is inferred from the syllabus context only.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: Every formula checked: ā_x = E[ā_{T|}] = ∫ e^{-δt} tpx dt and the temporary ā_{x:n} = ∫_0^n (Slud (4.26)-(4.27)); ā_x = 1/(μ+δ) under constant force (Slud (4.34) with n -> ∞; SOA MLC Q14); ä_x = (1 - A_x)/d with d = 1 - v (Struppeck p.7) — reproduces the CAS ILT: (1 - 0.16132)/(0.06/1.06) = 14.8167 vs ä_40 = 14.8166, 16.5134 vs ä_20 = 16.5133; the annuity-due recursion 1 + v p_x ä_{x+1} reproduces ä_40 and ä_20 exactly. Ā_x + δā_x = 1: Struppeck states the annual form 1 = dä_x + A_x by an arbitrage argument he says holds for any, even random, horizon (p.7); the continuous form follows by taking E_x of Slud's ā_{K|} = (1 - v^K)/δ at K = T - x, and SOA MLC Q14's numbers satisfy it (1/3 + 0.06/0.09 = 1). Both worked examples recomputed from scratch in Python and then compared: ā = 1/0.08 = 12.5 (also by quadrature, and Ā + δā = 1.000); (1 - 0.25)/0.06 = 12.5 — agree. Figure (generated, life_annuity) draws payments of 1 at times 0..8 scaled by kpx — the annual annuity-due, consistent with Struppeck. Links resolve. Linked by Exam MAS-I (CAS) (A6) and Exam DISC-IA (CAS) (product sense — see the comment).
- sources_checked: Struppeck, Life Contingencies Study Note for CAS Exam S (revised 9/19/2015), ch.3 pp.6-8 (life-annuity-due ä_x and -immediate a_x; ä_x = 1 + νp_xä_{x+1}; 1 = dä_x + A_x, ä_x = (1 - A_x)/d; temporary and guaranteed annuities), ch.4 p.9, sha256:8ea3f762df47e0c143b217219e7aa7033709e55f2a6378de25ed385673e3a849 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Struppeck.pdf; CAS Exam MAS-I Tables, Illustrative Life Table: Basic Functions and Single Benefit Premiums at i = 0.06, PDF p.4, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Slud, Actuarial Mathematics and Life-Table Statistics (Univ. of Maryland, (c)2001), §1.2.2 / §4.2 p.107 (ā_{K|} = (1 - v^K)/δ, δ = ln(1+i)), eq.(4.26)-(4.27) p.108 (ā_x = ∫ v^t tpx dt, temporary to n), eq.(4.34) p.111 (constant force: ā_{x:n} = (1 - e^{-(δ+μ)n})/(δ+μ)), sha256:dccaca6b0e9f58a2f472390538e901660d0a45eb816e2869657718735c2b80bb — https://www.math.umd.edu/~slud/s470/BookChaps/01Book.pdf; SOA Exam MLC Sample Solutions (MLC-09-16, 2016), Q14 (p.10; PDF p.11: ā = 1/(μ+δ) and Ā = μ/(μ+δ) under constant force, μ = 0.03, δ = 0.06 giving Ā = 1/3 and δā = 2/3), sha256:791e13b42b926bfe8abe54f489fa6767aa508c9c0419bfa2340a24e9a2ea37f7 — https://www.soa.org/globalassets/assets/files/edu/edu-2014-spring-mlc-sol.pdf; CAS Exam MAS-I Spring 2019, Q11-Q12 — official exam paper (scan), PDF pp.15-16, sha256:02debe7c986ee38d3f484b277d0dc4a08ec424d0bb3b868b4890e4edb9312274 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_spmasi-19.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain A tasks 4-6 and readings (p.3), reading list (p.6), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Every formula on the page is correct and sourced. Open: F-001 major — the page defines the whole life annuity by its continuous form, while the MAS-I reading, the exam's table and the MAS-I papers use the annual annuity-due, and its recursion and temporary form are missing. Medium because the continuous formulas rest on rank-3 sources (Slud, SOA MLC solutions). Notation: the page's ä_x and a_x-free treatment vs Struppeck's ä_x / a_x; Struppeck writes ν for v.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Page now leads with the annual annuities the reading defines (Struppeck ch.3 p.6): the life-annuity-due ä_x (1 at the start of each year while (x) is alive) and the life-annuity-immediate a_x (at the end of each year if (x) is then alive). Formula blocks: ä_x = Σ_{k>=0} v^k kp_x (Slud eq.(4.16) p.104 with m = 1 and unlimited term; Struppeck p.7 leaves the sum as an exercise), the recursion ä_x = 1 + v p_x ä_{x+1} (Struppeck p.7, with his verbal reading as a bullet), and ä_x = (1 - A_x)/d from 1 = d ä_x + A_x (p.7). Bullets: d = 1 - v = i/(1+i) (Struppeck p.7; Slud §1.2 p.9); a_x = ä_x - 1 (Slud eq.(4.4) p.100: the annuity-immediate is the annuity-due less its time-0 payment); temporary annuity (death or n years, whichever first) ä_{x:n} = ä_x - v^n np_x ä_{x+n} and n-year guaranteed (whichever last) ä_n + v^n np_x ä_{x+n} (Struppeck ch.3 p.8 definitions; ch.4 p.9 replicating portfolios ä_40 - (1.03)^{-25}(l_65/l_40) ä_65 and ä_5 + (1.03)^{-5}(l_25/l_20) ä_25). The continuous ā_x is kept as one bullet labelled the continuous variant: ā_x = ∫ e^{-δt} tp_x dt (Slud eq.(4.26) p.108) = (1 - Ā_x)/δ, and 1/(μ+δ) under constant force (SOA MLC sample solution Q14 p.10, sha256:791e13b4…). Examples: (1) new — ä_40 from the ILT by the recursion, 1 + 0.99722 × 14.6864/1.06 = 14.8166, and from A_40, 0.83868 × 1.06/0.06 = 14.8167 (table 14.8166; A_40 rounded); (2) new — temporary annuity-due on (40) to age 65 from the ILT, 14.8166 - 0.23300 × 0.80896 × 9.8969 = 12.9512; (3) the continuous constant-force example kept (1/0.08 = 12.5); the old Ā_x = 0.25 / δ = 0.06 example dropped. All recomputed in Python this session; ILT values read from the MAS-I Tables PDF p.4 (sha256:cb567413…). Spring 2019 Q11 (20-year temporary annuity-due on (30)) and Q12 (the recursion), PDF pp.15-16 (sha256:02debe7c…), re-read this session, are now answerable from the page. Struppeck sha256:8ea3f762…; Slud sha256:dccaca6b….

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: high
- checks_run: Re-read the whole rewritten page against Struppeck ch.3-4 pp.6-9 sentence by sentence. Recomputed in Python from the ILT values read this session: recursion 1 + 0.99722 × 14.6864/1.06 = 14.816577 (table ä_40 = 14.8166); from A_40, 0.83868 × 1.06/0.06 = 14.81668 (A_40 rounded); temporary to 65: v^25 = 0.232999, l_65/l_40 = 7,533,964/9,313,166 = 0.808958, 14.8166 - 0.188486 × 9.8969 = 12.951171 -> 12.9512; continuous 1/0.08 = 12.5 (and by quadrature). a_x = ä_x - 1 and the guaranteed form checked against Slud (4.4) and Struppeck p.9. Links ([[Whole Life Insurance]], figure embed) resolve; the figure (generated, annual payments at times 0..8 scaled by kp_x) is the annuity-due the page now leads with. Exam DISC-IA's [[Life Annuity|Types of Annuities]] link still lands on this page; it now names the life-annuity-due, -immediate, temporary and guaranteed forms, which does not contradict the product sense.
- sources_checked: Struppeck, Life Contingencies Study Note for CAS Exam S (revised 9/19/2015), ch.3 pp.6-8 (life-annuity-due ä_x and life-annuity-immediate a_x; ä_x = 1 + νp_xä_{x+1} and its verbal reading; d = interest paid at the start of the year; 1 = dä_x + A_x, ä_x = (1 - A_x)/d; annuity until death or n years whichever first, and guaranteed n years whichever last), ch.4 p.9 (replicating portfolios: ä_40 - (1.03)^{-25}(l_65/l_40)ä_65 for the temporary annuity, ä_5 + (1.03)^{-5}(l_25/l_20)ä_25 for the guaranteed one), sha256:8ea3f762df47e0c143b217219e7aa7033709e55f2a6378de25ed385673e3a849 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Struppeck.pdf; CAS Exam MAS-I Tables, Illustrative Life Table: Basic Functions and Single Benefit Premiums at i = 0.06, PDF p.4, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Slud, Actuarial Mathematics and Life-Table Statistics (Univ. of Maryland, (c)2001), §1.2 p.9 (d = i/(1+i)), §4.1 p.100 eq.(4.4) (annuity-immediate = annuity-due less its time-0 payment), p.104 eq.(4.16) (ä_{x:n} = Σ v^k kp_x), §4.2 p.108 eq.(4.26) (ā_x = ∫ v^t tp_x dt), sha256:dccaca6b0e9f58a2f472390538e901660d0a45eb816e2869657718735c2b80bb — https://www.math.umd.edu/~slud/s470/BookChaps/01Book.pdf; SOA Exam MLC Sample Solutions (MLC-09-16, 2016), Q14 (p.10; PDF p.11: ā = 1/(μ+δ), Ā = μ/(μ+δ) under constant force, Ā + δā = 1), sha256:791e13b42b926bfe8abe54f489fa6767aa508c9c0419bfa2340a24e9a2ea37f7 — https://www.soa.org/globalassets/assets/files/edu/edu-2014-spring-mlc-sol.pdf; CAS Exam MAS-I Spring 2019, Q11-Q12 — official exam paper (scan), PDF pp.15-16, sha256:02debe7c986ee38d3f484b277d0dc4a08ec424d0bb3b868b4890e4edb9312274 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_spmasi-19.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain A tasks 4-6 and readings (p.3), reading list (p.6: Ross A1-A6, Struppeck A5-6), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Resolve run: F-001 closed. High: the definitions, recursion, insurance relation, temporary and guaranteed forms are confirmed by Struppeck (rank 2) and the ILT (rank 1); the Σ form and a_x = ä_x - 1 by Slud (rank 3) as direct consequences; the one-bullet continuous variant and its example by Slud and the SOA MLC solutions. No open findings.

## [C-004] Comment
- entry_type: correction
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- locus: validation pass (this run): confidence
- note: The pass recorded just above set confidence high. Under this run's policy high needs every substantive claim confirmed by a rank-1/2 source; the page's one-bullet continuous (moment-of-death / continuously paid) variant and its worked example are confirmed only by rank-3 sources (Slud; SOA MLC sample solutions), and Struppeck pp.10-11 defers continuous time to Ross, not read. The confidence is overstated; a superseding pass at medium follows. No content changed between the two passes.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: Re-read the whole rewritten page against Struppeck ch.3-4 pp.6-9 sentence by sentence. Recomputed in Python from the ILT values read this session: recursion 1 + 0.99722 × 14.6864/1.06 = 14.816577 (table ä_40 = 14.8166); from A_40, 0.83868 × 1.06/0.06 = 14.81668 (A_40 rounded); temporary to 65: v^25 = 0.232999, l_65/l_40 = 7,533,964/9,313,166 = 0.808958, 14.8166 - 0.188486 × 9.8969 = 12.951171 -> 12.9512; continuous 1/0.08 = 12.5 (and by quadrature). a_x = ä_x - 1 and the guaranteed form checked against Slud (4.4) and Struppeck p.9. Links ([[Whole Life Insurance]], figure embed) resolve; the figure (generated, annual payments at times 0..8 scaled by kp_x) is the annuity-due the page now leads with. Exam DISC-IA's [[Life Annuity|Types of Annuities]] link still lands on this page; it now names the life-annuity-due, -immediate, temporary and guaranteed forms, which does not contradict the product sense.
- sources_checked: Struppeck, Life Contingencies Study Note for CAS Exam S (revised 9/19/2015), ch.3 pp.6-8 (life-annuity-due ä_x and life-annuity-immediate a_x; ä_x = 1 + νp_xä_{x+1} and its verbal reading; d = interest paid at the start of the year; 1 = dä_x + A_x, ä_x = (1 - A_x)/d; annuity until death or n years whichever first, and guaranteed n years whichever last), ch.4 p.9 (replicating portfolios: ä_40 - (1.03)^{-25}(l_65/l_40)ä_65 for the temporary annuity, ä_5 + (1.03)^{-5}(l_25/l_20)ä_25 for the guaranteed one), sha256:8ea3f762df47e0c143b217219e7aa7033709e55f2a6378de25ed385673e3a849 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Struppeck.pdf; CAS Exam MAS-I Tables, Illustrative Life Table: Basic Functions and Single Benefit Premiums at i = 0.06, PDF p.4, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Slud, Actuarial Mathematics and Life-Table Statistics (Univ. of Maryland, (c)2001), §1.2 p.9 (d = i/(1+i)), §4.1 p.100 eq.(4.4) (annuity-immediate = annuity-due less its time-0 payment), p.104 eq.(4.16) (ä_{x:n} = Σ v^k kp_x), §4.2 p.108 eq.(4.26) (ā_x = ∫ v^t tp_x dt), sha256:dccaca6b0e9f58a2f472390538e901660d0a45eb816e2869657718735c2b80bb — https://www.math.umd.edu/~slud/s470/BookChaps/01Book.pdf; SOA Exam MLC Sample Solutions (MLC-09-16, 2016), Q14 (p.10; PDF p.11: ā = 1/(μ+δ), Ā = μ/(μ+δ) under constant force, Ā + δā = 1), sha256:791e13b42b926bfe8abe54f489fa6767aa508c9c0419bfa2340a24e9a2ea37f7 — https://www.soa.org/globalassets/assets/files/edu/edu-2014-spring-mlc-sol.pdf; CAS Exam MAS-I Spring 2019, Q11-Q12 — official exam paper (scan), PDF pp.15-16, sha256:02debe7c986ee38d3f484b277d0dc4a08ec424d0bb3b868b4890e4edb9312274 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_spmasi-19.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain A tasks 4-6 and readings (p.3), reading list (p.6: Ross A1-A6, Struppeck A5-6), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Resolve run: F-001 closed. Supersedes the high-confidence pass recorded minutes earlier in this run (see the correction above). Medium: the definitions, recursion, insurance relation, temporary and guaranteed forms are confirmed by Struppeck (rank 2) and the ILT (rank 1), but the Σ form, a_x = ä_x - 1 and the one-bullet continuous variant with its example rest on Slud and the SOA MLC sample solutions (rank 3); Ross not read. No open findings.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T19:44Z/cd9b
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: New bullets matched: temporary annuity-immediate to Hartman slide 18; constant-force temporary continuous annuity to FAM-L Q6.36 (n = 20, mu + delta = 0.12, 7.5774); variance to Hartman slides 6-7 and 17; m-thly EPV and variance to Hartman slide 27 and FAM-L Q6.4. MAS-I re-check (rule 6): unchanged content re-read against Struppeck pp.6-7 (recursion, 1 = d ä + A) and the ILT (all eight values located on p.4); examples recomputed: 14.81658, 14.81668, v^25 = 0.232999, l65/l40 = 0.808958, 12.95117, 12.5. The new bullets add FAM material and contradict nothing MAS-I uses.
- sources_checked: Hartman, Stat 344 Life Contingencies I, Chapter 5 (BYU), slide 6 (ä_x = (1 - A_x)/d, holding between the random variables), slide 7 (Var(Y) = (2A_x - A_x^2)/d^2; ä_x = 1 + v p_x ä_x+1), slide 17 (immediate Y* = Y - 1, same variance), slide 18 (a_x:n = ä_x:n + nE_x - 1), slide 27 (Y = (1 - v^(K(m)+1/m))/d(m), ä(m)_x = (1 - A(m)_x)/d(m)), sha256:3cceb4a4ae537548e470a22a01a01f62e1de16319c9669ddeeb17bed4c9509cf — https://hartman.byu.edu/docs/344Files/Stat344_Chapter5.pdf; SOA Exam FAM-L Sample Solutions (2024-10, rev. Aug 2026), Q6.4 p.35 (Var(X) = (2A(12)_62 - (A(12)_62)^2)/(d(12))^2), Q6.36 p.52 (constant force: ā_x:20 = (1 - e^(-20(mu+delta)))/(mu+delta)), sha256:9e7f7b03e0252ccb8f69e4f453d443d8d7cb43ef3945d05c935fdf234cae72ab — https://www.soa.org/globalassets/assets/files/edu/2024/fall/solutions/2024-10-exam-fam-l-sample-solutions.pdf; Struppeck, Life Contingencies Study Note for CAS Exam S (revised 9/19/2015), ch.3 pp.6-8 (ä_x recursion; 1 = d ä_x + A_x), sha256:8ea3f762df47e0c143b217219e7aa7033709e55f2a6378de25ed385673e3a849 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Struppeck.pdf; CAS Exam MAS-I Tables, Illustrative Life Table at i = 0.06, PDF p.4 (1000q40 = 2.78, ä41 = 14.6864, 1000A40 = 161.32, ä40 = 14.8166, ä65 = 9.8969, l40 = 9,313,166, l65 = 7,533,964), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
- note: Re-check after the FAM-L writer's edit, including MAS-I's (ready) delta check. Checked by a different agent from the writer (G8 checker, FAM-L). Medium as before.

## [F-002] Variance example's rounded inputs do not give its printed answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: example 'What is the variance of the present value of the life annuity-due on (60)?', variance of Z and of Y
- claim: The variance of Z is 0.70904 - 0.84128^2 = 0.0012846, and the variance of Y is 0.5665.
- evidence: Recomputed from the life table (1,000, 950, 870, 740, 0 at i = 0.05): A_60 = 0.8412801, ²A_60 = 0.7090368, Var(Z) = 0.00128455 and Var(Y) = 0.56649, so both printed answers are right. The two given values as printed do not reproduce them: 0.70904 - 0.84128^2 = 0.0012880, which gives 0.5680. A reader working from the givens gets a different third digit. The formula (²A_x - A_x^2)/d^2 is right (Hartman, Chapter 5, slide 7).
- source_rank: 5
- proposed_action: Give A_60 = 0.8412801 and ²A_60 = 0.7090368 in the question and the first step.
- applied: false
- fingerprint: aa80fdeb8a24

## [C-007] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass on the rewritten page. Every formula matched: sum, recursion, (1 - A_x)/d, a_x = ä_x - 1, temporary and certain-and-life forms (Struppeck p.9's two portfolios), nEx, continuous annuity, variance. ILT values read off the page image: 1000q40 = 2.78, ä41 = 14.6864, ä40 = 14.8166, 1000A40 = 161.32, l40 = 9,313,166, l65 = 7,533,964, ä65 = 9.8969. Examples: 3.333117; 14.816577; 14.816680; 25E40 = 0.188486, 1.865429, 12.951171; 1.952381, 1.810071, 0.789116, 3.380736; 12.5; Var(Z) = 0.00128455, Var(Y) = 0.566488; trap 2.305964. All printed answers agree. Links and figure labels agree. The page was read before the recomputation, which was then done from scratch in Python and compared.
- sources_checked: Hartman, Stat 344 Life Contingencies I, Chapter 5 (BYU), slides 5-8 (ä_x = Σ v^k kpx = (1 - A_x)/d, also between the random variables; Var(Y) = (²A_x - A_x^2)/d^2; ä_x = 1 + v p_x ä_{x+1}; term annuity-due), slide 17 (a_x = ä_x - 1, same variance), slides 20 and 23 (ā_x = ∫ e^{-δt} tpx dt = (1 - Ā_x)/δ; δ = 0.08, μ = 0.04 gives 8.333), sha256:3cceb4a4ae537548e470a22a01a01f62e1de16319c9669ddeeb17bed4c9509cf — https://hartman.byu.edu/docs/344Files/Stat344_Chapter5.pdf; Struppeck, Life Contingencies Study Note for CAS Exam S (revised 9/19/2015), ch.3 pp.6-8 (life-annuity-due and -immediate; recursion; 1 = d ä_x + A_x; annuity to death or n years, and guaranteed n years), ch.4 p.9 (certain-period and temporary annuities as replicating portfolios), sha256:8ea3f762df47e0c143b217219e7aa7033709e55f2a6378de25ed385673e3a849 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Struppeck.pdf; Slud, Actuarial Mathematics and Life-Table Statistics (Univ. of Maryland, (c)2001), §4.1 pp.99-100 and p.104 eqs (4.4), (4.6), (4.16) (annuities-due and -immediate; nEx = v^n npx), §4.2 pp.107-108 and p.111 eqs (4.26), (4.34) (continuous annuity; constant force), sha256:dccaca6b0e9f58a2f472390538e901660d0a45eb816e2869657718735c2b80bb — https://www.math.umd.edu/~slud/s470/BookChaps/01Book.pdf; SOA Exam MLC Sample Solutions (MLC-09-16, 2016), Q2 p.2 (constant force: nEx = e^{-(μ+δ)n}) and Q14 p.10 (ā_x = 1/(μ+δ)), sha256:791e13b42b926bfe8abe54f489fa6767aa508c9c0419bfa2340a24e9a2ea37f7 — https://www.soa.org/globalassets/assets/files/edu/edu-2014-spring-mlc-sol.pdf; CAS Exam MAS-I Tables, Illustrative Life Table at i = 0.06, PDF p.4 (read as an image), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
- note: One open nit: the variance example's rounded inputs. Medium: Struppeck and the exam's table confirm the annual annuities; the variance, continuous and constant-force formulas rest on course notes and SOA solutions. 0.18849 × 9.8969 as printed is 1.8655; the page's 1.8654 uses the unrounded factor and is right. The FAM-L solutions cited in October are dropped: the monthly-payment and term continuous formulas they supported are no longer on the page.

## [C-008] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the certain-and-life annuity box now names the present value: an annuity-certain plus a deferred life annuity. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Struppeck, Life Contingencies, CAS MAS-I study note, p.9, sha256:8ea3f762df47e0c143b217219e7aa7033709e55f2a6378de25ed385673e3a849 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Struppeck.pdf
- note: The claims that did not change stand on the earlier passes in this log.
