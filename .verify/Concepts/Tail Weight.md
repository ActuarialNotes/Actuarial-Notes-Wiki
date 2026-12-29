---
target: Concepts/Tail Weight.md
created: 2026-10-05
---

## [F-001] Mean-excess generalisation not supported by the sources read
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- severity: minor
- status: open
- locus: bullet 'Mean excess loss'
- claim: e(d) is 'increasing for distributions with tails heavier than the exponential'.
- evidence: The two specific cases are supported: the exponential's constant e(d) (Loss Data Analytics ch.3 ChapSeverity.html §3.4.1 Policy Deductibles example: if X is exponential with mean 1000 the excess-loss variable Y^P is exponential with the same mean, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732) and the Pareto's linear e(d) (LDA ch.10 ChapPortMgt.html Example 10.3.9, TVaR = pi_q + (pi_q + theta)/(alpha - 1), with eq. 10.7 TVaR = pi_q + e(pi_q), sha256:0dcbdf4bb875807b9db33d06cff8a94770a74a940f660a89de13116ee829ed13). The general statement that every distribution with a heavier tail than the exponential has an increasing e(d) is in none of the sources read: LDA §10.2 classifies tails by moments and by the limiting ratio only, and Tse §2.4 (the syllabus reading on tail properties) is not freely available. As written it is a universal implication from 'heavier tail' to 'increasing e(d)', which needs a citation.
- source_rank: 3
- proposed_action: Cite Tse §2.4 (or another ranked source) for the statement, or restate it in the form the source gives.
- applied: false
- fingerprint: 4b8459a0c431

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: Both examples recomputed in python before comparing: (2/12)^3 = 0.0046296, e^-10 = 4.540e-5, ratio 101.97; h(d) = 3/(d + 2,000) = 0.0015/0.0010/0.00025 and e(d) = (d + 2,000)/2 = 1,000/1,500/6,000 at d = 0/1,000/10,000. Limiting ratio, moments, hazard-rate and Pareto/exponential mean-excess claims checked against LDA; E[(X-R)+] = S(R)e(R) follows from LDA eq. 10.7. One unsourced generalisation (finding). Links resolve; LaTeX balanced.
- sources_checked: Loss Data Analytics (Frees et al., open textbook), ch.10 §10.2.1 classification by moments (gamma and Weibull have all positive moments, light; Pareto heavier as alpha falls; lognormal has every moment but no MGF, so the methods can disagree), §10.2.2 Definition 10.2 limiting ratio (infinity heavier, constant proportionally equivalent, 0 lighter) and the density form by L'Hopital's rule, Pareto heavier than Weibull and gamma; eq. 10.7 and Example 10.3.9 (Pareto e(pi_q) = (pi_q + theta)/(alpha - 1)), sha256:0dcbdf4bb875807b9db33d06cff8a94770a74a940f660a89de13116ee829ed13 — https://openacttexts.github.io/Loss-Data-Analytics/ChapPortMgt.html; Loss Data Analytics, ch.3 §3.2.2 Pareto: f, F, E[X^k] exists iff alpha > k, hazard decreasing (heavy-tail indication); §3.2.3 Weibull: hazard decreasing for shape < 1, constant at 1, increasing for shape > 1; §3.4.1 Policy Deductibles example: excess loss of an exponential is exponential with the same mean, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), reading list PDF p.6: Tse §2.4, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, printed contents PDF pp.10-13: §2.4 'Tail properties of claim severity' (contents only; body not freely available), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Bullet 'Mean excess loss' restated in the form the sources give: the unsupported generalisation ('increasing for distributions with tails heavier than the exponential', and 'the benchmark from the other side') is deleted. It now says e(d) is constant for the exponential (by memorylessness the excess over any d is exponential with the same mean: Loss Data Analytics ch.3 §3.4.1 deductible example, ChapSeverity.html sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732) and rises linearly for the Pareto, e(d) = (d + theta)/(alpha - 1) when alpha > 1 (LDA ch.10 eq. 10.7 TVaR = pi_q + e(pi_q) with Example 10.3.9 TVaR = pi_q + (pi_q + theta)/(alpha - 1); E[X] finite iff alpha > 1, ch.3 §3.2.2; ChapPortMgt.html sha256:0dcbdf4bb875807b9db33d06cff8a94770a74a940f660a89de13116ee829ed13). Both pages re-fetched this session with unchanged hashes. Tse §2.4 still not reachable.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: Re-read the edited bullet and the whole page. Mean-excess statements re-checked against LDA §3.4.1 (exponential) and eq. 10.7 + Example 10.3.9 (Pareto), alpha > 1 against §3.2.2; limiting ratio, density form, moment classification, lognormal/MGF caveat and hazard-rate claims re-checked against LDA ch.10 §10.2 and ch.3 §§3.2.2-3.2.3 (both fetched this session, hashes unchanged). Both examples recomputed in python: (2/12)^3 = 0.0046296, e^-10 = 4.540e-5, ratio 101.97 (about 100 times); h(d) = 3/(d + 2,000) = 0.0015/0.0010/0.00025, e(d) = (d + 2,000)/2 = 1,000/1,500/6,000. Links resolve.
- sources_checked: Frees et al., Loss Data Analytics (open text), ch.10: §10.2.1 Definition 10.1 classification by moments (Examples 10.2.1-10.2.3: gamma and Weibull light, Pareto k* = alpha, heavier as alpha falls; lognormal has all moments but no MGF, so methods can disagree), §10.2.2 Definition 10.2 limiting ratio (infinity heavier, constant proportionally equivalent, 0 lighter) and density form by L'Hopital's rule, Pareto heavier than Weibull and gamma; eq. 10.7 TVaR = pi_q + e_X(pi_q) = pi_q + (E[X] - E[X ^ pi_q])/(1 - q); Example 10.3.9 Pareto TVaR = pi_q + (pi_q + theta)/(alpha - 1), sha256:0dcbdf4bb875807b9db33d06cff8a94770a74a940f660a89de13116ee829ed13 — https://openacttexts.github.io/Loss-Data-Analytics/ChapPortMgt.html; Frees et al., Loss Data Analytics (open text), ch.3: §3.2.2 Pareto (k-th moment exists iff alpha > k; hazard decreasing, an indication of a heavy tail); §3.2.3 Weibull (hazard decreasing for shape < 1, constant at 1, increasing for > 1); §3.4.1 deductible example (excess loss of an exponential with mean 1000 is exponential with the same mean, by memorylessness), sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), reading list PDF p.6: Tse §2.4 assigned, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Tse, Nonlife Actuarial Models (Cambridge UP, 2009), publisher preview, printed Contents (PDF p.10): §2.4 Tail properties of claim severity (contents only), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf
- note: Resolve run: F-001 closed. Medium, not high: the assigned reading Tse §2.4 is not freely available; claims rest on Loss Data Analytics (rank 3). No open findings.

## [F-002] MGF-existence bullet rested on Wikipedia and presented one heavy-tail definition as the definition
- entry_type: finding
- author: agent:validate-v1
- run_id: g8-masi-check-A1-2026-10-30
- date: 2026-10-30
- severity: minor
- status: open
- locus: Existence of the moment generating function bullet
- claim: An exponentially decaying tail overpowers e^{tx}, 'which is why' the gamma has an MGF; MGF infinite for every t>0 is 'the definition of a heavy-tailed distribution'.
- evidence: Loss Data Analytics ch.10 §10.2 (the page's prior verified source) defines heavy tails by moments, calls the MGF existence 'arguably the most popular method', and notes the lognormal has all moments but no MGF; it classes Weibull as light by moments. So 'the definition' contradicts the page's own moment-test bullet. The MGF definition and the list (Pareto, log-normal, Weibull 0<shape<1) is Wikipedia, Heavy-tailed distribution. Chernoff bound confirmed in Pishro-Nik 6.2.3; gamma MGF in Siegrist 5.8 and SOA Exam C tables A.3.2.1; Weibull moments of all orders in Siegrist 5.38.
- source_rank: 3
- proposed_action: Restate: 'By the MGF test, which can disagree with the moment test above, a distribution whose MGF is infinite for every t>0 is heavy-tailed'; state the gamma MGF directly, drop the 'overpowers' explanation.
- applied: true
- fingerprint: 688c7b5d63be

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: g8-masi-check-A1-2026-10-30
- date: 2026-10-30
- resolves: F-002
- status: resolved
- note: Fixed in this pass: bullet restated to the MGF test 'which can disagree with the moment test above'; gamma MGF stated directly from Siegrist/SOA tables; 'overpowers' explanation dropped.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: g8-masi-check-A1-2026-10-30
- date: 2026-10-30
- status_set: verified
- confidence: medium
- checks_run: diff check: MGF-existence bullet added, frontmatter untouched; Chernoff bound against Pishro-Nik 6.2.3, gamma MGF against Siegrist 5.8, Weibull moments against Siegrist 5.38, MGF test against LDA §10.2; F-002 restated in this pass. Medium: the MGF-based heavy-tail definition and the Weibull tau<1 entry rest on Wikipedia (rank 3, weakest), and the assigned reading Tse §2.4 is not freely available. masi-an-073's options are named distributions with parameters; none of its numbers are on the page. G8: MAS-I.
- sources_checked: Frees et al., Loss Data Analytics (open text), ch.10: §10.2.1 Definition 10.1 classification by moments (Examples 10.2.1-10.2.3: gamma and Weibull light, Pareto k* = alpha, heavier as alpha falls; lognormal has all moments but no MGF, so methods can disagree), §10.2.2 Definition 10.2 limiting ratio (infinity heavier, constant proportionally equivalent, 0 lighter) and density form by L'Hopital's rule, Pareto heavier than Weibull and gamma; eq. 10.7 TVaR = pi_q + e_X(pi_q) = pi_q + (E[X] - E[X ^ pi_q])/(1 - q); Example 10.3.9 Pareto TVaR = pi_q + (pi_q + theta)/(alpha - 1), sha256:0dcbdf4bb875807b9db33d06cff8a94770a74a940f660a89de13116ee829ed13 — https://openacttexts.github.io/Loss-Data-Analytics/ChapPortMgt.html; Frees et al., Loss Data Analytics (open text), ch.3: §3.2.2 Pareto (k-th moment exists iff alpha > k; hazard decreasing, an indication of a heavy tail); §3.2.3 Weibull (hazard decreasing for shape < 1, constant at 1, increasing for > 1); §3.4.1 deductible example (excess loss of an exponential with mean 1000 is exponential with the same mean, by memorylessness), sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), reading list PDF p.6: Tse §2.4 assigned, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Tse, Nonlife Actuarial Models (Cambridge UP, 2009), publisher preview, printed Contents (PDF p.10): §2.4 Tail properties of claim severity (contents only), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; Pishro-Nik, 6.2.3 Chernoff Bounds: P(X >= a) <= e^{-sa} M_X(s) for all s > 0 — https://www.probabilitycourse.com/chapter6/6_2_3_chernoff_bounds.php; Siegrist, 5.8 The Gamma Distribution: MGF 1/(1 - bt)^k for t < 1/b; X1 + X2 gamma with shape k1 + k2 and scale b for independent gammas with common scale b (HTML fetched 2026-10-30) — https://www.randomservices.org/random/special/Gamma.html; Siegrist, 5.38 The Weibull Distribution: 'the Weibull distribution has moments of all orders', reliability exp[-(t/b)^k] — https://www.randomservices.org/random/special/Weibull.html; Frees et al., Loss Data Analytics, ch.10 §10.2: existence of MGFs 'arguably the most popular method'; lognormal MGF does not exist though all positive moments finite — https://openacttexts.github.io/Loss-Data-Analytics/ChapPortMgt.html; Wikipedia, Heavy-tailed distribution: heavy right tail if M_X(t) infinite for all t > 0; Pareto, log-normal, Weibull with shape between 0 and 1 listed (fetched 2026-10-30) — https://en.wikipedia.org/wiki/Heavy-tailed_distribution

## [F-003] Lognormal tail formula left out σ
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: Order of the common severity distributions, item 3
- claim: The lognormal log-survival function decays like -(ln x)²/2.
- evidence: The CAS MAS-I tables, A.4.1.1 (PDF p.13), give the lognormal density as exp(-z²/2)/(xσ√(2π)) with z = (ln x - μ)/σ, so the leading term is -(ln x)²/(2σ²). The page had the σ = 1 case only. Computed at x = 10^7, ln S(x)/(ln x)² is -2.02 for σ = 0.5, -0.51 for σ = 1 and -0.14 for σ = 2, against -1/(2σ²) = -2, -0.5 and -0.125.
- source_rank: 1
- proposed_action: Write -(ln x)²/(2σ²).
- applied: true
- fingerprint: 7702c823cc20

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-003
- status: resolved
- note: Item 3 now reads -(ln x)²/(2σ²), from the lognormal density in the CAS MAS-I tables, PDF p.13.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass on the rewritten page. Limiting ratio, moments, moment generating function, hazard rate, mean excess loss and the order of the four families read against the sources cited; an increasing mean excess loss for the Weibull with τ < 1 follows from its decreasing hazard rate. Examples recomputed first: 0.00463, 0.0000454, ratio 102; the hazard rate and mean excess table at 0, 1,000 and 10,000. One formula corrected (F-003). Links checked.
- sources_checked: Frees et al. (eds.), Loss Data Analytics (open textbook), Ch.10 §10.2.1 (moments; Examples 10.2.1-10.2.3; lognormal has every moment but no moment generating function), §10.2.2 Definition 10.2 (limiting ratio, density form by L'Hôpital's rule), Example 10.3.9 (Pareto mean excess), sha256:0dcbdf4bb875807b9db33d06cff8a94770a74a940f660a89de13116ee829ed13 — https://openacttexts.github.io/Loss-Data-Analytics/ChapPortMgt.html; Frees et al. (eds.), Loss Data Analytics (open textbook), Ch.3 §3.2.2 (Pareto hazard rate decreasing, a sign of a heavy tail), §3.2.3 (Weibull), §3.4.1 (exponential excess keeps its mean), sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; CAS Exam MAS-I Tables, Pareto, PDF p.10; Weibull and exponential, PDF p.12; lognormal, PDF p.13, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Bahnemann, Distributions for Actuaries (CAS Monograph 2), §5.2, Figure 5.1 (mean excess by family), PDF p.158; Example 5.2 (Pareto), PDF p.156, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf; Pishro-Nik, Introduction to Probability, §6.2.3 Chernoff bounds (P(X ≥ a) ≤ e^(-sa) M(s) for s > 0), sha256:31291592b9aa21a62ffd0950acdd113f4bc0a6f88ef3d3735526063aa96757f0 — https://www.probabilitycourse.com/chapter6/6_2_3_chernoff_bounds.php; Siegrist, Random: The Gamma Distribution, moment generating function finite for t < 1/b, every shape, sha256:24d8bfbac0c1cdc05848961605509fb8cc7f4182127be1ff73bf9be78fedfeb6 — https://www.randomservices.org/random/special/Gamma.html; Siegrist, Random: The Weibull Distribution, failure rate decreasing for shape below 1, constant at 1, increasing above 1; moments of all orders, sha256:d673ebeb4242d5daa56d213fd6245374f7ead872173ad01ad58e5e74ee4bc57f — https://www.randomservices.org/random/special/Weibull.html; Siegrist, Random: The LogNormal Distribution, finite moments of all orders, moment generating function infinite at any positive number, sha256:cec8c0b516a0fcc03bb953f82c186e3faa8ec2eee2479caf48df2850bfe2c51c — https://www.randomservices.org/random/special/LogNormal.html; Wikipedia, Heavy-tailed distribution, definition by the moment generating function; lognormal and Weibull with shape below 1 listed, sha256:04a439857f31b7e82b0aee82606a13b95e6b72466af65d5d480647ae7ab5501a — https://en.wikipedia.org/wiki/Heavy-tailed_distribution; CAS Exam MAS-I Content Outline 2026, Tse §2.4 assigned, PDF p.6, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: One formula corrected: σ was missing from the lognormal tail. No open issues. Medium: the assigned reading, Tse §2.4, is not freely available, and the Weibull with τ < 1 having no moment generating function rests on Wikipedia.
