---
target: Concepts/Set.md
created: 2026-12-28
---

## [F-001] Only one way of writing a set is given
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-28T18:36Z/30f6
- date: 2026-12-28
- severity: minor
- status: open
- locus: opening paragraph, "A set is written by listing its elements between braces."
- claim: A set is written by listing its elements between braces.
- evidence: Listing is one of two ways. Siegrist, Foundations > Sets, gives list form and predicate form (a rule the elements satisfy), and Pishro-Nik §1.2 says a set can also be defined by a property, as in the interval (a, b]. A set such as all losses above 400 can't be listed.
- source_rank: 3
- proposed_action: Say a set can be written by listing its elements or by a rule, as the Set Theory page does.
- applied: false
- fingerprint: f9e7e98c4edd

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-28T18:36Z/30f6
- date: 2026-12-28
- status_set: verified
- confidence: high
- checks_run: Full check of every claim. Element notation, listing between braces, order and repeats, subset, empty set, complement inside a larger set, inclusive union, intersection and disjoint sets compared with Siegrist, Pishro-Nik and G&S; |E| with Pishro-Nik §1.2.3; 'a probability is always the probability of a set of results' with G&S Def. 1.1-1.2 and Pishro-Nik §1.2. Recomputed in code: numbers above 4 are {5, 6}; {1, 3, 5}; union 4 people, intersection 1 (Cal), 3 + 2 = 5. Links resolve and their pages hold what the text says.
- sources_checked: Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Foundations > Sets: elements and membership, a set is completely determined by its elements, subset, empty set, list form and predicate form, union, intersection, disjoint, complement relative to a universal set, read 2026-12-28, sha256:88ae6adae225bb78dcf149c6e9807cc4de3d615bf803a343f73b387d3729824a — https://www.randomservices.org/random/foundations/Sets.html; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2 Review of Set Theory: probability is defined and calculated for sets; listing in curly brackets, ordering does not matter, sets defined by a property, read 2026-12-28, sha256:7dd29c90ec20251cb175c5c6375f249df369e92b2c6c0a09836d12ae77fe2ef3 — https://www.probabilitycourse.com/chapter1/1_2_0_review_set_theory.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2.2 Set Operations: union, intersection, complement, difference, disjoint sets, read 2026-12-28, sha256:febcbde9d6cbe6c9f25d401420ee9ab23697ea41ccbf66e35f88601f2357582a — https://www.probabilitycourse.com/chapter1/1_2_2_set_operations.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2.3 Cardinality: |A| is the number of elements of a finite set, read 2026-12-28, sha256:95b85d04bc6fdb3cbf4c9a2e40212a62dcfe11d8121eb99c0afb6ef13a032014 — https://www.probabilitycourse.com/chapter1/1_2_3_cardinality.php; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 events are subsets of the sample space; subset, union, intersection, complement (pp.18, 21, PDF pp.26, 29), read 2026-12-28, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Probability Exam (Exam P) syllabus, January 2027, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-28, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf
- note: First check of the page. Every definition agrees with the sources and every count recomputes. One minor issue is open: a set can also be written by a rule.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-28T18:42Z/f85e
- date: 2026-12-28
- resolves: F-001
- status: resolved
- note: The page now says a set is written by listing its elements or by giving a rule for them, and shows the set of losses above 400 written by a rule.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-28T18:42Z/f85e
- date: 2026-12-28
- status_set: verified
- confidence: high
- checks_run: Changes since the check earlier today, then the whole page. List form and rule form against Siegrist, Foundations > Sets; {x : x > 400} and its reading against Pishro-Nik §1.2, which pronounces ':' as 'such that'. Agrees with the Set Theory page. The next paragraphs still refer correctly to the set E of even numbers.
- sources_checked: Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Foundations > Sets: elements and membership, a set is completely determined by its elements, subset, empty set, list form and predicate form, union, intersection, disjoint, complement relative to a universal set, read 2026-12-28, sha256:88ae6adae225bb78dcf149c6e9807cc4de3d615bf803a343f73b387d3729824a — https://www.randomservices.org/random/foundations/Sets.html; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2 Review of Set Theory: probability is defined and calculated for sets; listing in curly brackets, ordering does not matter, sets defined by a property, read 2026-12-28, sha256:7dd29c90ec20251cb175c5c6375f249df369e92b2c6c0a09836d12ae77fe2ef3 — https://www.probabilitycourse.com/chapter1/1_2_0_review_set_theory.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2.2 Set Operations: union, intersection, complement, difference, disjoint sets, read 2026-12-28, sha256:febcbde9d6cbe6c9f25d401420ee9ab23697ea41ccbf66e35f88601f2357582a — https://www.probabilitycourse.com/chapter1/1_2_2_set_operations.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2.3 Cardinality: |A| is the number of elements of a finite set, read 2026-12-28, sha256:95b85d04bc6fdb3cbf4c9a2e40212a62dcfe11d8121eb99c0afb6ef13a032014 — https://www.probabilitycourse.com/chapter1/1_2_3_cardinality.php; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 events are subsets of the sample space; subset, union, intersection, complement (pp.18, 21, PDF pp.26, 29), read 2026-12-28, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Probability Exam (Exam P) syllabus, January 2027, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-28, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2 Review of Set Theory: A={x : x satisfies some property}, ':' pronounced 'such that'; intervals written by a rule, read 2026-12-28, sha256:7dd29c90ec20251cb175c5c6375f249df369e92b2c6c0a09836d12ae77fe2ef3 — https://www.probabilitycourse.com/chapter1/1_2_0_review_set_theory.php
- note: The new sentence and example agree with the sources. No open issues.
