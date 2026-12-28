---
target: Concepts/Payment Random Variable.md
created: 2026-09-28
---

## [F-001] Payment formula fixes limit-before-coinsurance order without saying so
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- severity: major
- status: open
- locus: formula block, line 16
- claim: Y = alpha min((X-d)_+, u), where d = deductible, u = benefit limit, alpha = coinsurance
- evidence: P-21-05 PDF p.8 defines: A benefit limit sets an upper bound on how much the insurer will pay for any loss. SOA Exam P sample Q50 (reimburses a loss up to a benefit limit of 10; solution PDF p.17 pays min(Y,10), E = 1.9) and Q243 (benefit 50 max(X,Y) subject to a benefit limit of 100) apply the limit as a cap on the payment itself. Under the page formula the maximum payment is alpha u, not u: in the page example (d=200, alpha=0.75, u=900, X=1500) the page gets 0.75 x 900 = 675, whereas a cap on the insurer payment gives min(0.75 x 1300, 900) = 900. P-21-05 PDF p.9 does illustrate the page order (a policy paying health costs up to 5000 at 80% reimburses 4000 on 6000 of costs, 80% of the lesser of 5000 and the actual cost), so the formula is right for that policy wording; the missing condition is that the limit applies to the amount above the deductible before coinsurance, and the page gives no form for a limit that caps the payment.
- source_rank: 1
- proposed_action: State the order the formula assumes (limit on the amount above the deductible, then coinsurance, maximum payment alpha u) and add the cap-on-payment form Y = min(alpha (X-d)_+, u), noting that the policy wording decides. Author wording; not auto-fixed.
- applied: false
- fingerprint: fa738b4a96be

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- status_set: verified
- confidence: low
- checks_run: Definition against P-21-05 §VI (PDF pp.7-9) and SOA sample solution Q216 (the payment random variable is 1000(X-2) if positive); formula Y = alpha min((X-d)_+, u) matches the P-21-05 p.9 illustration (80% of the lesser of 5000 and cost) and the p.9 deductible 500 / maximum claim payment 12,500 example, but omits the order condition (F-001); point mass at 0 when X<=d against P-21-05 p.8 claim payment distribution (0 with probability 0.90); example recomputed before reading the answer: 0.75 x min(1300, 900) = 675, insured share 1500 - 675 = 825 = 200 + 400 + 225, agrees; 4 wiki-links and 1 embed resolve
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05, 2005), §III theorem on S_n (PDF pp.4-5), §VI Deductibles (PDF p.7) and Benefit Limits (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; SOA Exam P Sample Solutions (Aug 2026 revision), Q50 (PDF p.17), Q216, Q243, sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; SOA Exam P Sample Questions (Aug 2026 revision), Q50 and Q243 wording, sha256:e47245963f7d2c1c4f8cc5ff1baf2090542d923ac47cbeb27d1f657ac51bf5f0 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; SOA, Probability Exam (Exam P) Syllabus, November 2026, Topic 2 outcomes e-f (PDF p.3) and Topic 3 outcome i (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Confidence lowered: open major F-001 bears on the main formula (convention-dependent order of benefit limit and coinsurance).

## [F-001/R] Order stated; payment-cap form added
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-001
- status: resolved
- note: The formula is now labelled limit on the covered amount (maximum payment alpha u, the order of P-21-05 PDF p.9 health policy: 80% of the lesser of 5000 and the cost), and the payment-cap form Y = min(alpha (X-d)+, u) is added for a limit that caps the insurer payment (P-21-05 PDF p.8 definition; SOA Q50, Q243), with the policy wording deciding and the two agreeing with no coinsurance. The example gains the payment-cap result min(975, 900) = 900.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Re-verified after resolving F-001: both forms checked against P-21-05 (d = 0: 0.8 x min(6000, 5000) = 4000). Example recomputed: 1500 - 200 = 1300; min(1300, 900) = 900; 0.75 x 900 = 675; insured 200 + 400 + 225 = 825 = 1500 - 675; payment cap min(0.75 x 1300, 900) = min(975, 900) = 900. Medium: original worked example.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05, 2005), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf — §VI Deductibles PDF p.7; Benefit limits: upper bound on insurer payment PDF p.8, health policy 80% of the lesser of 5000 and the cost PDF p.9; SOA Exam P Sample Questions (Aug 2026 revision), Q50 (PDF p.23) and Q243 (PDF pp.102-103) wording, sha256:e47245963f7d2c1c4f8cc5ff1baf2090542d923ac47cbeb27d1f657ac51bf5f0 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; SOA Exam P Sample Solutions (Aug 2026 revision), Q50 (PDF pp.17-18), Q243 (PDF p.72), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; SOA Probability Exam syllabus, November 2026, objective "Calculate the amount that an insurance company pays to a policyholder for a claim given policy information, including deductibles, coinsurance percentages, and benefit limits, as well as other factors, such as inflation", PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T18:38Z/1db6
- date: 2026-10-30
- status_set: verified
- confidence: medium
- checks_run: w5 re-pass after writer addition (one bullet + formula, adds only). P-21-05 p.13 prints Y = max(0, X-5) with the no-payment case; P(Y=0)=P(X<=d)=F_X(d); for t>=0 max(X-d,0)<=t iff X<=d+t so F_Y(t)=F_X(d+t) (PN 4.1.3 CDF method); a CDF with a jump plus continuous part is mixed (PN 4.3.1). Note: the mass is positive only when F_X(d)>0, which the page's existing bullet already assumes. Not p-448's numbers. Links [[Transformations of Random Variables]], [[Mixture Distribution]] resolve. Prior sources re-cited.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05, 2005), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf — §VI Deductibles PDF p.7; Benefit limits: upper bound on insurer payment PDF p.8, health policy 80% of the lesser of 5000 and the cost PDF p.9; SOA Exam P Sample Questions (Aug 2026 revision), Q50 (PDF p.23) and Q243 (PDF pp.102-103) wording, sha256:e47245963f7d2c1c4f8cc5ff1baf2090542d923ac47cbeb27d1f657ac51bf5f0 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; SOA Exam P Sample Solutions (Aug 2026 revision), Q50 (PDF pp.17-18), Q243 (PDF p.72), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; SOA Probability Exam syllabus, November 2026, objective "Calculate the amount that an insurance company pays to a policyholder for a claim given policy information, including deductibles, coinsurance percentages, and benefit limits, as well as other factors, such as inflation", PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; RISK AND INSURANCE, Anderson & Brown, Risk and Insurance (SOA P-21-05), §VI Deductibles (PDF p.7): insurer pays the loss in excess of the deductible; §VIII (PDF p.13): Y = max(0, X - 5), charges below the deductible pay nothing, sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Functions of Continuous Random Variables | PDF | CDF, §4.1.3 Functions of Continuous Random Variables: CDF method F_Y(y) = P(Y <= y) rewritten as an event on X, sha256:835de7fe604e1ea63a96adfd2249b2233249f90fd70dd314ea3bdfa0371d9979 — https://www.probabilitycourse.com/chapter4/4_1_3_functions_continuous_var.php; Mixed Random Variables | Examples, §4.3.1 Mixed Random Variables: jump amount = P(Y = y); int c(y) dy + sum P(Y = y_k) = 1; EY = int y c(y) dy + sum y_k P(Y = y_k), sha256:3fc8d9207e5b1f961e1bc6b3a00414064dc3326a37c9b30c8c8a105c33312fc6 — https://www.probabilitycourse.com/chapter4/4_3_1_mixed.php

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:02Z/0389
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: Recomputed in python before comparing (scipy quad / closed forms): uniform(0,1000), d=200, alpha=0.8, u=400: rows 0/200/400/400; cap at 700; F_Y(0) = 0.2, F_Y(100) = F_X(325) = 0.325, jump 0.3 at 400; E[X^700] = 455, E[X^200] = 180, E[Y] = 0.8 x 275 = 220; E[Y^2] = 74,666.67 (direct integration), Var 26,266.67; per payment 275, F_{Y^P}(y) = y/640, P(Y^P = 400) = 0.375. Try-its: 0.75 x 900 = 675 (insured 200 + 400 + 225 = 825), min(975, 900) = 900; discrete 580; P(Y^P > 400) = e^-0.5 = 0.6065. All agree. Formulas vs LDA §3.4.1-3.4.3 (per-payment CDF and the alpha-scaled limited-loss form; LDA's u is a cap on the covered loss, the page's second form) and P-21-05 pp.7-9 (both orders). SOA Q50/Q243 apply the limit to the benefit. Links resolve.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05), §VI Deductibles PDF p.7; Benefit limits: upper bound on insurer payment PDF p.8; health policy 80% of the lesser of 5000 and cost PDF p.9, sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 Y^L, Y^P, F_{Y^P}(y) = [F(y + d) - F(d)]/[1 - F(d)], E(Y^P) = E(Y^L)/(1 - F(d)); §3.4.2 Pr(Y = u) = 1 - F(u); §3.4.3 alpha[(X^u) - (X^d)] with u the maximum covered loss, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; SOA Exam P Sample Questions (2026-05 edition), Q50 (PDF p.23) and Q243 (PDF p.102) limit applied to the benefit, sha256:24980e6de9cc0a68f13ac33b0ab4b18ad8ebb54d42d1afe08eed8bebb212cf06 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome on deductibles, coinsurance, benefit limits, PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Full re-pass of the rewritten page; no findings.

## [F-002] 'Covered loss' names a limit on the excess here and a limit on the whole loss elsewhere
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-19T03:01Z/d311
- date: 2026-12-19
- severity: minor
- status: open
- locus: ## A limit on the covered loss, first sentence and formula
- claim: Some policies cap the covered loss and then apply the coinsurance percentage. The payment is then $Y = \alpha\,\min\!\bigl((X - d)_+,\ u\bigr)$
- evidence: Loss Data Analytics, Ch.3 §3.4.3, calls u the maximum covered loss and applies it to the whole loss: Y = alpha[(X ^ u) - (X ^ d)], paying at most alpha(u - d); its exercise names u - d the policy limit ('maximum covered loss of 25 (policy limit 20)', deductible 5). This page's u is applied to the excess over the deductible, which is that policy limit. Policy Information's section with the same heading uses alpha(min(X, u) - d)+, the whole-loss reading. On this page's example (deductible 200, 75%, limit 900, loss 1,500) the two readings pay 675 and 525 (recomputed), so a reader moving between the pages meets two answers under one name.
- source_rank: 3
- proposed_action: Say that u here limits the part of the loss above the deductible (LDA's policy limit), or use the same convention as Policy Information.
- applied: false
- fingerprint: e8c3686c1004

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T03:01Z/d311
- date: 2026-12-19
- status_set: verified
- confidence: medium
- checks_run: Full re-check of the rewritten page. Recomputed before reading: d=200, 80%, cap 400: losses 150/450/900 -> 0/200/400; uniform(0,1000): P(Y=0)=0.2, F_Y(100)=F_X(325)=0.325, cap at 700, P(Y=400)=0.3; E[X^700]=455, E[X^200]=180, E[Y]=0.8x275=220 (direct integration 220); exponential mean 1,000, d=200, 80%: P(Y^P>400)=e^-0.5=0.6065; 1,500 loss, d=200, 75%, limit 900: 675 vs 900. Payment CDF, point masses, per loss and per payment (LDA §3.4.1-3.4.2); alpha[(X^u)-(X^d)] with u=d+u'/alpha (LDA §3.4.3); memoryless (Siegrist); limit order set by wording (P-21-05 pp.8-9 health example; SOA Q50 limit on the benefit). Links resolve. Exam P sample questions and solutions were re-issued in 2026-05 files whose sha256 differs from earlier log entries; this pass cites the copy read today.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 14.2 The Exponential Distribution: memoryless property, sha256:db0eebaa01377dfc5e07ca838f9ae6c3b06b9653e6d10032de301cb07c4aad63 — https://www.randomservices.org/random/poisson/Exponential.html; SOA Exam P Sample Questions (2026-05 file, re-issued; sha256 differs from earlier log entries), Q50 'reimburses a loss up to a benefit limit of 10' (PDF p.23); deductible of 20, 100% of costs between 20 and 120, 50% above 120 (PDF p.40), sha256:91e8823b1b5b9ba903af0802641e2e58f3be315b24d41f218b39dc6f7e41bbe1 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; SOA Exam FAM syllabus, October 2026, loss elimination ratio and the effect of inflation (PDF p.2); Topic 10 future loss random variables, equivalence principle, policy values (PDF p.7), sha256:90172025d8bd9d69e18e974fdee447963e54258e5f0e419aa3ef5b7d3e55a00e — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-10-fam-syllabus.pdf
- note: Verified, medium: every formula and number checks under the page's own definitions, with one minor finding on the name of the covered-loss limit, which Policy Information uses for a different formula.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-19T03:57Z/04cb
- date: 2026-12-19
- resolves: F-002
- status: resolved
- note: The first sentence now says the policy caps the part of the loss above the deductible at u, then applies coinsurance, which is Loss Data Analytics §3.4.3's policy limit: alpha[(X ^ u') - (X ^ d)] with maximum covered loss u' = d + u equals alpha min((X - d)+, u). Recomputed on the page's example (d = 200, 75%, limit 900, loss 1,500): 675 both ways; capping the payment gives 900. The heading and the example still call this cap 'the covered loss'; that is recorded as a separate nit.

## [F-003] Heading and example still call the cap on the excess 'the covered loss'
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-19T03:57Z/04cb
- date: 2026-12-19
- severity: nit
- status: open
- locus: ## A limit on the covered loss, heading and the example's question and second answer bullet
- claim: A limit on the covered loss ... if the limit caps the covered loss ... Capping the covered loss: min(1300, 900) = 900, then 0.75 x 900 = 675.
- evidence: The section's first sentence now says the limit u caps the part of the loss above the deductible. Loss Data Analytics §3.4.3 calls the cap on the whole loss the maximum covered loss and the cap on the excess the policy limit (its exercise: 'maximum covered loss of 25 (policy limit 20)' with deductible 5). On this example the maximum covered loss in that sense is 1,100, not 900. Policy Information's section with the same heading caps the whole loss: 0.75(min(1500, 900) - 200) = 525 against this page's 675 (recomputed).
- source_rank: 3
- proposed_action: Rename the heading and the example's 'covered loss' to the limit on the amount above the deductible (LDA's policy limit), so the name matches the first sentence. Needs a writer.
- applied: false
- fingerprint: 03a576a6488b

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T03:57Z/04cb
- date: 2026-12-19
- status_set: verified
- confidence: medium
- checks_run: diff-only pass on commit 79b577e15; prior log read in full; unchanged text re-cites the latest pass's sources (C-entry of 2026-12-19), changed text checked against sources re-read this session from the cache (same sha256). First sentence reworded; formula unchanged; LDA §3.4.3 re-read: alpha[(X^u)-(X^d)] with u the maximum covered loss equals alpha min((X-d)+, u-d); example recomputed (675, 900, and 525 under the whole-loss reading). One nit opened: heading and example still say 'covered loss'.
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 14.2 The Exponential Distribution: memoryless property, sha256:db0eebaa01377dfc5e07ca838f9ae6c3b06b9653e6d10032de301cb07c4aad63 — https://www.randomservices.org/random/poisson/Exponential.html; SOA Exam P Sample Questions (2026-05 file, re-issued; sha256 differs from earlier log entries), Q50 'reimburses a loss up to a benefit limit of 10' (PDF p.23); deductible of 20, 100% of costs between 20 and 120, 50% above 120 (PDF p.40), sha256:91e8823b1b5b9ba903af0802641e2e58f3be315b24d41f218b39dc6f7e41bbe1 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; SOA Exam FAM syllabus, October 2026, loss elimination ratio and the effect of inflation (PDF p.2); Topic 10 future loss random variables, equivalence principle, policy values (PDF p.7), sha256:90172025d8bd9d69e18e974fdee447963e54258e5f0e419aa3ef5b7d3e55a00e — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-10-fam-syllabus.pdf
- note: Medium because a nit on the name of the limit is open.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-19T03:59Z/54a8
- date: 2026-12-19
- resolves: F-003
- status: resolved
- note: The heading is now 'A limit on the excess over the deductible', the example asks what it pays 'if the limit caps the excess over the deductible', and the answer line reads 'Capping the excess: min(1300, 900) = 900, then 0.75 x 900 = 675'. The name now matches the first sentence and Loss Data Analytics §3.4.3 (re-read this session): u - d, the cap on the amount above the deductible, is the policy limit, and alpha(u - d) the most paid; 'maximum covered loss' is kept for the cap on the whole loss. Recomputed: 0.75 x min(1300, 900) = 675; capping the payment, min(975, 900) = 900. 'Covered loss' no longer appears in the page body, and no page links to the old heading's anchor.

## [C-007] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T03:59Z/54a8
- date: 2026-12-19
- status_set: verified
- confidence: high
- checks_run: diff-only pass on commit 3c4e25fa1 (three lines: heading, example question, second answer bullet); prior log read in full; Loss Data Analytics §3.4.3 re-read from the cache (same sha256) for the policy-limit and maximum-covered-loss names; example recomputed in python (675, 900); grep finds no inbound link to the old heading anchor and no 'covered loss' left in the body. Unchanged text re-cites the sources of the latest pass (2026-12-19).
- sources_checked: Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 14.2 The Exponential Distribution: memoryless property, sha256:db0eebaa01377dfc5e07ca838f9ae6c3b06b9653e6d10032de301cb07c4aad63 — https://www.randomservices.org/random/poisson/Exponential.html; SOA Exam P Sample Questions (2026-05 file, re-issued; sha256 differs from earlier log entries), Q50 'reimburses a loss up to a benefit limit of 10' (PDF p.23); deductible of 20, 100% of costs between 20 and 120, 50% above 120 (PDF p.40), sha256:91e8823b1b5b9ba903af0802641e2e58f3be315b24d41f218b39dc6f7e41bbe1 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; SOA Exam FAM syllabus, October 2026, loss elimination ratio and the effect of inflation (PDF p.2); Topic 10 future loss random variables, equivalence principle, policy values (PDF p.7), sha256:90172025d8bd9d69e18e974fdee447963e54258e5f0e419aa3ef5b7d3e55a00e — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-10-fam-syllabus.pdf
- note: No open findings.

## [C-008] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-28T18:36Z/da7f
- date: 2026-12-28
- status_set: verified
- confidence: high
- checks_run: Diff re-pass, then the whole page read once. Every worked number recomputed in code and agrees. Section under 'On other exams' compared with the January 2027 Exam P syllabus and Risk and Insurance (P-21-05): present values of life benefits are FAM Topic 9, not Exam P. The new motivation card: 900 less 200 is 700 and 150 pays nothing (P-21-05 p.7 states the same rule with a 500 deductible); premiums must cover projected claim payments (P-21-05 p.2). CDF, point masses and per-payment variable read in Loss Data Analytics §§3.4.1-3.4.3; memoryless property in Siegrist. 'As the deductible's is above' still points to the point mass at 0 in the distribution section.
- sources_checked: SOA Probability Exam (Exam P) syllabus, January 2027, Topic 2 outcomes e and f: amount an insurance company pays given deductibles, coinsurance percentages, benefit limits and inflation; moments of the loss and payment random variables (PDF p.3); 'Risk and Insurance' concepts expected (PDF pp.1, 7), sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf; Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf; Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 14.2 The Exponential Distribution: memoryless property, sha256:db0eebaa01377dfc5e07ca838f9ae6c3b06b9653e6d10032de301cb07c4aad63 — https://www.randomservices.org/random/poisson/Exponential.html; SOA Exam P Sample Questions (2026-05 file, re-issued; sha256 differs from earlier log entries), Q50 'reimburses a loss up to a benefit limit of 10' (PDF p.23); deductible of 20, 100% of costs between 20 and 120, 50% above 120 (PDF p.40), sha256:91e8823b1b5b9ba903af0802641e2e58f3be315b24d41f218b39dc6f7e41bbe1 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; SOA Exam FAM syllabus, October 2026, loss elimination ratio and the effect of inflation (PDF p.2); Topic 10 future loss random variables, equivalence principle, policy values (PDF p.7), sha256:90172025d8bd9d69e18e974fdee447963e54258e5f0e419aa3ef5b7d3e55a00e — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-10-fam-syllabus.pdf
- note: No open findings. The sample-question citation is carried from the 2026-12-19 check.
