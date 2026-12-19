---
target: Concepts/Benefit Limit.md
created: 2026-09-28
---

## [F-001] Payment-cap formula given without its condition; P-21-05 also applies a limit to covered costs before coinsurance
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- severity: major
- status: open
- locus: formula block and second bullet, lines 16-21
- claim: Y = min(alpha(X - d)+, u) where u = maximum benefit (benefit limit); Losses above d + u/alpha (for coinsurance alpha) result in the insurer paying exactly u
- evidence: P-21-05 §VI defines a benefit limit as an upper bound on how much the insurer will pay for any loss (PDF p.8), the page convention, and its car example caps the claim payment at 12,500 after the 500 deductible (PDF p.9). But the same section says there is more than one way to provide limits on benefits and gives a health policy that may pay healthcare costs up to 5000 and reimburse only 80% of these costs: if costs were 6000, the insurance would reimburse 4000, which is 80% of the lesser of 5000 and the actual cost (PDF pp.8-9). There the limit caps the covered loss and coinsurance applies after it. The page formula with u = 5000, alpha = 0.8, d = 0 gives min(0.8 x 6000, 5000) = 4800, not the 4000 the source gives, and its d + u/alpha = 6250 threshold is wrong for that policy (the cap binds at 5000). The page never states the order in which limit and coinsurance apply (Concepts/Policyholder.md does). With no coinsurance the two readings coincide, as in SOA sample Q50 (reimburses a loss up to a benefit limit of 10) and Q243 (subject to a benefit limit of 100).
- source_rank: 1
- proposed_action: State that the formula assumes the limit caps the insurer payment after coinsurance, and that a policy that caps the covered loss instead pays alpha times the capped amount (P-21-05 p.9); keep the d + u/alpha threshold tied to the payment-cap reading.
- applied: false
- fingerprint: e0f8da82ca56

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Definition (maximum the insurer pays) vs P-21-05 p.8 verbatim sense and SOA sample Q50 / Q243 usage. Formula Y = min(alpha (X-d)+, u) vs P-21-05 maximum-claim-payment example p.9 - correct for the page definition of u. d + u/alpha threshold: alpha (X - d) >= u iff X >= d + u/alpha - correct under the payment-cap reading. Example recomputed first: 600 - 100 = 500, min(500, 400) = 400, insured retains 200 = 100 + 100 - agrees. Links and embed resolve.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05, 2005), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf — §VI Benefit limits PDF pp.8-9; SOA Exam P Sample Solutions (Aug 2026 revision), Q50 (PDF pp.17-18), Q243 (PDF p.72), Q328 (PDF p.91), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; SOA Probability Exam syllabus, November 2026, objective "Calculate the amount that an insurance company pays to a policyholder for a claim given policy information, including deductibles, coinsurance percentages, and benefit limits, as well as other factors, such as inflation", PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Formula correct for its stated definition of u; one open major - the covered-loss-cap reading P-21-05 also uses is not acknowledged.

## [F-001/R] Payment-cap condition stated; cap-on-covered-loss form added
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-001
- status: resolved
- note: Bullets now say the formula caps the insurer payment (deductible, then coinsurance, then cap at u), as P-21-05 PDF p.8 defines a benefit limit (upper bound on how much the insurer will pay for any loss) and as SOA sample Q50 and Q243 apply it; that a policy may instead cap the covered loss before coinsurance, with P-21-05 PDF pp.8-9 health policy: 0.80 x min(6000, 5000) = 4000 vs payment-cap 4800; that the wording decides and the two agree with no coinsurance; and the d + u/alpha threshold is tied to the payment-cap reading.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Re-verified after resolving F-001: 0.8 x min(6000, 5000) = 4000 (P-21-05) and min(0.8 x 6000, 5000) = 4800; alpha(X - d) >= u iff X >= d + u/alpha. Example recomputed: 600 - 100 = 500, min(500, 400) = 400, insured keeps 100 + 100. Medium: original worked example.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05, 2005), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf — §VI Benefit limits: upper bound on how much the insurer will pay PDF p.8; more than one way to provide limits, health policy 80% of the lesser of 5000 and the cost PDF pp.8-9; SOA Exam P Sample Questions (Aug 2026 revision), Q50 (reimburses a loss up to a benefit limit of 10, PDF p.23) and Q243 (PDF pp.102-103), sha256:e47245963f7d2c1c4f8cc5ff1baf2090542d923ac47cbeb27d1f657ac51bf5f0 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; SOA Exam P Sample Solutions (Aug 2026 revision), Q50 (PDF pp.17-18), Q243 (PDF p.72), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; SOA Probability Exam syllabus, November 2026, objective "Calculate the amount that an insurance company pays to a policyholder for a claim given policy information, including deductibles, coinsurance percentages, and benefit limits, as well as other factors, such as inflation", PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T18:38Z/1db6
- date: 2026-10-30
- status_set: verified
- confidence: medium
- checks_run: w5 re-pass after writer additions (adds only). Re-derived E[(X^u)^k] = int_0^u x^k f + u^k P(X>u) by change of variables with r(x)=min(x,u)^k split at u (SIE 3.1); E[X^u] = int_0^u S from SIE 3.2 applied to X^u (tail S(x) for x<u, 0 after); Var by definition. Example recomputed: 180+240=420; 72,000+144,000=216,000; Var 39,600; survival check 600-180=420. Own numbers, not p-057/p-563's. Prior sources re-cited.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05, 2005), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf — §VI Benefit limits: upper bound on how much the insurer will pay PDF p.8; more than one way to provide limits, health policy 80% of the lesser of 5000 and the cost PDF pp.8-9; SOA Exam P Sample Questions (Aug 2026 revision), Q50 (reimburses a loss up to a benefit limit of 10, PDF p.23) and Q243 (PDF pp.102-103), sha256:e47245963f7d2c1c4f8cc5ff1baf2090542d923ac47cbeb27d1f657ac51bf5f0 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; SOA Exam P Sample Solutions (Aug 2026 revision), Q50 (PDF pp.17-18), Q243 (PDF p.72), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; SOA Probability Exam syllabus, November 2026, objective "Calculate the amount that an insurance company pays to a policyholder for a claim given policy information, including deductibles, coinsurance percentages, and benefit limits, as well as other factors, such as inflation", PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Definitions and Basic Properties, §3.1 Definitions and Basic Properties: change of variables theorem (discrete and continuous), additive property, mixed-distribution definition E(X) = sum_D x g(x) + int_C x h(x) dx, sha256:3228c869ff2a03804690236fc072d1cf7bd9b040855c67156791b50e7d3cfba9 — https://www.randomservices.org/random/expect/Properties.html; Additional Properties, §3.2 Additional Properties, Right Distribution Function: E(X) = int_0^inf P(X > x) dx for nonnegative X; E(N) = sum_{n>=0} P(N > n) for N in N, sha256:80150b157fee54ddfea427e726a32493121464235644d38eec5997fdd9ca7321 — https://www.randomservices.org/random/expect/Properties2.html

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-04T01:07Z/3baf
- date: 2026-11-04
- status_set: verified
- confidence: medium
- checks_run: diff only (b578a615): 'where' bullet moved from the formula line (d and alpha added, matching the formula); idea card read in P-21-05 §VI (upper bound; losses above a high limit are rare) and the page's verified moment formula; d/du of int_0^u S(x)dx = S(u) from Siegrist §3.2 tail form and FTC; traps — d=200, alpha=50%, u=1,000 gives 2,200 (vs 1,200 and 2,000) recomputed; uniform(0,1000) limit 600: 180 without the u*P(X>u) term vs 420 recomputed; P(Y=u)=P(X>d+u/alpha) follows the page's verified bullet; exam bullets consistency-checked against tagged questions p-962, p-350, p-131, p-961, p-an-002 and exam-5 cas5-2017f-006 (WC min/max indemnity as % of SAWW); Exam P syllabus Topic 2 e-f
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05), §VI Benefit limits: upper bound on how much the insurer will pay for any loss; losses in excess of 1 million are rare events (PDF p.8), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes e-f (PDF p.3), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Siegrist, §3.2 Additional Properties, Right Distribution Function: E(X) = int_0^inf P(X > x) dx for nonnegative X, sha256:80150b157fee54ddfea427e726a32493121464235644d38eec5997fdd9ca7321 — https://www.randomservices.org/random/expect/Properties2.html
- note: Diff-only re-pass after the concept-page restructure; no findings.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-04T04:24Z/40e5
- date: 2026-11-04
- status_set: verified
- confidence: medium
- checks_run: diff only (wording pass, 94c30f2a): idea card's new opening (large losses rare but can cost the insurer far more than the typical loss) read in P-21-05 §VI p.8 (losses in excess of 1 million are rare events; a limit lessens the risk assumed and keeps payments within the insurer's financial capacity) and its car example (15,000 loss at 0.02 vs expected payment 650, p.8); new bullet 'raising the limit by a dollar increases the expected payment only by the probability the payment reaches the limit' moved from the old card, d/du int_0^u S = S(u) (Siegrist §3.2 tail form); P-21-05 health example 0.8 x min(6000,5000) = 4000 vs 4800 unchanged; 'two orders give the same payment' = 'agree'; d + u/alpha = 2,200 trap and moment split unchanged
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05), §VI Benefit limits: upper bound on how much the insurer will pay for any loss; losses in excess of 1 million are rare events (PDF p.8), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes e-f (PDF p.3), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Siegrist, §3.2 Additional Properties, Right Distribution Function: E(X) = int_0^inf P(X > x) dx for nonnegative X, sha256:80150b157fee54ddfea427e726a32493121464235644d38eec5997fdd9ca7321 — https://www.randomservices.org/random/expect/Properties2.html
- note: Wording pass: the new opening is supported by P-21-05 p.8. No findings.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:02Z/0389
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: Recomputed in python before comparing (scipy quad / closed forms): uniform(0,1000) limit 600: P(Y=600) = 0.4; E[X^600] = 180 + 240 = 420; second moment 72,000 + 144,000 = 216,000, Var 39,600; LEV table 180/320/420/480/500 and increments 140/100/60/20; layer 200-600: 420 - 180 = 240; d=200, alpha=0.5, u=1000 -> 2,200; P-21-05 health 0.8 x min(6000,5000) = 4000 vs min(4800,5000) = 4800. Try-its: 1000(1 - e^-2) = 864.66, e^-2 = 0.1353; discrete 600 (700 unlimited, removes 100); uniform(0,4000): E[X^2200] = 1595, E[X^200] = 195, 0.5 x 1400 = 700 (direct integration also 700), P(X>2200) = 0.45. All agree. Definitions/formulas vs P-21-05 pp.8-9 and LDA §3.4.2-3.4.3; SOA Q50/Q243 wording (2026-05 questions PDF). Exam 5 bullets vs W&M pp.113-114 (WC min/max weekly indemnity as % of SAWW) and pp.129-130 (limits dampen severity trend). Links resolve.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05), §VI Benefit limits: upper bound on how much the insurer will pay for any loss; losses in excess of 1 million are rare (PDF p.8); health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF p.9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.2 X^u right censored, Pr(Y = u) = 1 - F(u), E[(X^u)^k] = int_0^u x^k f + u^k(1 - F(u)) = int_0^u k x^(k-1) S(x) dx; §3.4.3 coinsurance with limit, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.4 workers compensation minimum and maximum indemnity benefit as % of SAWW PDF pp.113-114; Ch.6 Leveraged Effect of Limits on Severity Trend, 10% dampened to 3.5% PDF pp.129-130, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; SOA Exam P Sample Questions (2026-05 edition), Q50 (benefit limit of 10, PDF p.23), Q243 (benefit subject to a limit of 100, PDF p.102), sha256:24980e6de9cc0a68f13ac33b0ab4b18ad8ebb54d42d1afe08eed8bebb212cf06 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome on deductibles, coinsurance, benefit limits, PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; SOA, Tables for Exam C (Fall 2009), A.3.3.1 exponential E[X^x] PDF p.11, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf
- note: Full re-pass of the rewritten page; no findings.

## [F-002] 'With no coinsurance the two orders give the same payment' fails when there is a deductible
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-11-06T18:02Z/0389
- date: 2026-11-06
- severity: minor
- status: open
- locus: With a deductible and coinsurance, last paragraph, closing sentence
- claim: With no coinsurance the two orders give the same payment.
- evidence: Loss Data Analytics Ch.3 §3.4.3 (ChapSeverity.html, sha256:263021bf...) defines the covered-loss cap as a maximum covered loss u on the ground-up loss: Y^L = alpha[(X^u) - (X^d)], maximum payment alpha(u - d). With alpha = 1 and a deductible this differs from the page's payment cap min((X - d)+, u): d = 500, u = 10,000, X = 20,000 gives 9,500 vs 10,000 (recomputed). P-21-05's health example (PDF p.9), the only illustration the paragraph cites, has no deductible, so it supports equality only when d = 0. The sentence holds only under the reading where the cap applies to the excess over the deductible, which the paragraph does not state. Reported by the main session from the same claim found false on Policy Information.
- source_rank: 3
- proposed_action: Delete the sentence (done). Optionally an author restates it as 'With no coinsurance and no deductible, ...'. The trap 'A cap on the covered loss pays at most alpha u' assumes the cap is on the excess over the deductible; under LDA's maximum-covered-loss convention the most is alpha(u - d). An author may want to say which convention the page means.
- applied: true
- fingerprint: 2ec256745a06

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-11-06T18:02Z/0389
- date: 2026-11-06
- resolves: F-002
- status: resolved
- note: Deleted 'With no coinsurance the two orders give the same payment.' The sentence is false when there is a deductible under LDA's maximum-covered-loss convention (9,500 vs 10,000). No replacement prose written. The trap bullet on alpha u is left in place, with the convention question noted in F-002's proposed_action.

## [C-007] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:02Z/0389
- date: 2026-11-06
- status_set: verified
- confidence: medium
- checks_run: Diff-only re-pass after deleting one sentence (F-002). Recomputed d=500, u=10,000, X=20,000: min(X,u) - d = 9,500 vs min(X - d, u) = 10,000, which agrees with LDA §3.4.3 (max payment alpha(u - d)). The rest of the page is unchanged from this run's earlier verified pass, with the same sources and recomputations.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05), §VI Benefit limits: upper bound on how much the insurer will pay for any loss; losses in excess of 1 million are rare (PDF p.8); health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF p.9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.2 X^u right censored, Pr(Y = u) = 1 - F(u), E[(X^u)^k] = int_0^u x^k f + u^k(1 - F(u)) = int_0^u k x^(k-1) S(x) dx; §3.4.3 coinsurance with limit, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.4 workers compensation minimum and maximum indemnity benefit as % of SAWW PDF pp.113-114; Ch.6 Leveraged Effect of Limits on Severity Trend, 10% dampened to 3.5% PDF pp.129-130, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; SOA Exam P Sample Questions (2026-05 edition), Q50 (benefit limit of 10, PDF p.23), Q243 (benefit subject to a limit of 100, PDF p.102), sha256:24980e6de9cc0a68f13ac33b0ab4b18ad8ebb54d42d1afe08eed8bebb212cf06 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome on deductibles, coinsurance, benefit limits, PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; SOA, Tables for Exam C (Fall 2009), A.3.3.1 exponential E[X^x] PDF p.11, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf
- note: Verified. Medium because the 'covered loss' cap in the paragraph and the trap is still not tied to a convention (see F-002's proposed_action); every remaining statement holds under the page's own reading.

## [C-008] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T03:01Z/d311
- date: 2026-12-19
- status_set: verified
- confidence: high
- checks_run: Full re-check of the rewritten page. Recomputed before reading: 900 vs limit 600 -> 600 and 300; uniform(0,1000), u=600: P(Y=600)=0.4; E[X^600]=180+240=420; second moment 72,000+144,000=216,000; variance 39,600; uniform(0,4000), d=200, alpha=0.5, u=1,000: cap at 2,200, E[X^2200]=1,595, E[X^200]=195, expected payment 700 (direct integration also 700); trap 2,200 not 1,200. Definition (P-21-05 p.8; SOA sample Q50 'benefit limit of 10'); point mass, LEV and k-th moment formulas (LDA §3.4.2); payment cap with deductible and coinsurance equals LDA §3.4.3 with maximum covered loss d+u/alpha. Links resolve; $$ balanced. Exam P sample questions and solutions were re-issued in 2026-05 files whose sha256 differs from earlier log entries; this pass cites the copy read today.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; SOA Exam P Sample Questions (2026-05 file, re-issued; sha256 differs from earlier log entries), Q50 'reimburses a loss up to a benefit limit of 10' (PDF p.23); deductible of 20, 100% of costs between 20 and 120, 50% above 120 (PDF p.40), sha256:91e8823b1b5b9ba903af0802641e2e58f3be315b24d41f218b39dc6f7e41bbe1 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; SOA, Tables for Exam C (Fall 2009), A.3.3.1 exponential E[X^x]=theta(1-e^{-x/theta}) (PDF p.11), sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf
- note: Full re-check after the rewrite; no findings.
