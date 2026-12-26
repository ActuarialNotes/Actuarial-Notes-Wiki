---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-19
  last_checked_by: agent:validate-v1
  content_hash: sha256:e6b0fb8b67f96daa2f76e035b7092e327e44919b198bfb968d884bbe99fb338d
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 (sample space, outcomes, every subset an event), Def. 1.2 (P(E)=Σ m(ω)), Ex. 1.6-1.9, set operations with inclusive 'or' and Fig. 1.7, Thm 1.1 (P(E)≥0, P(Ω)=1, monotonicity, disjoint additivity, complement with proof), Thm 1.2, Thm 1.3, Cor. 1.1, Thm 1.4 with proof 'added twice … subtracted once' and A∩B=∅ reduction (pp.18-24, PDF pp.26-32), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.1 A Counting Technique N=n1·n2·…·nr (p.76, PDF p.84); §3.2 Ex. 3.5 subsets of {a,b,c} and Cor. 3.5 a set of n elements has 2^n subsets (pp.93, 104, PDF pp.101, 112); Thm 3.8 Inclusion-Exclusion Principle with sign pattern (p.104, PDF p.112), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.3.1 Random Experiments: sample space = set of all possible outcomes, S={0,1,2,…} for counts, event = subset; 'or'/'at least' union, 'and' intersection, read 2026-12-19, sha256:15ac62a8ee6796bad17c281cba70efe41cf9a57a35e341f8bdc7189ccfc2b7ea — https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.3.3 Finding Probabilities: complement rule, P(∅)=0, P(A)≤1, P(A−B)=P(A)−P(A∩B), inclusion-exclusion n=2, A⊂B ⇒ P(A)≤P(B), each proved from the axioms, read 2026-12-19, sha256:3db4c8fa361d352ef024f812ae63fdc781e28c56014fe18643c8d7e806126ab5 — https://www.probabilitycourse.com/chapter1/1_3_3_finding_probabilities.php"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §2 Events: disjoint iff mutually exclusive; pairwise disjoint = at most one occurs on a run, read 2026-12-19, sha256:510418f107a11631155faaf9854f524c0e241b1319a4bc335ace7a769ee0aec3 — https://www.randomservices.org/random/prob/Events.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.0 §1 Sets: a set is a collection of objects determined by its elements, x∈S, subset, universal set, Venn diagrams, De Morgan's laws, symmetric difference as exclusive or, partitions, read 2026-12-19, sha256:88ae6adae225bb78dcf149c6e9807cc4de3d615bf803a343f73b387d3729824a — https://www.randomservices.org/random/foundations/Sets.html"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Event.md
---

![[Media/Figures/Event.svg|340]]

An **Event** is a set of outcomes of an experiment. An event $E$ is a subset of the [[Sample Space|sample space]] $S$, written

> $$E \subseteq S$$

The event $E$ is said to occur when the outcome of the experiment is in $E$.

> [!example]- A fair die is rolled. What is the event "an even number is rolled", and what is its probability? {Example}
> - The sample space is $S = \{1, 2, 3, 4, 5, 6\}$.
> - The outcomes that make the statement true are 2, 4 and 6, so $E = \{2, 4, 6\}$.
> - The 6 outcomes are equally likely, so the [[Probability|probability]] is $P(E) = \frac{|E|}{|S|} = \frac{3}{6} = 0.5$.

## Special events

- A **simple event** contains exactly one outcome, such as $\{4\}$.
- The sample space $S$ is the **certain event**. It always occurs, and $P(S) = 1$.
- The empty set $\varnothing$ is the **impossible event**. It never occurs, and $P(\varnothing) = 0$.

## Combining events

The words "and", "or" and "not" combine events through the [[Set Operations|set operations]] intersection, union and complement:

| Words | Event | Its outcomes |
| --- | --- | --- |
| $E$ and $F$ | $E \cap F$ | in both $E$ and $F$ |
| $E$ or $F$ | $E \cup F$ | in $E$, in $F$, or in both |
| not $E$ | $E^c$ | in $S$ but not in $E$ |

- Events with no outcome in common, $E \cap F = \varnothing$, are [[Mutually Exclusive Events|mutually exclusive]].

> [!example]- What are $E \cap F$, $E \cup F$ and $E^c$? {Example}
> A fair die is rolled. Let $E$ be "an even number is rolled" and $F$ be "at least 4 is rolled".
>
> > [!answer]-
> > - $E = \{2, 4, 6\}$ and $F = \{4, 5, 6\}$.
> > - $E \cap F = \{4, 6\}$, the outcomes in both.
> > - $E \cup F = \{2, 4, 5, 6\}$, the outcomes in either.
> > - $E^c = \{1, 3, 5\}$, the outcomes not in $E$.

> [!trap] 'At least' versus 'more than'
> "At least 4" is $\{4, 5, 6\}$, but "more than 4" is $\{5, 6\}$. List the outcomes before treating two descriptions as the same event.
