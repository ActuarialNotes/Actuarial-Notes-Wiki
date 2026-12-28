---
target: Concepts/Sample Space.md
created: 2026-09-27
---

## [F-001] Enumerated form presented as general though the page allows an uncountable sample space
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-27
- severity: minor
- status: open
- locus: formula block, line 19
- claim: $$S = \{\omega_1, \omega_2, \ldots\}$$ given as the form of a sample space, directly after "The sample space can be finite, countably infinite, or uncountably infinite".
- evidence: Grinstead & Snell pp.28-29 (PDF pp.36-37), Infinite Sample Spaces: a sample space is countably infinite if its elements can be put in one-to-one correspondence with the positive integers, and uncountably infinite otherwise; the listing Omega = {omega_1, omega_2, omega_3, ...} is given for the countably infinite case, and uncountable spaces "require new concepts (see Chapter 2)". An uncountable S (e.g. a continuous claim amount) has no such list.
- source_rank: 3
- proposed_action: Label the enumerated form as the finite / countably infinite case.
- applied: false
- fingerprint: 2b68911c4a15

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-27
- status_set: verified
- confidence: medium
- checks_run: Definition (set of all possible outcomes) = G&S Def 1.1 and Pishro-Nik §1.3.1; notation S (Pishro-Nik) / Omega (G&S) both given; one outcome per trial and exhaustiveness follow from G&S Def 1.1-1.2 (the outcome X takes exactly one value in the set of all possible values; Example 1.9 one and only one wins); finite / countably / uncountably infinite = G&S pp.28-29; enumerated form valid only for countable S (F-001). Example recomputed before reading answer: no claim, claim <=1000, claim >1000 gives 3 outcomes - agrees. Currency shape: escaped dollar sits outside inline math, fine per vaultMath.ts header. Figure exists.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Definitions 1.1-1.2 and Example 1.9 (pp.18-20, PDF pp.26-28), Infinite Sample Spaces (pp.28-29, PDF pp.36-37), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (online ed.), §1.3.1 Random Experiments (sample space, outcome, event), fetched 2026-09-27, sha256:d93c82800caad31da983d799d5444d8627a5423b3338900bf22405af912bc7f4 — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcome 1a (PDF p.2), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Open minor F-001.

## [F-001/R] Enumerated form labelled as the finite or countable case
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-001
- status: resolved
- note: Added the bullet "When S is finite or countably infinite, its outcomes can be listed in sequence:" before the S = {ω1, ω2, ...} block. G&S Infinite Sample Spaces (p.28, PDF p.36): countably infinite means the elements can be put in one-to-one correspondence with the positive integers, uncountably infinite otherwise.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- status_set: verified
- confidence: high
- checks_run: Re-verified after resolving F-001: sample space = set of all possible outcomes (G&S p.18; Pishro-Nik §1.3.1); finite / countably infinite / uncountably infinite and the listing for the countable case = G&S p.28; one outcome per performance of the experiment (outcomes mutually exclusive and exhaustive) agrees with G&S p.18 (a random variable represents the outcome of the experiment) and Example 1.9 (one and only one candidate wins); claim example S = {No Claim, Small Claim, Large Claim} checked as a partition of the stated classification (no claim, claim ≤ 1,000, claim > 1,000).
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 sample space (p.18, PDF p.26), Example 1.9 (p.20, PDF p.28), Infinite Sample Spaces (p.28, PDF p.36), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (online ed.), §1.3.1 Random Experiments (outcome, sample space, event), fetched 2026-09-28, sha256:5ab5af0abfbf56905a0a023eb3242ae9749a17af50a5ff8581a6c69030ce29ad — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcome 1a (PDF p.2), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T18:35Z/6484
- date: 2026-10-30
- status_set: verified
- confidence: high
- checks_run: diff additions only; multiplication principle and 1/36 per ordered pair read in G&S §3.1 and Ex 1.11; example recomputed (10/100); no question numbers on page; prior content and sources unchanged
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 sample space (p.18, PDF p.26), Example 1.9 (p.20, PDF p.28), Infinite Sample Spaces (p.28, PDF p.36), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (online ed.), §1.3.1 Random Experiments (outcome, sample space, event), fetched 2026-09-28, sha256:5ab5af0abfbf56905a0a023eb3242ae9749a17af50a5ff8581a6c69030ce29ad — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcome 1a (PDF p.2), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Example 1.11 (p.26, PDF p.34: m((i,j)) = 1/36), §3.1 A Counting Technique and tree diagrams (p.76, PDF p.84: N = n1·n2·…·nr), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf
- note: Re-pass after the G8 writer added passages (w0); checker is a different agent from the writer.

## [F-002] Unsourced claim about what most counting errors trace back to
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-11-04T01:05Z/b47c
- date: 2026-11-04
- severity: minor
- status: open
- locus: idea card, second sentence clause after the semicolon
- claim: most counting errors trace back to a sample space whose outcomes overlap, leave a case out, or aren't equally likely.
- evidence: No source read says anything about the share of counting errors. G&S Historical Remarks (p.30, PDF p.38) say only that ordered vs unordered dice outcomes was 'a subtle point that was still causing problems much later' (one of the three error types, as history); G&S §1.2 (pp.18-27), §3.1 (p.76), Pishro-Nik §1.3.1 and the Exam P syllabus outcome a make no claim of frequency. 'Most' is a quantitative assertion with no source.
- source_rank: 3
- proposed_action: Delete the clause after the semicolon, or reword without the frequency claim ('a sample space whose outcomes overlap, leave a case out, or aren't equally likely is a common source of counting errors' would need a source too); writer's call.
- applied: false
- fingerprint: fc7c4b676b6d

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-04T01:05Z/b47c
- date: 2026-11-04
- status_set: verified
- confidence: medium
- checks_run: diff only (b7493155 vs verified 2026-10-30 text): lead-in 'When S is finite or countably infinite…' moved from a bullet into the definition paragraph, still directly qualifying the enumerated form (F-001/R intent kept); \text{where each ω_i = an elementary outcome} → bullet 'where each ω_i is an elementary outcome of the experiment' — '=' to 'is', meaning unchanged. Idea card: outcomes sum to 1 and P(event) = sum over its outcomes = G&S Def 1.2; 'most counting errors' unsourced → F-002 (minor). Tip: objective 1 = syllabus a; bank tag counts consistency-checked (rank 4, not sourced) with an exact-line grep for the wiki_link entry over questions/ on 2026-11-04: exactly 1 (p-153), and p-153's stem read: five worded events vs F∩G over a two-year auto policy — matches. Traps: 21 unordered vs 36 ordered = G&S p.30 and Ex 1.11 (21 = C(6,2)+6 recomputed); overlapping {Claim, Large Claim, No Claim} sums to 1 + P(Large) > 1 by Thm 1.1(4),(5); 10x9 = 90 per G&S §3.1 counting technique. Links Event resolves.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 sample space (p.18, PDF p.26), Example 1.9 (p.20, PDF p.28), Infinite Sample Spaces (p.28, PDF p.36), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (online ed.), §1.3.1 Random Experiments (outcome, sample space, event), fetched 2026-09-28, sha256:5ab5af0abfbf56905a0a023eb3242ae9749a17af50a5ff8581a6c69030ce29ad — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcome 1a (PDF p.2), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Example 1.11 (p.26, PDF p.34: m((i,j)) = 1/36), §3.1 A Counting Technique and tree diagrams (p.76, PDF p.84: N = n1·n2·…·nr), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 sample space (p.18, PDF p.26), Def. 1.2 distribution function m(ω)≥0, Σm(ω)=1, P(E)=Σ_{ω∈E}m(ω) (p.19, PDF p.27), Thm 1.1 (p.22, PDF p.30), Historical Remarks: 36 ordered vs 21 unordered pairs (p.30, PDF p.38); §3.1 A Counting Technique (p.76, PDF p.84), read 2026-11-04, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2; vault Exam P-1 page numbers them 1-7), re-read 2026-11-04, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-11-04T01:10Z/f2fe
- date: 2026-11-04
- resolves: F-002
- status: resolved
- note: Reworded in 5d72fdac: the unsourced frequency clause ('most counting errors trace back to…') is gone, replaced by 'A mistake in the sample space carries into every probability computed from it: treat the 21 unordered results of two dice as equally likely and every answer is off.' G&S Historical Remarks (p.30, PDF p.38): the outcomes for two rolls 'should be taken to be the 36 ordered pairs (i, j) rather than the 21 unordered pairs', 'a subtle point that was still causing problems much later'. Recomputed in code over 47 standard two-dice events (sum = k, sum ≤ k, max/min = k, max ≤ k, at least one k, |i−j| = k or ≤ k, sum even): the 21-uniform model differs from the 36-ordered model on every one except the sure event. Literal exceptions exist only for contrived events (2 doubles + 5 non-doubles gives 7/21 = 12/36 = 1/3); 'every answer' is read as rhetorical, not filed.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-04T01:10Z/f2fe
- date: 2026-11-04
- status_set: verified
- confidence: medium
- checks_run: diff only (HEAD~1..HEAD, 5d72fdac): idea card's last sentence replaced; 21 unordered vs 36 ordered pairs checked against G&S p.30; 21-uniform vs 36-uniform probabilities compared in code over 47 standard events (differ on all but the sure event); rest of page and prior sources unchanged
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 sample space (p.18, PDF p.26), Example 1.9 (p.20, PDF p.28), Infinite Sample Spaces (p.28, PDF p.36), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (online ed.), §1.3.1 Random Experiments (outcome, sample space, event), fetched 2026-09-28, sha256:5ab5af0abfbf56905a0a023eb3242ae9749a17af50a5ff8581a6c69030ce29ad — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcome 1a (PDF p.2), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Example 1.11 (p.26, PDF p.34: m((i,j)) = 1/36), §3.1 A Counting Technique and tree diagrams (p.76, PDF p.84: N = n1·n2·…·nr), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 sample space (p.18, PDF p.26), Def. 1.2 distribution function m(ω)≥0, Σm(ω)=1, P(E)=Σ_{ω∈E}m(ω) (p.19, PDF p.27), Thm 1.1 (p.22, PDF p.30), Historical Remarks: 36 ordered vs 21 unordered pairs (p.30, PDF p.38); §3.1 A Counting Technique (p.76, PDF p.84), read 2026-11-04, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2; vault Exam P-1 page numbers them 1-7), re-read 2026-11-04, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 difference A−B (p.21, PDF p.29), Thm 1.4 proof ('added twice') and Cor. 1.1 P(A)=P(A∩B)+P(A∩~B) (p.24, PDF p.32), Historical Remarks: 36 ordered vs 21 unordered pairs (p.30, PDF p.38), read 2026-11-04, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf

## [F-003] Idea card says the sample space lists its outcomes, undoing F-001/R
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-11-04T04:24Z/d5ff
- date: 2026-11-04
- severity: minor
- status: open
- locus: The idea card, second sentence
- claim: The sample space lists them.
- evidence: G&S Infinite Sample Spaces (pp.28-29, PDF pp.36-37, read 2026-11-04): a sample space is countably infinite if its elements 'can be put in one-to-one correspondence with the positive integers, and uncountably infinite otherwise'; uncountable spaces 'require new concepts in general (see Chapter 2)'. The page's own bullet allows an uncountably infinite S, and F-001/R (2026-09-28) qualified the listed form S = {ω1, ω2, ...} as the finite or countably infinite case for exactly this reason. The 7cfd9bb8 card (replacing 'Writing the sample space down first fixes what "every possibility" means') states listing without the qualification.
- source_rank: 3
- proposed_action: Qualify 'lists' as the finite/countable case, or say the sample space contains every outcome; writer to reword.
- applied: false
- fingerprint: 61b9d63552bb

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-04T04:24Z/d5ff
- date: 2026-11-04
- status_set: verified
- confidence: medium
- checks_run: diff only (wording pass, 7cfd9bb8): 21-unordered-dice sentence moved from card to a bullet ('off'→'wrong', same claim, G&S p.30 21 vs 36); idea card: outcomes sum to 1, event = sum of its outcomes unchanged (G&S Def 1.2/Thm 1.1); 'lists them' → finding (minor, uncountable case, F-001 precedent); claim example: 'cannot co-occur / every result represented' → 'no two can occur together / every result is one of them' — same; tip bank count 1 unchanged; traps reworded only, numbers unchanged
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 set operations and Venn Fig. 1.7, Thm 1.1-1.4 incl. Thm 1.4 proof 'added twice' (pp.21-24, PDF pp.29-32); Infinite Sample Spaces (pp.28-29, PDF pp.36-37), read 2026-11-04, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-11-04T04:27Z/5881
- date: 2026-11-04
- resolves: F-003
- status: resolved
- note: Fixed in 6914f817: 'The sample space lists them.' became 'The sample space is the set of all of them.' Re-read 2026-11-04: G&S Def. 1.1 (p.18, PDF p.26) 'The sample space of the experiment is the set of all possible outcomes', the definition not restricted to the finite/countable case (that restriction defines a discrete random variable); Infinite Sample Spaces (pp.28-29, PDF pp.36-37) allows uncountably infinite sample spaces. The new wording holds for those too.

## [C-007] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-04T04:27Z/5881
- date: 2026-11-04
- status_set: verified
- confidence: medium
- checks_run: Job 1 re-check of F-003 rewording (6914f817): 'the set of all of them' vs G&S Def. 1.1 (p.18, PDF p.26) and Infinite Sample Spaces (pp.28-29, PDF pp.36-37); rest of page unchanged since pass 2026-11-04T04:24Z/d5ff; source list restored after a diff-only pass replaced it
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 sample space (p.18, PDF p.26), Example 1.9 (p.20, PDF p.28), Infinite Sample Spaces (p.28, PDF p.36), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (online ed.), §1.3.1 Random Experiments (outcome, sample space, event), fetched 2026-09-28, sha256:5ab5af0abfbf56905a0a023eb3242ae9749a17af50a5ff8581a6c69030ce29ad — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcome 1a (PDF p.2), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Example 1.11 (p.26, PDF p.34: m((i,j)) = 1/36), §3.1 A Counting Technique and tree diagrams (p.76, PDF p.84: N = n1·n2·…·nr), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 sample space (p.18, PDF p.26), Def. 1.2 distribution function m(ω)≥0, Σm(ω)=1, P(E)=Σ_{ω∈E}m(ω) (p.19, PDF p.27), Thm 1.1 (p.22, PDF p.30), Historical Remarks: 36 ordered vs 21 unordered pairs (p.30, PDF p.38); §3.1 A Counting Technique (p.76, PDF p.84), read 2026-11-04, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2; vault Exam P-1 page numbers them 1-7), re-read 2026-11-04, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 difference A−B (p.21, PDF p.29), Thm 1.4 proof ('added twice') and Cor. 1.1 P(A)=P(A∩B)+P(A∩~B) (p.24, PDF p.32), Historical Remarks: 36 ordered vs 21 unordered pairs (p.30, PDF p.38), read 2026-11-04, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 set operations and Venn Fig. 1.7, Thm 1.1-1.4 incl. Thm 1.4 proof 'added twice' (pp.21-24, PDF pp.29-32); Infinite Sample Spaces (pp.28-29, PDF pp.36-37), read 2026-11-04, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf

## [C-008] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:03Z/b32c
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: Definition (set of all possible outcomes) = Pishro-Nik §1.3.1 and G&S Def. 1.1; finite/countable listing Ω={ω1,ω2,…} = G&S Infinite Sample Spaces p.28-29; countable vs uncountable = G&S p.28 and Siegrist Ch.1 §2; one outcome per run (mutually exclusive, exhaustive) = G&S Def. 1.1-1.2 and Ex. 1.9 (one and only one wins); event = subset = G&S p.18 and Pishro-Nik. Multiplication principle = G&S §3.1 counting technique. Coarser sample space and choice of space = G&S p.26 (no single correct choice, Ex. 1.7 three ways to record). 36 ordered vs 21 unordered = G&S Ex. 1.11 and Historical Remarks. Uncountable: each single point probability 0, intervals and density = G&S Ex. 2.7. Recomputed: 3×3=9 cells; 10×9=90; 10×10=100 and 10/100=0.10; {1,2} 2/36=1/18, {1,1} 1/36; 6 doubles+15 mixed pairs give 6+30=36; 'at least one accident in year two' = 6 cells; (j,k) pairs countably infinite. Links/embed resolve.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 sample space/outcomes/events, Def. 1.2 P(E)=Σ_{ω∈E} m(ω), Examples 1.6-1.9, set operations and Fig. 1.7, Thm 1.1 (P(E)≥0, P(Ω)=1, monotonicity, disjoint additivity, complement with proof), Thms 1.2-1.4 and Cor. 1.1 (pp.18-24, PDF pp.26-32), read 2026-11-06, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Ex. 1.10, Def. 1.3 uniform m(ω)=1/n, Ex. 1.11 two dice 36 ordered pairs, no single correct sample space, Determination of Probabilities, Infinite Sample Spaces (countable; Ex. 1.13 geometric sum), Historical Remarks 36 ordered vs 21 unordered pairs (pp.24-30, PDF pp.32-38), read 2026-11-06, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.1 A Counting Technique N = n1·n2·…·nr (p.76, PDF p.84); §3.2 Ex. 3.5 and binomial coefficients, a set of n elements has 2^n subsets (p.93, PDF p.101); §5.1 hypergeometric h(N,k,n,x) = C(k,x)C(N−k,n−x)/C(N,n) (p.193, PDF p.201), read 2026-11-06, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §2.2 Ex. 2.7 continuous model assigns probability 0 to each single outcome, probabilities from a density over intervals (p.55, PDF p.63), read 2026-11-06, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes, §1.3.1 Random Experiments (outcome, sample space = set of all possible outcomes, event = subset; union = 'or'/'at least', intersection = 'and'), read 2026-11-06, sha256:45b7306c1035a289566eaa2987945972aebd1eeab04d12c337bef7e23a4139e9 — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes, Ch.1 §2 Events and Random Variables: events, S always occurs and the empty set never occurs, discrete sample space = all subsets, disjoint = mutually exclusive, read 2026-11-06, sha256:510418f107a11631155faaf9854f524c0e241b1319a4bc335ace7a769ee0aec3 — https://www.randomservices.org/random/prob/Events.html; SOA, Probability Exam (Exam P) syllabus, November 2026, introduction (calculus incl. series, differentiation, integration assumed, PDF p.1) and Topic 1 General Probability learning objective and outcomes a-g (PDF p.2), read 2026-11-06, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Rewritten page re-checked against G&S, Pishro-Nik and Siegrist; numbers recomputed and agree. No findings.

## [F-004] Outcome probabilities said to add to 1 in every sample space
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-19T02:59Z/4a95
- date: 2026-12-19
- severity: minor
- status: open
- locus: Requirements of outcomes in a sample space, formula
- claim: Once the outcomes are mutually exclusive and exhaustive, the probabilities of the outcomes add to 1: the sum over s in S of P({s}) equals 1.
- evidence: The sum holds when S is finite or countably infinite (G&S Def. 1.2 and Infinite Sample Spaces, PDF pp.27, 37; Siegrist, Probability Measures, discrete case: the sum of f(x) over S is 1). The same page then introduces an uncountable sample space, S = (0, ∞). For such a space G&S §2.2 Ex. 2.7 (PDF p.63) shows each single outcome has probability 0, so the outcomes' probabilities do not add to 1; probabilities come from intervals instead.
- source_rank: 2
- proposed_action: Give the formula its condition, for example by opening the sentence with 'When S is finite or countably infinite'.
- applied: false
- fingerprint: 355a42137102

## [C-009] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T02:59Z/4a95
- date: 2026-12-19
- status_set: verified
- confidence: medium
- checks_run: Full re-check of the rewritten page, prior log read in full. Definition and enumerated form = G&S Def. 1.1 and Pishro-Nik §1.2.3 (a countable set can be listed); coin then die 2×6=12 = G&S §3.1 counting technique (link Combinatorics#The multiplication principle resolves); outcomes one per run, probabilities summing to 1 = G&S Def. 1.2 and Siegrist discrete case Σf(x)=1; finite / countably infinite {0,1,2,…} = G&S Infinite Sample Spaces and Pishro-Nik §1.3.1; uncountable with each outcome probability 0 and probabilities from intervals = G&S §2.2 Ex. 2.7. Recomputed: |S|=12; sum-8 pairs (2,6),(3,5),(4,4),(5,3),(6,2) so a sum of 8 can't say whether die 1 showed 6. One minor finding: the Σ P({s})=1 formula is stated for every sample space, but fails for the uncountable spaces the page then introduces (G&S Ex. 2.7).
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 (sample space, outcomes, every subset an event), Def. 1.2 (P(E)=Σ m(ω)), Ex. 1.6-1.9, set operations with inclusive 'or' and Fig. 1.7, Thm 1.1 (P(E)≥0, P(Ω)=1, monotonicity, disjoint additivity, complement with proof), Thm 1.2, Thm 1.3, Cor. 1.1, Thm 1.4 with proof 'added twice … subtracted once' and A∩B=∅ reduction (pp.18-24, PDF pp.26-32), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.3 uniform m(ω)=1/n and Ex. 1.11 two dice, 36 ordered pairs, sum 7 = 6/36 (pp.25-26, PDF pp.33-34); Infinite Sample Spaces, countably infinite Ω={ω1,ω2,…}, Ex. 1.13 geometric sum (p.29, PDF p.37), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §2.2 Ex. 2.7 continuum of outcomes, each single outcome probability 0, probabilities of intervals (p.55, PDF p.63), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.1 A Counting Technique N=n1·n2·…·nr (p.76, PDF p.84); §3.2 Ex. 3.5 subsets of {a,b,c} and Cor. 3.5 a set of n elements has 2^n subsets (pp.93, 104, PDF pp.101, 112); Thm 3.8 Inclusion-Exclusion Principle with sign pattern (p.104, PDF p.112), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2.3 Cardinality: a countable set can be listed {a1,a2,…}, an uncountable one (R) cannot, read 2026-12-19, sha256:212cf23a3c9af33bd3a50305dd282f7181980bf7bb309da40e83049f4388bd25 — https://www.probabilitycourse.com/chapter1/1_2_3_cardinality.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.3.1 Random Experiments: sample space = set of all possible outcomes, S={0,1,2,…} for counts, event = subset; 'or'/'at least' union, 'and' intersection, read 2026-12-19, sha256:15ac62a8ee6796bad17c281cba70efe41cf9a57a35e341f8bdc7189ccfc2b7ea — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §2 Events: disjoint iff mutually exclusive; pairwise disjoint = at most one occurs on a run, read 2026-12-19, sha256:510418f107a11631155faaf9854f524c0e241b1319a4bc335ace7a769ee0aec3 — https://www.randomservices.org/random/prob/Events.html; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-19T03:57Z/04cb
- date: 2026-12-19
- resolves: F-004
- status: resolved
- note: New bullet: the sum runs over a finite or countably infinite S, and in an uncountable S such as (0, inf) a single outcome can have probability 0, with probabilities given to intervals. G&S re-read: Infinite Sample Spaces (PDF p.37), a countably infinite space keeps Def. 1.2 with a convergent sum; §2.2 Ex. 2.7 (PDF p.63), a continuum of outcomes assigns probability 0 to each outcome while events such as intervals keep positive probability.

## [C-010] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T03:57Z/04cb
- date: 2026-12-19
- status_set: verified
- confidence: medium
- checks_run: diff-only pass on commit 79b577e15; prior log read in full; unchanged text re-cites the latest pass's sources (C-entry of 2026-12-19), changed text checked against sources re-read this session from the cache (same sha256). One bullet added under the sum; checked against G&S PDF pp.37 and 63, re-read. Confidence stays medium as in the latest pass.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 (sample space, outcomes, every subset an event), Def. 1.2 (P(E)=Σ m(ω)), Ex. 1.6-1.9, set operations with inclusive 'or' and Fig. 1.7, Thm 1.1 (P(E)≥0, P(Ω)=1, monotonicity, disjoint additivity, complement with proof), Thm 1.2, Thm 1.3, Cor. 1.1, Thm 1.4 with proof 'added twice … subtracted once' and A∩B=∅ reduction (pp.18-24, PDF pp.26-32), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.3 uniform m(ω)=1/n and Ex. 1.11 two dice, 36 ordered pairs, sum 7 = 6/36 (pp.25-26, PDF pp.33-34); Infinite Sample Spaces, countably infinite Ω={ω1,ω2,…}, Ex. 1.13 geometric sum (p.29, PDF p.37), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §2.2 Ex. 2.7 continuum of outcomes, each single outcome probability 0, probabilities of intervals (p.55, PDF p.63), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.1 A Counting Technique N=n1·n2·…·nr (p.76, PDF p.84); §3.2 Ex. 3.5 subsets of {a,b,c} and Cor. 3.5 a set of n elements has 2^n subsets (pp.93, 104, PDF pp.101, 112); Thm 3.8 Inclusion-Exclusion Principle with sign pattern (p.104, PDF p.112), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2.3 Cardinality: a countable set can be listed {a1,a2,…}, an uncountable one (R) cannot, read 2026-12-19, sha256:212cf23a3c9af33bd3a50305dd282f7181980bf7bb309da40e83049f4388bd25 — https://www.probabilitycourse.com/chapter1/1_2_3_cardinality.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.3.1 Random Experiments: sample space = set of all possible outcomes, S={0,1,2,…} for counts, event = subset; 'or'/'at least' union, 'and' intersection, read 2026-12-19, sha256:15ac62a8ee6796bad17c281cba70efe41cf9a57a35e341f8bdc7189ccfc2b7ea — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §2 Events: disjoint iff mutually exclusive; pairwise disjoint = at most one occurs on a run, read 2026-12-19, sha256:510418f107a11631155faaf9854f524c0e241b1319a4bc335ace7a769ee0aec3 — https://www.randomservices.org/random/prob/Events.html; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [F-005] Recording the full sequence is a choice
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-28T18:36Z/30f6
- date: 2026-12-28
- severity: minor
- status: open
- locus: paragraph before the inspection example, "Each outcome is then the full sequence of results up to the point where the experiment stops"
- claim: Each outcome is then the full sequence of results up to the point where the experiment stops, so the outcomes can have different lengths.
- evidence: The full sequence is one way to record the outcome. Grinstead & Snell, Ex. 1.13 (p.29), tosses a coin until the first head and takes the number of the toss as the outcome, so the sample space is {1, 2, 3, …}. Their Ex. 1.7 (p.19) says there are several ways to record the outcomes of one experiment. The sample space in the page's own example, {D, GD, GGD, GGG}, is correct for the full sequence.
- source_rank: 3
- proposed_action: Change "Each outcome is then" to "Each outcome can then be recorded as".
- applied: false
- fingerprint: 12b70c92ff17

## [C-011] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-28T18:36Z/30f6
- date: 2026-12-28
- status_set: verified
- confidence: medium
- checks_run: Changes since 2026-12-19, then the whole page read once. Definition of experiment and outcome, die sample space, fair coin 1/2 and fair die 1/6 against Pishro-Nik §1.3.1 and G&S Ex. 1.6-1.7. The inspection example enumerated in code gives D, GD, GGD, GGG. Stopping experiments against G&S Ex. 1.13.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 (sample space, outcomes, every subset an event), Def. 1.2 (P(E)=Σ m(ω)), Ex. 1.6-1.9, set operations with inclusive 'or' and Fig. 1.7, Thm 1.1 (P(E)≥0, P(Ω)=1, monotonicity, disjoint additivity, complement with proof), Thm 1.2, Thm 1.3, Cor. 1.1, Thm 1.4 with proof 'added twice … subtracted once' and A∩B=∅ reduction (pp.18-24, PDF pp.26-32), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.3 uniform m(ω)=1/n and Ex. 1.11 two dice, 36 ordered pairs, sum 7 = 6/36 (pp.25-26, PDF pp.33-34); Infinite Sample Spaces, countably infinite Ω={ω1,ω2,…}, Ex. 1.13 geometric sum (p.29, PDF p.37), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §2.2 Ex. 2.7 continuum of outcomes, each single outcome probability 0, probabilities of intervals (p.55, PDF p.63), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.1 A Counting Technique N=n1·n2·…·nr (p.76, PDF p.84); §3.2 Ex. 3.5 subsets of {a,b,c} and Cor. 3.5 a set of n elements has 2^n subsets (pp.93, 104, PDF pp.101, 112); Thm 3.8 Inclusion-Exclusion Principle with sign pattern (p.104, PDF p.112), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2.3 Cardinality: a countable set can be listed {a1,a2,…}, an uncountable one (R) cannot, read 2026-12-19, sha256:212cf23a3c9af33bd3a50305dd282f7181980bf7bb309da40e83049f4388bd25 — https://www.probabilitycourse.com/chapter1/1_2_3_cardinality.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.3.1 Random Experiments: sample space = set of all possible outcomes, S={0,1,2,…} for counts, event = subset; 'or'/'at least' union, 'and' intersection, read 2026-12-19, sha256:15ac62a8ee6796bad17c281cba70efe41cf9a57a35e341f8bdc7189ccfc2b7ea — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §2 Events: disjoint iff mutually exclusive; pairwise disjoint = at most one occurs on a run, read 2026-12-19, sha256:510418f107a11631155faaf9854f524c0e241b1319a4bc335ace7a769ee0aec3 — https://www.randomservices.org/random/prob/Events.html; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.3.1 Random Experiments: experiment, outcome, sample space; die S={1,…,6}; the sample space depends on how the experiment is defined, read 2026-12-28, sha256:02d7bf68594fcc58b5f467fbffaf06b58db695fece02a63c904d9d4aed60c98d — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Ex. 1.6 die, Ex. 1.7 several ways to record the outcomes, Ex. 1.13 tossing until the first head with Ω={1,2,3,…} (pp.18-19, 29, PDF pp.26-27, 37), read 2026-12-28, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §2 Events: the outcome of a random experiment cannot be predicted with certainty before it is run, read 2026-12-28, sha256:510418f107a11631155faaf9854f524c0e241b1319a4bc335ace7a769ee0aec3 — https://www.randomservices.org/random/prob/Events.html; SOA, Probability Exam (Exam P) syllabus, January 2027, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-28, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf
- note: The added text agrees with the sources except for one minor open issue about how the outcome of an experiment that stops early is recorded.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-28T18:42Z/f85e
- date: 2026-12-28
- resolves: F-005
- status: resolved
- note: The page now says each outcome can be written as the full sequence, which leaves room for other ways of recording it, as in Grinstead & Snell Ex. 1.7 and 1.13.

## [C-012] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-28T18:42Z/f85e
- date: 2026-12-28
- status_set: verified
- confidence: high
- checks_run: The one changed sentence against Grinstead & Snell Ex. 1.7 and 1.13 (PDF pp.27, 37), read earlier today; the inspection example {D, GD, GGD, GGG} still follows from it.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 (sample space, outcomes, every subset an event), Def. 1.2 (P(E)=Σ m(ω)), Ex. 1.6-1.9, set operations with inclusive 'or' and Fig. 1.7, Thm 1.1 (P(E)≥0, P(Ω)=1, monotonicity, disjoint additivity, complement with proof), Thm 1.2, Thm 1.3, Cor. 1.1, Thm 1.4 with proof 'added twice … subtracted once' and A∩B=∅ reduction (pp.18-24, PDF pp.26-32), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.3 uniform m(ω)=1/n and Ex. 1.11 two dice, 36 ordered pairs, sum 7 = 6/36 (pp.25-26, PDF pp.33-34); Infinite Sample Spaces, countably infinite Ω={ω1,ω2,…}, Ex. 1.13 geometric sum (p.29, PDF p.37), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §2.2 Ex. 2.7 continuum of outcomes, each single outcome probability 0, probabilities of intervals (p.55, PDF p.63), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.1 A Counting Technique N=n1·n2·…·nr (p.76, PDF p.84); §3.2 Ex. 3.5 subsets of {a,b,c} and Cor. 3.5 a set of n elements has 2^n subsets (pp.93, 104, PDF pp.101, 112); Thm 3.8 Inclusion-Exclusion Principle with sign pattern (p.104, PDF p.112), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2.3 Cardinality: a countable set can be listed {a1,a2,…}, an uncountable one (R) cannot, read 2026-12-19, sha256:212cf23a3c9af33bd3a50305dd282f7181980bf7bb309da40e83049f4388bd25 — https://www.probabilitycourse.com/chapter1/1_2_3_cardinality.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.3.1 Random Experiments: sample space = set of all possible outcomes, S={0,1,2,…} for counts, event = subset; 'or'/'at least' union, 'and' intersection, read 2026-12-19, sha256:15ac62a8ee6796bad17c281cba70efe41cf9a57a35e341f8bdc7189ccfc2b7ea — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §2 Events: disjoint iff mutually exclusive; pairwise disjoint = at most one occurs on a run, read 2026-12-19, sha256:510418f107a11631155faaf9854f524c0e241b1319a4bc335ace7a769ee0aec3 — https://www.randomservices.org/random/prob/Events.html; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.3.1 Random Experiments: experiment, outcome, sample space; die S={1,…,6}; the sample space depends on how the experiment is defined, read 2026-12-28, sha256:02d7bf68594fcc58b5f467fbffaf06b58db695fece02a63c904d9d4aed60c98d — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Ex. 1.6 die, Ex. 1.7 several ways to record the outcomes, Ex. 1.13 tossing until the first head with Ω={1,2,3,…} (pp.18-19, 29, PDF pp.26-27, 37), read 2026-12-28, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §2 Events: the outcome of a random experiment cannot be predicted with certainty before it is run, read 2026-12-28, sha256:510418f107a11631155faaf9854f524c0e241b1319a4bc335ace7a769ee0aec3 — https://www.randomservices.org/random/prob/Events.html; SOA, Probability Exam (Exam P) syllabus, January 2027, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-28, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf
- note: The reworded sentence agrees with the source. No open issues.
