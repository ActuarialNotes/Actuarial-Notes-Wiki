---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-19
  last_checked_by: agent:validate-v1
  content_hash: sha256:4c79ae3b8708db09c01037110170ab43f12831bf6fd1bccee14ff338cfd4d7fc
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 (sample space, outcomes, every subset an event), Def. 1.2 (P(E)=Σ m(ω)), Ex. 1.6-1.9, set operations with inclusive 'or' and Fig. 1.7, Thm 1.1 (P(E)≥0, P(Ω)=1, monotonicity, disjoint additivity, complement with proof), Thm 1.2, Thm 1.3, Cor. 1.1, Thm 1.4 with proof 'added twice … subtracted once' and A∩B=∅ reduction (pp.18-24, PDF pp.26-32), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2.2 Set Operations: union, intersection, complement, difference A−B=A∩B^c, mutually exclusive = disjoint, partition, De Morgan's law, read 2026-12-19, sha256:f21652f4149e6fa0fcf85327cb70c6b407f645b4184c093697656d2bc56f953a — https://www.probabilitycourse.com/chapter1/1_2_2_set_operations.php"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §2 Events: disjoint iff mutually exclusive; pairwise disjoint = at most one occurs on a run, read 2026-12-19, sha256:510418f107a11631155faaf9854f524c0e241b1319a4bc335ace7a769ee0aec3 — https://www.randomservices.org/random/prob/Events.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §5 Independence: P(A∩B)=P(A)P(B), equivalent to P(A|B)=P(A) when both positive; disjoint events with positive probability are dependent; complements of independent events independent; collection independent if product holds for every finite subcollection, stronger than pairwise; reliability: series p1p2…pn, parallel 1−(1−p1)…(1−pn), read 2026-12-19, sha256:5f47788c1c3a1a7a6b7b916b9d339bb59184c723dc6d2ccd05fd1a11639054c9 — https://www.randomservices.org/random/prob/Independence.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §3 Probability Measures: Kolmogorov axioms (a)-(c), countable additivity finite or countably infinite; discrete case P(A)=Σf(x), Σf=1; complement, difference and proper difference rules, increasing property and P(A)≤1; Boole and Bonferroni inequalities, two-event bounds; partition rule; inclusion-exclusion for two, three and n events, general Bonferroni inequalities for truncated sums, read 2026-12-19, sha256:381bc53d4a8e0bf0259a5ce1093eb2d759a56e205c38c362ddb3b1a03879c7e6 — https://www.randomservices.org/random/prob/Probability.html"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.1 A Counting Technique N=n1·n2·…·nr (p.76, PDF p.84); §3.2 Ex. 3.5 subsets of {a,b,c} and Cor. 3.5 a set of n elements has 2^n subsets (pp.93, 104, PDF pp.101, 112); Thm 3.8 Inclusion-Exclusion Principle with sign pattern (p.104, PDF p.112), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Mutually Exclusive Events.md
---

![[Media/Figures/Mutually_Exclusive_Events.svg|340]]

**Mutually Exclusive Events** are [[Event|events]] that cannot occur together. Two events $E$ and $F$ are mutually exclusive when they have no outcome in common:

> $$E \cap F = \varnothing$$

So the [[Probability|probability]] that both occur is $P(E \cap F) = 0$. Mutually exclusive events are also called disjoint.

> [!example]- A die is rolled. Is "an even number" mutually exclusive with "a 1 or a 3"? Is it mutually exclusive with "at least 5"? {Example}
> - "An even number" is $E = \{2, 4, 6\}$.
> - "A 1 or a 3" is $\{1, 3\}$, which has no outcome in common with $E$, so the two events are mutually exclusive.
> - "At least 5" is $\{5, 6\}$, which shares the outcome 6 with $E$, so these two are not mutually exclusive.

## Probability of a union of mutually exclusive events

The probability that one of two mutually exclusive events occurs is

> $$P(E \cup F) = P(E) + P(F)$$

For events $E_1, E_2, \ldots, E_n$ that are mutually exclusive in pairs, the probabilities add in the same way:

> $$
> \begin{aligned}
> & P(E_1 \cup E_2 \cup \cdots \cup E_n) \\
> & \quad = P(E_1) + P(E_2) + \cdots + P(E_n)
> \end{aligned}
> $$

An event such as "at least 3" or "at most 1" is split into the mutually exclusive values it contains, and their probabilities are added.

> [!example]- What is the probability that they are the same colour? {Example}
> An urn holds 3 red balls and 2 blue balls. Two are drawn at random without replacement.
>
> > [!answer]-
> > - "The same colour" is the union of "both red" and "both blue", which are mutually exclusive.
> > - There are $\binom{5}{2} = 10$ equally likely pairs, so $P(\text{both red}) = \frac{\binom{3}{2}}{10} = \frac{3}{10}$ and $P(\text{both blue}) = \frac{\binom{2}{2}}{10} = \frac{1}{10}$.
> > - The probability that they are the same colour is $\frac{3}{10} + \frac{1}{10} = 0.4$.

## Mutually exclusive and exhaustive events

Events that are mutually exclusive and together cover every outcome form a [[Set Theory#Partitions|partition]], and their probabilities add to 1. So the probability of any one of them is 1 minus the others:

> $$
> \begin{aligned}
> P(E_n) = 1 - \big( & P(E_1) + P(E_2) \\
> & + \cdots + P(E_{n-1}) \big)
> \end{aligned}
> $$

> [!example]- What is the probability that a claim is property damage or bodily injury, and that it is other? {Example}
> Each claim is classified as exactly one of property damage, bodily injury or other. 60% are property damage and 35% are bodily injury.
>
> > [!answer]-
> > - The classes are mutually exclusive, so property damage or bodily injury has probability $0.60 + 0.35 = 0.95$.
> > - The classes are also exhaustive, so $P(\text{other}) = 1 - 0.95 = 0.05$.

## Intersections of three or more events

If $E$ and $F$ are mutually exclusive, every intersection that contains both of them is empty too. For any event $G$,

> $$P(E \cap F \cap G) = 0$$

> [!example]- $P(E) = 0.3$, $P(F) = 0.4$ and $P(G) = 0.2$. $E$ and $F$ are independent, and $G$ is mutually exclusive with both $E$ and $F$. What is $P(E \cup F \cup G)$? {Example}
> - $E$ and $F$ are [[Independent Events|independent]], so $P(E \cap F) = 0.3 \times 0.4 = 0.12$.
> - $G$ is mutually exclusive with $E$ and with $F$, so $P(E \cap G)$, $P(F \cap G)$ and $P(E \cap F \cap G)$ are all 0.
> - By the [[Inclusion-Exclusion Principle|inclusion-exclusion principle]], $P(E \cup F \cup G)$ is $0.3 + 0.4 + 0.2 - 0.12$, which is $0.78$.

> [!trap] Mutually exclusive taken for independent
> Mutually exclusive events with positive probabilities are never independent. If $E$ occurs, $F$ cannot, so $P(E \cap F) = 0$, not $P(E)\,P(F)$.
