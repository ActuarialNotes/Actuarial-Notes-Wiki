---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:7d7a405a9409dd88e98acc0e50d91e3c0aad3d6699f21d6c5695a4b553fb0cab
  sources:
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.3.2 Probability: Axioms 1-3, third axiom for finitely or countably many disjoint events, read 2026-12-19, sha256:27d1181d9c48f11f0513d200331f1e8171ea381d0e40a2d8d460dfd814d15ee2 — https://www.probabilitycourse.com/chapter1/1_3_2_probability.php"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.3.3 Finding Probabilities: complement rule, P(∅)=0, P(A)≤1, P(A−B)=P(A)−P(A∩B), inclusion-exclusion n=2, A⊂B ⇒ P(A)≤P(B), each proved from the axioms, read 2026-12-19, sha256:3db4c8fa361d352ef024f812ae63fdc781e28c56014fe18643c8d7e806126ab5 — https://www.probabilitycourse.com/chapter1/1_3_3_finding_probabilities.php"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §3 Probability Measures: Kolmogorov axioms (a)-(c), countable additivity finite or countably infinite; discrete case P(A)=Σf(x), Σf=1; complement, difference and proper difference rules, increasing property and P(A)≤1; Boole and Bonferroni inequalities, two-event bounds; partition rule; inclusion-exclusion for two, three and n events, general Bonferroni inequalities for truncated sums, read 2026-12-19, sha256:381bc53d4a8e0bf0259a5ce1093eb2d759a56e205c38c362ddb3b1a03879c7e6 — https://www.randomservices.org/random/prob/Probability.html"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 (sample space, outcomes, every subset an event), Def. 1.2 (P(E)=Σ m(ω)), Ex. 1.6-1.9, set operations with inclusive 'or' and Fig. 1.7, Thm 1.1 (P(E)≥0, P(Ω)=1, monotonicity, disjoint additivity, complement with proof), Thm 1.2, Thm 1.3, Cor. 1.1, Thm 1.4 with proof 'added twice … subtracted once' and A∩B=∅ reduction (pp.18-24, PDF pp.26-32), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.3 uniform m(ω)=1/n and Ex. 1.11 two dice, 36 ordered pairs, sum 7 = 6/36 (pp.25-26, PDF pp.33-34); Infinite Sample Spaces, countably infinite Ω={ω1,ω2,…}, Ex. 1.13 geometric sum (p.29, PDF p.37), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §2 Events: mutually exclusive events, at most one of which occurs on a run, read 2026-12-28, sha256:510418f107a11631155faaf9854f524c0e241b1319a4bc335ace7a769ee0aec3 — https://www.randomservices.org/random/prob/Events.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §3 Probability Measures: the three axioms, countable additivity, complement and increasing properties, read 2026-12-28, sha256:381bc53d4a8e0bf0259a5ce1093eb2d759a56e205c38c362ddb3b1a03879c7e6 — https://www.randomservices.org/random/prob/Probability.html"
    - "SOA, Probability Exam (Exam P) syllabus, January 2027, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-28, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §3 Probability Measures: countable additivity for a countable, pairwise disjoint collection; A ⊆ B ⇒ P(A) ≤ P(B), read 2027-01-02, sha256:381bc53d4a8e0bf0259a5ce1093eb2d759a56e205c38c362ddb3b1a03879c7e6 — https://www.randomservices.org/random/prob/Probability.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Axioms of Probability.md
---

![[Media/Figures/Axioms_of_Probability.svg|340]]

The **Axioms of Probability** are the three rules that every [[Probability|probability]] $P$ on a [[Sample Space|sample space]] $S$ must satisfy.

The first axiom, **non-negativity**, states that for every [[Event|event]] $E$,

> $$P(E) \geq 0$$

The second axiom, **total probability**, states that the sample space has probability 1:

> $$P(S) = 1$$

Events are **mutually exclusive** when no two of them can occur together. A die roll can't be both even and a 3, so those two events are mutually exclusive.

The third axiom, **additivity**, states that for any sequence of [[Mutually Exclusive Events|mutually exclusive]] events $E_1, E_2, \ldots$, the probability of their union is the sum of their probabilities:

> $$
> \begin{aligned}
> & P\!\left(\bigcup_{i=1}^{\infty} E_i\right) = \sum_{i=1}^{\infty} P(E_i) \\
> & \text{for mutually exclusive } E_i
> \end{aligned}
> $$

- The sequence may be finite, as with two mutually exclusive events $E$ and $F$, where $P(E \cup F) = P(E) + P(F)$.

> [!idea] The idea
> Every other rule of probability follows from these three.

For example, an event $E$ and its complement $E^c$ are mutually exclusive and together make up $S$. So the second and third axioms give $P(E) + P(E^c) = 1$.

> [!example]- Is this a valid probability? {Example}
> An insurer assigns probability 0.60 to no claims on a policy in a year, 0.25 to one claim, 0.10 to two claims and 0.05 to three or more claims.
>
> > [!answer]-
> > - Non-negativity holds: every probability is at least 0.
> > - Total probability holds: the four outcomes are mutually exclusive and exhaustive, and $0.60 + 0.25 + 0.10 + 0.05 = 1$.
> > - Additivity gives every other event its probability. "One or two claims" has probability $0.25 + 0.10 = 0.35$.
> > - The model is valid. Had the four numbers added to 1.05, it would break the second axiom.

## The complement rule

The [[Event#Combining events|complement]] $E^c$ is the event that $E$ does not occur. Its probability is

> $$P(E^c) = 1 - P(E)$$

> [!example]- The number of claims $N$ on a policy is $k = 0, 1, 2, \ldots$ with probability $P(N = k) = 0.5^{k+1}$. What is the probability of at least one claim? {Example}
> - "At least one claim" is the union of the mutually exclusive events $\{N = 1\}, \{N = 2\}, \ldots$.
> - By additivity, its probability is $0.25 + 0.125 + 0.0625 + \cdots = 0.5$.
> - The complement rule gives the same answer more quickly: $1 - P(N = 0) = 1 - 0.5 = 0.5$.

## Bounds on a probability

The axioms also bound every probability. For every event $E$,

> $$0 \leq P(E) \leq 1$$

If every outcome of an event $E$ is also in an event $F$, $E \subseteq F$, then

> $$P(E) \leq P(F) \quad \text{if } E \subseteq F$$

The [[Event#Special events|impossible event]] $\varnothing$ has probability $P(\varnothing) = 0$.

> [!example]- A claim model gives a probability of 0.40 to at least one claim. Can it give a probability of 0.45 to at least two claims? {Example}
> - Every policy with at least two claims has at least one claim, so "at least two" $\subseteq$ "at least one".
> - Its probability can be at most 0.40.
> - The model can't give it 0.45.

> [!trap] Adding events that overlap
> Additivity holds only for mutually exclusive events. If $P(E) = 0.40$ and $P(F) = 0.95$, then $0.40 + 0.95 = 1.35$ is above 1, which is the sign that the events overlap. Subtract the overlap once, by the [[Probability Addition Rule|addition rule]]: $P(E \cup F) = P(E) + P(F) - P(E \cap F)$.
