---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-19
  last_checked_by: agent:validate-v1
  content_hash: sha256:510432c5477998949d4c296817b3bc34c1a85eac8ded56f0e3884fecde54dc22
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 (sample space, outcomes, every subset an event), Def. 1.2 (P(E)=Σ m(ω)), Ex. 1.6-1.9, set operations with inclusive 'or' and Fig. 1.7, Thm 1.1 (P(E)≥0, P(Ω)=1, monotonicity, disjoint additivity, complement with proof), Thm 1.2, Thm 1.3, Cor. 1.1, Thm 1.4 with proof 'added twice … subtracted once' and A∩B=∅ reduction (pp.18-24, PDF pp.26-32), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.1 A Counting Technique N=n1·n2·…·nr (p.76, PDF p.84); §3.2 Ex. 3.5 subsets of {a,b,c} and Cor. 3.5 a set of n elements has 2^n subsets (pp.93, 104, PDF pp.101, 112); Thm 3.8 Inclusion-Exclusion Principle with sign pattern (p.104, PDF p.112), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §3 Probability Measures: Kolmogorov axioms (a)-(c), countable additivity finite or countably infinite; discrete case P(A)=Σf(x), Σf=1; complement, difference and proper difference rules, increasing property and P(A)≤1; Boole and Bonferroni inequalities, two-event bounds; partition rule; inclusion-exclusion for two, three and n events, general Bonferroni inequalities for truncated sums, read 2026-12-19, sha256:381bc53d4a8e0bf0259a5ce1093eb2d759a56e205c38c362ddb3b1a03879c7e6 — https://www.randomservices.org/random/prob/Probability.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.0 §1 Sets: a set is a collection of objects determined by its elements, x∈S, subset, universal set, Venn diagrams, De Morgan's laws, symmetric difference as exclusive or, partitions, read 2026-12-19, sha256:88ae6adae225bb78dcf149c6e9807cc4de3d615bf803a343f73b387d3729824a — https://www.randomservices.org/random/foundations/Sets.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.0 §9 Measure Spaces: counting measure # is a positive measure; inclusion-exclusion for measures generalises the counting-measure formula, read 2026-12-19, sha256:28618b98aff6138228e74c519e5157f40f539f52ca70cade88fb7cdeb3986eab — https://www.randomservices.org/random/foundations/Measure.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §5 Independence: P(A∩B)=P(A)P(B), equivalent to P(A|B)=P(A) when both positive; disjoint events with positive probability are dependent; complements of independent events independent; collection independent if product holds for every finite subcollection, stronger than pairwise; reliability: series p1p2…pn, parallel 1−(1−p1)…(1−pn), read 2026-12-19, sha256:5f47788c1c3a1a7a6b7b916b9d339bb59184c723dc6d2ccd05fd1a11639054c9 — https://www.randomservices.org/random/prob/Independence.html"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Probability Addition Rule.md
---

![[Media/Figures/Probability_Addition_Rule.svg|340]]

The **Probability Addition Rule** gives the [[Probability|probability]] that at least one of two [[Event|events]] occurs. For events $E$ and $F$, that probability is

> $$P(E \cup F) = P(E) + P(F) - P(E \cap F)$$

- $P(E \cap F)$ is the probability that both $E$ and $F$ occur.

When $E$ and $F$ are [[Mutually Exclusive Events|mutually exclusive]], $P(E \cap F) = 0$ and the rule is the sum $P(E) + P(F)$.

> [!idea] The idea
> Adding $P(E)$ and $P(F)$ counts the outcomes in both events twice, so the overlap is subtracted once.

> [!example]- What is the probability that a policyholder files at least one of the two? {Example}
> Over a year, 30% of an insurer's policyholders file a property claim, 20% file a liability claim and 8% file both.
>
> > [!answer]-
> > - Let $E$ be "a property claim" and $F$ be "a liability claim".
> > - The probability of at least one is $P(E \cup F)$, which is $0.30 + 0.20 - 0.08 = 0.42$.

## Counting the elements of a union

The same rule counts the elements of a union of two sets:

> $$|E \cup F| = |E| + |F| - |E \cap F|$$

> [!example]- An agent has 100 clients. 60 have an auto policy, 45 have a homeowners policy and 25 have both. How many clients have neither policy? {Example}
> - The clients with at least one policy number $60 + 45 - 25 = 80$.
> - Neither is the rest of the 100, so $100 - 80 = 20$ clients have neither policy.

## Finding the probability of an intersection

When the union is known, the rule gives the probability that both events occur:

> $$P(E \cap F) = P(E) + P(F) - P(E \cup F)$$

> [!example]- What is the probability of at least one emergency room visit and at least one hospital stay? {Example}
> A policyholder has probability 0.75 of no emergency room visit this year, 0.80 of no hospital stay and 0.62 of neither.
>
> > [!answer]-
> > - Let $E$ be "at least one emergency room visit" and $F$ be "at least one hospital stay", so $P(E) = 0.25$ and $P(F) = 0.20$.
> > - "Neither" is the complement of the union, so $P(E \cup F) = 1 - 0.62 = 0.38$.
> > - The probability of both is $P(E \cap F)$, which is $0.25 + 0.20 - 0.38 = 0.07$.

For three or more events, the rule extends to the [[Inclusion-Exclusion Principle|inclusion-exclusion principle]].

## Exactly one of two events

The event that exactly one of $E$ and $F$ occurs is the union with the intersection taken out. Its probability is

> $$P(E \cup F) - P(E \cap F)$$

By the addition rule, this is $P(E) + P(F) - 2P(E \cap F)$.

## Exactly two of three events

For three events $E$, $F$ and $G$, each region where exactly two occur is a pairwise intersection less the triple intersection. The probability that exactly two occur is

> $$P(E \cap F) + P(E \cap G) + P(F \cap G) - 3P(E \cap F \cap G)$$

When the triple intersection is empty, the probability that exactly two occur is the sum of the pairwise intersection probabilities.

## When the overlap is not given

If $P(E \cap F)$ is not given, it is only bounded. The intersection lies inside both events, so its probability is at most the smaller of $P(E)$ and $P(F)$. Since $P(E \cup F) \leq 1$, the addition rule forces $P(E \cap F) \geq P(E) + P(F) - 1$. The bounds are

> $$\max(0,\ P(E) + P(F) - 1) \leq P(E \cap F) \leq \min(P(E),\ P(F))$$

So $P(E \cup F)$ ranges from $\max(P(E), P(F))$, when one event contains the other, up to $\min(1, P(E) + P(F))$.

> [!trap] Independent read as mutually exclusive
> [[Independent Events|Independent]] events with positive probabilities overlap, with $P(E \cap F) = P(E)\,P(F)$. If property and liability claims were independent, the overlap would be $0.30 \times 0.20 = 0.06$ and the union $0.30 + 0.20 - 0.06 = 0.44$. The plain sum, $0.50$, is wrong.
