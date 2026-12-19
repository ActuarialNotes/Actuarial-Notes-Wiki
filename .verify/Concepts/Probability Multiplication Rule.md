---
target: Concepts/Probability Multiplication Rule.md
created: 2026-09-27
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-27
- status_set: verified
- confidence: high
- checks_run: P(A and B) = P(A)P(B|A) = P(B)P(A|B): G&S P(F|E) = P(F and E)/P(E) for P(E) > 0 and eq. (4.2). Independence simplification P(B|A) = P(B): G&S Def. 4.1 and Thm 4.1; SOA Q351 applies the multiplication rule for independent events. Chain rule: G&S Example 4.5 tree (second-stage branch weights are conditional probabilities, path probability is their product). Example recomputed first: 4/10*3/9 = 12/90 = 2/15 = 0.1333 (also C(4,2)/C(10,2) = 6/45), agrees. Link Independent Events resolves; figure exists.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 conditional probability p.134 (PDF p.142), Example 4.5/Fig. 4.1 p.135 (PDF p.143), Def. 4.1 + Thm 4.1 pp.139-140 (PDF pp.147-148), eq. (4.2) p.146 (PDF p.154), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA Exam P Sample Solutions (Aug 2026 revision), Q351 p.98 (multiplication rule for independent events), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:02Z/df40
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: every formula and statement read against the sources cited; every number on the page (running example, tables, Try-it answers, trap figures) recomputed independently in python before comparing (rank 5, falsify-only: all agree); method of each worked number matches the sources' method; wiki-links and Media embeds resolve; $$ and \begin/\end balanced. Page-specific: multiplication rule as the conditional-probability definition solved for the joint (G&S §4.1, Pishro-Nik chain rule 1.4.0); independence form (G&S Thm 4.1); draws 2/15, path table 12/24/24/30 over 90, C(4,2)/C(10,2)=2/15, symmetric second-draw 0.4, chain 1/30; with replacement 0.16; Try-it .27 (and trap's 48% = .12/.25 consistent), y=.45/2.2, both ≈.368, N,N,C = 1/6
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 conditional probability P(F|E)=P(F∩E)/P(E), E as the new sample space (pp.133-134, PDF pp.141-142), read 2026-11-06, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 Def. 4.1 independence (either event probability 0 counts as independent), Thm 4.1 independent iff P(E∩F)=P(E)P(F) (pp.139-140, PDF pp.147-148); Def. 4.2 mutual independence over every subset, pairwise does not imply mutual (p.141, PDF p.149); Exercise 7: A heads on first toss, B heads on second, C tosses match are pairwise independent but not independent (PDF p.159), read 2026-11-06, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.4.0 Conditional Probability (definition; conditional probability is a probability measure, P(A^c|C)=1−P(A|C); chain rule), read 2026-11-06, sha256:6068941689f60230e24fc4ad4a1589902e6d5d4e9f080efa97d0ade85a2d6e4a — https://www.probabilitycourse.com/chapter1/1_4_0_conditional_probability.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.4.2 Law of Total Probability (partition of S; P(A)=Σ P(A|B_i)P(B_i)), read 2026-11-06, sha256:e670bbb6d9b77df6d4a0c8d7fa5d5317d0bc1991eb0f7fb8e4df15a2b41a3825 — https://www.probabilitycourse.com/chapter1/1_4_2_total_probability.php; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.1 Counting Technique (stages, multiply, PDF pp.83-84), Thm 3.1 n!, Def 3.2 and Thm 3.2 k-permutations n(n−1)…(n−k+1) (PDF p.88); §3.2 binomial coefficients C(n,j) = number of j-subsets, Thm 3.4 Pascal recurrence, Thm 3.5 C(n,j)=(n)_j/j! (pp.93-94, PDF pp.101-102), read 2026-11-06, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability learning outcomes a-g (PDF p.2), Topic 2 outcome b (PDF p.3), read 2026-11-06, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Full re-check of the page as rewritten into the new teaching style (2026-11-06); prior log read in full, no open findings or human comments carried. No errors found; no edits made.

## [F-001] Multiplication rule stated without its positive-probability condition
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-19T02:59Z/4a95
- date: 2026-12-19
- severity: nit
- status: open
- locus: Lead, the two boxed formulas
- claim: For events E and F, P(E ∩ F) = P(E) P(F | E) = P(F) P(E | F).
- evidence: Siegrist, Conditional Probability, The Multiplication Rule, states P(A ∩ B) = P(A) P(B | A) = P(B) P(A | B) for events with positive probability, and the chain rule assumes every event conditioned on has positive probability. G&S §4.1 (PDF p.142) defines P(F | E) only when P(E) > 0. With P(E) = 0, P(F | E) is undefined.
- source_rank: 2
- proposed_action: Add the condition the sources give, P(E) > 0 for the first form and P(F) > 0 for the second, as the Independent Events page does for its conditional form.
- applied: false
- fingerprint: cde26b10174b

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T02:59Z/4a95
- date: 2026-12-19
- status_set: verified
- confidence: high
- checks_run: Full re-check of the rewritten page. P(E∩F)=P(E)P(F|E)=P(F)P(E|F) = Siegrist Multiplication Rule and G&S §4.1 (P(F|E)=P(F∩E)/P(E)); independent case P(F|E)=P(F) = G&S Def. 4.1, Thm 4.1; chain rule with each factor conditioned on everything before it = Siegrist Multiplication Rule for n events. Recomputed: 0.60×0.20=0.12; 4/10×3/9=2/15≈0.133 (also C(4,2)/C(10,2)=6/45); 6/10×5/9×4/8=1/6; trap 0.4²=0.16. One nit: the two-event rule is stated without the positive-probability condition both sources attach to it. Links and figure resolve.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 conditional probability P(F|E)=P(F∩E)/P(E) for P(E)>0 (pp.133-134, PDF pp.141-142); Def. 4.1, Thm 4.1 P(E∩F)=P(E)P(F), Ex. 4.7-4.9, Def. 4.2 mutual independence over every subset and over any mix of events and complements, Exercise 7 (two tosses: heads first, heads second, tosses match — pairwise independent but not independent) (pp.139-141, 151, PDF pp.147-149, 159), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §4 Conditional Probability, The Multiplication Rule: P(A∩B)=P(A)P(B|A)=P(B)P(A|B) for events with positive probability; P(A1∩…∩An)=P(A1)P(A2|A1)P(A3|A1∩A2)…, read 2026-12-19, sha256:32cfb9e6dc98cf7d7e99ddef2a57d71822ec0a4ba5374097807f548ea3566079 — https://www.randomservices.org/random/prob/Conditional.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §5 Independence: P(A∩B)=P(A)P(B), equivalent to P(A|B)=P(A) when both positive; disjoint events with positive probability are dependent; complements of independent events independent; collection independent if product holds for every finite subcollection, stronger than pairwise; reliability: series p1p2…pn, parallel 1−(1−p1)…(1−pn), read 2026-12-19, sha256:5f47788c1c3a1a7a6b7b916b9d339bb59184c723dc6d2ccd05fd1a11639054c9 — https://www.randomservices.org/random/prob/Independence.html; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-19T03:57Z/04cb
- date: 2026-12-19
- resolves: F-001
- status: resolved
- note: New bullet: the first form needs P(E) > 0 and the second P(F) > 0. Siegrist, Conditional Probability, The Multiplication Rule (re-read): P(A n B) = P(A)P(B|A) = P(B)P(A|B) for events with positive probability; G&S §4.1 (PDF p.142): conditioning on E requires P(E) > 0.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T03:57Z/04cb
- date: 2026-12-19
- status_set: verified
- confidence: high
- checks_run: diff-only pass on commit 79b577e15; prior log read in full; unchanged text re-cites the latest pass's sources (C-entry of 2026-12-19), changed text checked against sources re-read this session from the cache (same sha256). One bullet added; checked against Siegrist's multiplication rule and G&S §4.1 PDF p.142, both re-read.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 conditional probability P(F|E)=P(F∩E)/P(E) for P(E)>0 (pp.133-134, PDF pp.141-142); Def. 4.1, Thm 4.1 P(E∩F)=P(E)P(F), Ex. 4.7-4.9, Def. 4.2 mutual independence over every subset and over any mix of events and complements, Exercise 7 (two tosses: heads first, heads second, tosses match — pairwise independent but not independent) (pp.139-141, 151, PDF pp.147-149, 159), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §4 Conditional Probability, The Multiplication Rule: P(A∩B)=P(A)P(B|A)=P(B)P(A|B) for events with positive probability; P(A1∩…∩An)=P(A1)P(A2|A1)P(A3|A1∩A2)…, read 2026-12-19, sha256:32cfb9e6dc98cf7d7e99ddef2a57d71822ec0a4ba5374097807f548ea3566079 — https://www.randomservices.org/random/prob/Conditional.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §5 Independence: P(A∩B)=P(A)P(B), equivalent to P(A|B)=P(A) when both positive; disjoint events with positive probability are dependent; complements of independent events independent; collection independent if product holds for every finite subcollection, stronger than pairwise; reliability: series p1p2…pn, parallel 1−(1−p1)…(1−pn), read 2026-12-19, sha256:5f47788c1c3a1a7a6b7b916b9d339bb59184c723dc6d2ccd05fd1a11639054c9 — https://www.randomservices.org/random/prob/Independence.html; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
