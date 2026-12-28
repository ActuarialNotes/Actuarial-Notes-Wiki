---
target: Concepts/Coinsurance Percentage.md
created: 2026-09-13
---

## [F-001] Defines the coinsurance percentage only in the SOA loss-models sense; Exam 5 links it for Werner's required-ITV percentage
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/03f2
- date: 2026-09-13
- severity: major
- status: open
- locus: Whole page - opening definition and the Y = alpha(X-d)+ formula
- claim: 'A Coinsurance Percentage (alpha) is the fraction of the covered loss (after any deductible) that the insurer agrees to pay, with the insured retaining the remaining fraction 1 - alpha.'
- evidence: Two exam pages link this concept and they mean different quantities. 'Exam P-1 (SOA).md' line 44 links it under 'Calculate the amount that an insurance company pays to a policyholder for a claim given Policy Information, including Deductibles, Coinsurance Percentages, and Benefit Limits' - the loss-models sense the page gives. 'Exam 5 (CAS).md' line 42 links it as '[[Coinsurance Rating|coinsurance]] and the [[Coinsurance Percentage]]' inside the alternative-ratemaking objective, i.e. Werner & Modlin Ch. 11, where the notation list on p.209 (PDF p.221) defines 'c = required coinsurance percentage' and the mechanism is the property coinsurance clause: apportionment ratio a = min(F/cV, 1.0), indemnity I = L x F/(cV) subject to I <= F and I <= L (p.210, PDF p.222). Under Werner an 80% coinsurance percentage is the minimum insurance-to-value the insured must carry, NOT the insurer's share of each loss; an Exam 5 candidate arriving from that objective and reading this page learns the wrong object. The sibling page Concepts/Coinsurance Rating.md already distinguishes the two provisions correctly. Per P2 the divergence is a legitimate CAS/SOA context difference to flag, not to reconcile. sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf
- source_rank: 2
- proposed_action: State both usages at the top - Werner's c (required insurance-to-value percentage, Exam 5) and the loss-models alpha (insurer's share, Exam P) - and cross-link Coinsurance Rating for the clause mechanics. Do not silently replace one with the other.
- applied: false
- fingerprint: edb98d2791d5

## [C-001] Still present: Defines the coinsurance percentage only in the SOA loss-models sense; Exam 5 links it for Werner's required-ITV percentage
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- reaffirms: F-001
- note: Re-confirmed against Werner PDF pp.221-222 and the current Exam 5 page (link now at line 39).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Exam P sense (alpha = the insurer share of the loss above the deductible, Y = alpha (X - d)+) vs P-21-05 pp.7-9 and the Exam P objective (syllabus p.3). Variance scales by alpha^2 vs G&S V(cX) = c^2 V(X) p.267 and SOA Q328 solution (Var[1.03X + 2.5] = 1.03^2 Var X); expectation scales by alpha (same derivation). Example recomputed first: 0.8 x 1200 = 960; 0.64 x 4,000,000 = 2,560,000 - agrees. Links and embed resolve. F-001 (Exam 5 / Werner sense) independently re-confirmed and reaffirmed, still open.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05, 2005), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf — §VI: only a certain percentage of each loss may be reimbursed, often referred to as coinsurance PDF p.7; reimburse 80% of costs PDF pp.8-9; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Ch.6: V(cX) = c^2 V(X) (PDF p.267), E((xbar - mu)^2) = sigma^2/n (PDF p.274), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA Exam P Sample Solutions (Aug 2026 revision), Q50 (PDF pp.17-18), Q243 (PDF p.72), Q328 (PDF p.91), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; SOA Probability Exam syllabus, November 2026, objective "Calculate the amount that an insurance company pays to a policyholder for a claim given policy information, including deductibles, coinsurance percentages, and benefit limits, as well as other factors, such as inflation", PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Werner & Modlin, Basic Ratemaking (CAS), Ch.6 Leveraged Effect of Limits on Severity Trend PDF pp.129-130; Ch.11 coinsurance notation PDF pp.221-222, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf
- note: Exam P content verified; open major F-001 is the CAS Exam 5 vs SOA Exam P definitional difference already on file, not a formula error in the Exam P sense.

## [F-001/R] Both usages stated; Exam 5 coinsurance clause added from Werner & Modlin
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-001
- status: resolved
- note: The lead now gives both senses: Exam P alpha, the insurer share of the covered loss (P-21-05 PDF p.7), and Exam 5 c, the required coinsurance percentage of Werner & Modlin Ch.11 (PDF p.221), with a link to Coinsurance Rating. Added Werner formulas a = min(F/cV, 1.0) (PDF p.221) and I = L x F/(cV) with I <= F and I <= L (PDF p.222), the notation (L = loss after deductible), and Werner example: home 500,000 insured for 300,000 under 80%, cV = 400,000, a = 0.75, 200,000 loss paid 150,000.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Re-verified after resolving F-001: Exam 5 formulas and example match Werner pp.221-222; recomputed 0.8 x 500000 = 400000, 300000/400000 = 0.75, 200000 x 0.75 = 150000 <= F and <= L. Exam P example recomputed: 0.8 x 1200 = 960; 0.64 x 4000000 = 2560000 (V(cX) = c^2 V(X), Grinstead and Snell p.267). Medium: original worked example.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05, 2005), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf — §VI only a certain percentage of each loss may be reimbursed, often referred to as coinsurance PDF p.7; reimburse 80% of costs PDF pp.8-9; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Ch.6: V(cX) = c^2 V(X) (PDF p.267), E((xbar - mu)^2) = sigma^2/n (PDF p.274), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Werner & Modlin, Basic Ratemaking (CAS, 2016), Ch.11 coinsurance notation and apportionment ratio PDF p.221; indemnity formula and 500,000 / 300,000 / 80% example PDF p.222, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; SOA Probability Exam syllabus, November 2026, objective "Calculate the amount that an insurance company pays to a policyholder for a claim given policy information, including deductibles, coinsurance percentages, and benefit limits, as well as other factors, such as inflation", PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:02Z/0389
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: Recomputed in python before comparing (scipy quad / closed forms): uniform(0,1000), d=200: E[(X-200)+] = 320, E[(X-200)+^2] = 170,666.67, Var 68,266.67; x0.64 = 43,690.67, SD 209.02 = 0.8 x 261.28; trap 0.8 x Var = 54,613; per payment Var 800^2/12 = 53,333.33, x0.64 = 34,133.33; alpha = 200/320 = 0.625; cap at 200 + 400/0.8 = 700; table rows (0/50, 120/230, 560/340). Try-its: 960 and 2,560,000; uniform(0,600): 133.33, 35,555.56, Var 17,777.78, alpha^2 = 0.5625, alpha = 0.75; home 400,000/240,000/80%: a = 0.75, 75,000 and min(270,000, 240,000) = 240,000; W&M example 0.75 x 200,000 = 150,000. All agree. Exam P sense vs P-21-05 p.7 and LDA §3.4.3; scaling vs G&S p.267; Exam 5 sense and formulas vs W&M pp.221-222 (I = min(aL, F) equals W&M's I = L F/cV with I <= F, I <= L since aL <= L). Links resolve.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05), §VI: only a certain percentage of each loss may be reimbursed, often referred to as coinsurance PDF p.7; 80% of the lesser of 5000 and the cost PDF pp.8-9, sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.3 coinsurance factor alpha applied after the ordinary deductible: Y^L = alpha[(X^u) - (X^d)], maximum payment alpha(u - d) with u the maximum covered loss; k-th moment carries alpha^k, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.11 coinsurance clause: notation I, L (loss after deductible), F, V, c, a, e; a = min(F/cV, 1.0) PDF p.221; I = L x F/(cV), I <= F, I <= L; 500,000 home insured 300,000 at 80%: a = 0.75, 200,000 loss pays 150,000, penalty 50,000 PDF p.222, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Grinstead & Snell, Introduction to Probability, Ch.6 V(cX) = c^2 V(X) (PDF p.267), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: deductibles, coinsurance percentages, benefit limits, inflation, PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Full re-pass of the rewritten page; no findings. LDA's u is the maximum covered loss (cap before coinsurance); the page's u caps the payment and says the order is set by the wording, as Payment Random Variable shows.

## [F-002] The coinsurance penalty formula holds only for losses up to the amount of insurance
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-19T03:01Z/d311
- date: 2026-12-19
- severity: major
- status: open
- locus: ## The coinsurance clause in property insurance, paragraph after the indemnity formula
- claim: The coinsurance penalty is the part of a partial loss the insurer does not pay because of the clause, $(1 - a)\,L$.
- evidence: Werner & Modlin, Basic Ratemaking, Ch.11 (PDF p.222) gives the penalty in three cases: L - I when L <= F, F - I when F < L < cV, and 0 when L >= cV. (1 - a)L equals it only in the first case. In their own example (home 500,000, insured 300,000, 80% clause, a = 0.75) a 350,000 loss pays 262,500 with a penalty of F - I = 37,500; (1 - a)L gives 87,500. On this page's home (F 240,000, cV 320,000), a 300,000 loss pays 225,000 with a penalty of 15,000, not 75,000 (recomputed). 'Partial loss' does not exclude these losses, since 300,000 is less than the home's 400,000 value.
- source_rank: 2
- proposed_action: State the penalty as Werner & Modlin's three cases, or restrict (1 - a)L to losses no larger than the amount of insurance F.
- applied: false
- fingerprint: e7d453f0c040

## [C-005] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T03:01Z/d311
- date: 2026-12-19
- status_set: in_review
- checks_run: Full re-check of the rewritten page. Recomputed before reading: 350 loss, d=200, 80%: insurer 120, insured 230; mean 0.8x1,200=960, variance 0.64x4,000,000=2,560,000 (trap 3,200,000); alpha^2=10,000/17,777.78=0.5625, alpha=0.75; cap reached at 200+400/0.8=700; home 400,000 insured 240,000 at 80%: cV 320,000, a=0.75, 100,000 -> 75,000 (penalty 25,000), 360,000 -> min(270,000, 240,000)=240,000. Exam P sense vs P-21-05 p.7 and LDA §3.4.3; scaling vs G&S Thm 6.7; property clause a=min(F/cV,1), I=min(aL,F) vs W&M pp.221-222; DISC coverage vs DISC-IA outline 3.d. Links resolve.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), Thm 6.2 E(X+Y)=E(X)+E(Y), E(cX)=cE(X) (PDF p.239); Thms 6.7-6.8 V(cX)=c^2V(X), V(X+Y)=V(X)+V(Y) for independent (PDF p.267); Thm 6.9 V(Sn)=n sigma^2, V(An)=sigma^2/n (PDF p.268); Ex. 6.3.17 cov(X,Y)=E(XY)-E(X)E(Y), cov=0 if independent, converse not always true, V(X+Y)=V(X)+V(Y)+2cov (PDF p.289), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.11 coinsurance clause: notation I, L (loss after deductible), F, V, c, a, e; a=min(F/cV,1) (PDF p.221); I=L x F/(cV), I<=F, I<=L; e = L-I if L<=F, F-I if F<L<cV, 0 if cV<=L; 500,000 home insured 300,000 at 80%: 200,000 loss pays 150,000 (e 50,000), 350,000 loss pays 262,500 (e = F - I = 37,500) (PDF p.222), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; CAS DISC-IA course outline, 3.d Applying Coinsurance and other Insurance to Value Provisions; 3.e Applying Property Insurance Limits and Deductibles; 5.e Examining HO-3 Property Conditions (PDF pp.2-3), sha256:e9ce8e88d95d49d9154b6aac841f04fec43c68392171d59ca1fca10b058dd50b — https://www.casact.org/sites/default/files/2022-12/DISC_IA.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Every number on the page checks, but the coinsurance penalty sentence gives (1 - a)L without its condition (new major finding), so the page is not claimed verified. No prose edited.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-19T03:41Z/f2b9
- date: 2026-12-19
- resolves: F-002
- status: resolved
- note: The penalty is now min(L, F) - I, which equals Werner & Modlin's three cases (Basic Ratemaking ch.11, PDF p.222): L - I when L <= F, F - I when F < L < cV, and 0 when L >= cV (an underinsured policy then pays F; a policy with a = 1 pays min(L, F)). Recomputed: W&M's own example (home 500,000, F 300,000, 80%) gives penalties 50,000, 75,000 and 37,500 on losses of 200,000, 300,000 and 350,000, as printed; the page's home (F 240,000, cV 320,000) gives 25,000 on 100,000, 15,000 on 300,000 and 0 on 360,000. The bullet (1 - a)L for L <= F and the example's penalty of 0 on the 360,000 loss are correct. One new issue in the second bullet is opened separately.

## [F-003] The penalty bullet says the indemnity is F on every loss of at least cV
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-19T03:41Z/f2b9
- date: 2026-12-19
- severity: minor
- status: open
- locus: ## The coinsurance clause in property insurance, second bullet under the penalty formula
- claim: For a loss of at least $cV$, the indemnity is $F$ and the penalty is 0.
- evidence: The penalty of 0 matches Werner & Modlin (Basic Ratemaking ch.11, PDF p.222: e = 0 if cV <= L). The indemnity is F only when the policy is underinsured (F < cV). By the page's own formulas, a policy that carries more than cV has a = 1 and I = min(L, F), so a loss between cV and F is paid in full, not F: with V 400,000, c 80% (cV 320,000) and F 400,000, a 350,000 loss gets an indemnity of 350,000 (recomputed). W&M require I <= L (p.222).
- source_rank: 2
- proposed_action: Delete 'the indemnity is F and', or limit the bullet to a policy that carries less than cV.
- applied: false
- fingerprint: ade19f8b62be

## [C-006] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T03:41Z/f2b9
- date: 2026-12-19
- status_set: in_review
- checks_run: Diff-only re-pass of the penalty paragraph, its two bullets and the example's last line against Werner & Modlin ch.11 PDF pp.221-222 (a = min(F/cV, 1), I = L x F/(cV) with I <= F and I <= L, e in three cases, 500,000 home example), read this session; every case recomputed in Python for both W&M's example and the page's home, plus a fully insured policy. Unchanged text re-cites the sources of the previous pass (C-005).
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), Thm 6.2 E(X+Y)=E(X)+E(Y), E(cX)=cE(X) (PDF p.239); Thms 6.7-6.8 V(cX)=c^2V(X), V(X+Y)=V(X)+V(Y) for independent (PDF p.267); Thm 6.9 V(Sn)=n sigma^2, V(An)=sigma^2/n (PDF p.268); Ex. 6.3.17 cov(X,Y)=E(XY)-E(X)E(Y), cov=0 if independent, converse not always true, V(X+Y)=V(X)+V(Y)+2cov (PDF p.289), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.11 coinsurance clause: notation I, L (loss after deductible), F, V, c, a, e; a=min(F/cV,1) (PDF p.221); I=L x F/(cV), I<=F, I<=L; e = L-I if L<=F, F-I if F<L<cV, 0 if cV<=L; 500,000 home insured 300,000 at 80%: 200,000 loss pays 150,000 (e 50,000), 350,000 loss pays 262,500 (e = F - I = 37,500) (PDF p.222), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; CAS DISC-IA course outline, 3.d Applying Coinsurance and other Insurance to Value Provisions; 3.e Applying Property Insurance Limits and Deductibles; 5.e Examining HO-3 Property Conditions (PDF pp.2-3), sha256:e9ce8e88d95d49d9154b6aac841f04fec43c68392171d59ca1fca10b058dd50b — https://www.casact.org/sites/default/files/2022-12/DISC_IA.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: F-002 (major) is resolved by the edit. The new second bullet states the indemnity as F for every loss of at least cV, which is wrong for a policy carrying more than cV (new minor finding), so the page is left in_review. No prose edited.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-19T03:42Z/0210
- date: 2026-12-19
- resolves: F-003
- status: resolved
- note: The bullet now reads 'For a loss of at least cV, the penalty is 0.' The indemnity clause is gone. The penalty is 0 for any loss of at least cV whether or not the policy is underinsured: when F < cV, aL is at least a times cV, which is F, so I = F = min(L, F); when F >= cV, a = 1 and I = min(L, F). Werner & Modlin ch.11 (PDF p.222) give e = 0 if cV <= L and list L < cV as a condition for any reduction. Checked in Python over 200,000 random policies and losses with L >= cV: no case with a nonzero penalty.

## [C-007] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T03:42Z/0210
- date: 2026-12-19
- status_set: verified
- confidence: high
- checks_run: Diff-only re-pass of the second penalty bullet against Werner & Modlin ch.11 PDF p.222 (e = 0 if cV <= L; reduction only when L < cV), read this session, with a Python sweep of min(L, F) - I over random F, V, c and L >= cV (0 violations). The rest of the penalty paragraph and example were checked earlier this session (F-002 resolution); unchanged text re-cites the sources of the earlier passes (C-005).
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), Thm 6.2 E(X+Y)=E(X)+E(Y), E(cX)=cE(X) (PDF p.239); Thms 6.7-6.8 V(cX)=c^2V(X), V(X+Y)=V(X)+V(Y) for independent (PDF p.267); Thm 6.9 V(Sn)=n sigma^2, V(An)=sigma^2/n (PDF p.268); Ex. 6.3.17 cov(X,Y)=E(XY)-E(X)E(Y), cov=0 if independent, converse not always true, V(X+Y)=V(X)+V(Y)+2cov (PDF p.289), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.11 coinsurance clause: notation I, L (loss after deductible), F, V, c, a, e; a=min(F/cV,1) (PDF p.221); I=L x F/(cV), I<=F, I<=L; e = L-I if L<=F, F-I if F<L<cV, 0 if cV<=L; 500,000 home insured 300,000 at 80%: 200,000 loss pays 150,000 (e 50,000), 350,000 loss pays 262,500 (e = F - I = 37,500) (PDF p.222), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; CAS DISC-IA course outline, 3.d Applying Coinsurance and other Insurance to Value Provisions; 3.e Applying Property Insurance Limits and Deductibles; 5.e Examining HO-3 Property Conditions (PDF pp.2-3), sha256:e9ce8e88d95d49d9154b6aac841f04fec43c68392171d59ca1fca10b058dd50b — https://www.casact.org/sites/default/files/2022-12/DISC_IA.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: F-003 resolved by the edit. No open findings remain.

## [C-008] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-28T18:36Z/da7f
- date: 2026-12-28
- status_set: verified
- confidence: high
- checks_run: Diff re-pass, then the whole page read once. Every worked number recomputed in code and agrees. Section under 'On other exams' compared with the January 2027 Exam P syllabus and Risk and Insurance (P-21-05): the property coinsurance clause is not in Exam P, and its last paragraph correctly contrasts it with the Exam P percentage. Apportionment ratio, indemnity and penalty cases read in Werner & Modlin pp.221-222, and the two penalty bullets tested by brute force over losses above and below F and cV. Mean and maximum payment read in Loss Data Analytics §3.4.3.
- sources_checked: SOA Probability Exam (Exam P) syllabus, January 2027, Topic 2 outcomes e and f: amount an insurance company pays given deductibles, coinsurance percentages, benefit limits and inflation; moments of the loss and payment random variables (PDF p.3); 'Risk and Insurance' concepts expected (PDF pp.1, 7), sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf; Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), Thm 6.2 E(X+Y)=E(X)+E(Y), E(cX)=cE(X) (PDF p.239); Thms 6.7-6.8 V(cX)=c^2V(X), V(X+Y)=V(X)+V(Y) for independent (PDF p.267); Thm 6.9 V(Sn)=n sigma^2, V(An)=sigma^2/n (PDF p.268); Ex. 6.3.17 cov(X,Y)=E(XY)-E(X)E(Y), cov=0 if independent, converse not always true, V(X+Y)=V(X)+V(Y)+2cov (PDF p.289), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.11 coinsurance clause: notation I, L (loss after deductible), F, V, c, a, e; a=min(F/cV,1) (PDF p.221); I=L x F/(cV), I<=F, I<=L; e = L-I if L<=F, F-I if F<L<cV, 0 if cV<=L; 500,000 home insured 300,000 at 80%: 200,000 loss pays 150,000 (e 50,000), 350,000 loss pays 262,500 (e = F - I = 37,500) (PDF p.222), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; CAS DISC-IA course outline, 3.d Applying Coinsurance and other Insurance to Value Provisions; 3.e Applying Property Insurance Limits and Deductibles; 5.e Examining HO-3 Property Conditions (PDF pp.2-3), sha256:e9ce8e88d95d49d9154b6aac841f04fec43c68392171d59ca1fca10b058dd50b — https://www.casact.org/sites/default/files/2022-12/DISC_IA.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: No open findings.
