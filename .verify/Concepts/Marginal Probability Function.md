---
target: Concepts/Marginal Probability Function.md
created: 2026-09-28
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- status_set: verified
- confidence: high
- checks_run: p_X(x) = sum over y of p(x,y) and p_Y likewise: MIT 7a §3.7 p.7, SOA Q244 official solution; continuous f_X = integral over the real line of f(x,y) dy: Pishro-Nik §5.2.1 (marginal PDFs), MIT 7a §3.8; example recomputed before reading the answer: pmf sums to 1.0, p_X(1)=0.5, p_X(2)=0.5, agrees; syllabus outcome b) (discrete marginals) matches; links resolve; figure embed exists
- sources_checked: Orloff & Bloom, MIT OCW 18.05 Introduction to Probability and Statistics (Spring 2022), Reading 7a: Joint Distributions, Independence — §3.1 joint pmf properties p.2, §3.2 joint pdf properties and constant-density area rule p.3, §3.4 joint cdf and f = d2F/dxdy p.5, §3.5 cdf properties p.6, §3.7 marginal pmf p.7, §3.8 marginal pdf p.8, §4 independence and Ex. 13 pp.9-10, sha256:12cf136bbcbef819e1a2530cbfcf15ea06ae83ec4f9ce6c0f6186c87b01d09f4 — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-a.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes, §5.2.1 Joint Probability Density Function (eq. 5.15, marginal PDFs, Example 5.15), web page as fetched 2026-09-28, sha256:c2ca39bee0f18d77474ce3ddaf824f6c191da3903c3f4a2ce4389c6ffae9bc94 — https://www.probabilitycourse.com/chapter5/5_2_1_joint_pdf.php; SOA Exam P Sample Solutions (Aug 2026 revision), Q244 (marginal by adding columns, PDF p.72), Q239 (discrete joint cdf, PDF p.71), Q410 (discrete joint cdf, PDF p.115), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; SOA, Probability Exam (Exam P) Syllabus, November 2026, Topic 3 Multivariate Random Variables, learning objective and outcomes a)-i), PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T18:36Z/7439
- date: 2026-10-30
- status_set: verified
- confidence: high
- checks_run: Diff against 0287511f read in full: additions only, no prior sentence changed; earlier content and its prior sources (re-cited) unchanged; new wiki-links resolve; LaTeX balanced; no question numbers, scenario or wording on the page (compared with the items' question files). Non-rectangular support bullet: marginal eq. (5.1) with P_XY zero off the support (Pishro-Nik 5.1.1); y=0..x example consistent.
- sources_checked: Orloff & Bloom, MIT OCW 18.05 Introduction to Probability and Statistics (Spring 2022), Reading 7a: Joint Distributions, Independence — §3.1 joint pmf properties p.2, §3.2 joint pdf properties and constant-density area rule p.3, §3.4 joint cdf and f = d2F/dxdy p.5, §3.5 cdf properties p.6, §3.7 marginal pmf p.7, §3.8 marginal pdf p.8, §4 independence and Ex. 13 pp.9-10, sha256:12cf136bbcbef819e1a2530cbfcf15ea06ae83ec4f9ce6c0f6186c87b01d09f4 — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-a.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes, §5.2.1 Joint Probability Density Function (eq. 5.15, marginal PDFs, Example 5.15), web page as fetched 2026-09-28, sha256:c2ca39bee0f18d77474ce3ddaf824f6c191da3903c3f4a2ce4389c6ffae9bc94 — https://www.probabilitycourse.com/chapter5/5_2_1_joint_pdf.php; SOA Exam P Sample Solutions (Aug 2026 revision), Q244 (marginal by adding columns, PDF p.72), Q239 (discrete joint cdf, PDF p.71), Q410 (discrete joint cdf, PDF p.115), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; SOA, Probability Exam (Exam P) Syllabus, November 2026, Topic 3 Multivariate Random Variables, learning objective and outcomes a)-i), PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.1.1 Joint PMF: P((X,Y) in A) = sum of P_XY over (A cap R_XY); R_XY taken as R_X x R_Y with some P_XY zero; marginal PMF eq. (5.1), HTML fetched 2026-10-30, sha256:eeadad2f381a4b909be811c27c4f8b6e9e85b96678a9fa9a25bf57ade8bfbabf — https://www.probabilitycourse.com/chapter5/5_1_1_joint_pmf.php
- note: Re-passed after the Exam P G8 additions (w6); new passages checked against the cited open sources and the short derivations re-done.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:00Z/29d9
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: Recomputed: margins 0.50/0.50 and 0.50/0.35/0.15, E[Y]=0.65, product 0.25 vs 0.30; triangular-support discrete example (10 pairs, p_X(2)=3/10, p_Y=0.4/0.3/0.2/0.1); f=6x on 0<x<y<1 gives f_Y=3y^2, f_X=6x(1-x); Try-its 0.5/0.5, missing-cell 0.45 and 0.20, f_X=1+2x-3x^2 and P(X>0.5)=0.375. Definitions against MIT 7a §3.7-3.8 (sum the row, written in the margins; integrate out) and Pishro-Nik 5.1.1. Links resolve.
- sources_checked: Orloff & Bloom, MIT OCW 18.05 (Spring 2022), Reading 7a: Joint Distributions, Independence, §3.7 marginal pmf: sum the row, written in the margins p.7; §3.8 marginal pdf: integrate out the other variable p.8; §4 independence p.9, sha256:12cf136bbcbef819e1a2530cbfcf15ea06ae83ec4f9ce6c0f6186c87b01d09f4 — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-a.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.1.1 Joint PMF: P((X,Y) in A) = sum of P_XY over A; marginal PMFs by summing, HTML fetched 2026-11-06, sha256:25ee67175334059751c65c27c7c49c0d7bbd0d30063358dd957815fe58fa6779 — https://www.probabilitycourse.com/chapter5/5_1_1_joint_pmf.php; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 3 outcome b (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Re-check of the rewritten page (teaching-style rewrite). Every claim and number checked; all prior findings remain closed.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T02:58Z/33e2
- date: 2026-12-19
- status_set: verified
- confidence: high
- checks_run: Full re-check. Recomputed: f(1,1) = 0.25, f_X(0) = 0.55, f(1,0) = 0.20, four cells sum to 1; 10 allowed pairs with 0 <= y <= x <= 3, f_X(2) = 3/10; 6x on 0<x<y<1 gives f_X = 6x(1-x), which integrates to 1. Source cache reused (same sha256 as the November pass for MIT 18.05 and Siegrist pages; probabilitycourse.com pages re-fetched with new hashes, a dynamic page). No SOA sample question is cited here, so the 2026-05 re-issue of the sample PDFs does not bear on this pass. All wiki-links and section anchors resolve; $$ balanced.
- sources_checked: Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.1.1 Joint PMF, marginal PMFs P_X(x) = sum_y P_XY(x,y) by the law of total probability, HTML fetched 2026-12-19, sha256:1ef5f5f4c0bc086a2d3a4687102fd27b39321d932d9a87e062ddcb286a5ab801 — https://www.probabilitycourse.com/chapter5/5_1_1_joint_pmf.php; Orloff & Bloom, MIT OCW 18.05 (Spring 2022), Reading 7a: Joint Distributions, Independence, §3.7 marginal pmf as table margins p.7; §3.8 marginal pdf by integrating out y p.8; §4 independence as product of marginals p.9, sha256:12cf136bbcbef819e1a2530cbfcf15ea06ae83ec4f9ce6c0f6186c87b01d09f4 — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-a.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Joint Distributions, joint density carries more information than the marginal densities; product only under independence, HTML fetched 2026-12-19, sha256:2192ffa7b60a3d5e969c74398a7c539483ce8d4e484febd66b251b19897f1f98 — https://www.randomservices.org/random/dist/Joint.html; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 3 Multivariate Random Variables (23-30%), objective and outcomes a-i, PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Full re-check of the page as rewritten into the short concept shape; every definition, formula and number checked against sources read this session. No findings.
