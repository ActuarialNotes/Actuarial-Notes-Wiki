---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2b3e888cf7c50fbecd5147e6b348f50ece73662cf829316e0cfad4d09943b671
  sources:
    - "Encyclopedia of Mathematics, Set function: a mapping defined on a family of subsets of a set; finitely additive over disjoint elements; a measure with μ(X)=1 is a probability measure, read 2026-12-19, sha256:fb213d1b30a829f5ffa6aea8d1f5e4d6420cdec5a99d23b45a12269629ba77f3 — https://encyclopediaofmath.org/wiki/Set_function"
    - "Zakon, Mathematical Analysis (LibreTexts), §7.4 Set Functions. Additivity. Continuity, Definitions 1-2 (set function = mapping on a set family; additive over finite disjoint unions), read 2026-12-19, sha256:424c37c75d3c366ee9e1a5348590b5d82377e0a47051c4716a86faf7a8a16ccb — https://math.libretexts.org/Bookshelves/Analysis/Mathematical_Analysis_(Zakon)/07%3A_Volume_and_Measure/7.04%3A_Set_Functions._Additivity._Continuity"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §3 Probability Measures: Kolmogorov axioms (a)-(c), countable additivity finite or countably infinite; discrete case P(A)=Σf(x), Σf=1; complement, difference and proper difference rules, increasing property and P(A)≤1; Boole and Bonferroni inequalities, two-event bounds; partition rule; inclusion-exclusion for two, three and n events, general Bonferroni inequalities for truncated sums, read 2026-12-19, sha256:381bc53d4a8e0bf0259a5ce1093eb2d759a56e205c38c362ddb3b1a03879c7e6 — https://www.randomservices.org/random/prob/Probability.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.0 §9 Measure Spaces: counting measure # is a positive measure; inclusion-exclusion for measures generalises the counting-measure formula, read 2026-12-19, sha256:28618b98aff6138228e74c519e5157f40f539f52ca70cade88fb7cdeb3986eab — https://www.randomservices.org/random/foundations/Measure.html"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 (sample space, outcomes, every subset an event), Def. 1.2 (P(E)=Σ m(ω)), Ex. 1.6-1.9, set operations with inclusive 'or' and Fig. 1.7, Thm 1.1 (P(E)≥0, P(Ω)=1, monotonicity, disjoint additivity, complement with proof), Thm 1.2, Thm 1.3, Cor. 1.1, Thm 1.4 with proof 'added twice … subtracted once' and A∩B=∅ reduction (pp.18-24, PDF pp.26-32), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.1 A Counting Technique N=n1·n2·…·nr (p.76, PDF p.84); §3.2 Ex. 3.5 subsets of {a,b,c} and Cor. 3.5 a set of n elements has 2^n subsets (pp.93, 104, PDF pp.101, 112); Thm 3.8 Inclusion-Exclusion Principle with sign pattern (p.104, PDF p.112), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Encyclopedia of Mathematics, Set function: finitely additive, μ(∪E_i) = Σμ(E_i) for every finite collection of disjoint sets, read 2027-01-02, sha256:f0837b49c035b46c87b083b5c26fe0b32de183e06d3831cde807fcf5dbd2ac72 — https://encyclopediaofmath.org/wiki/Set_function"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Set Function.md
---

![[Media/Figures/Set_Function.svg|340]]

A **Set Function** is a function whose input is a set and whose output is a real number. A set function $f$ defined on a collection $\mathcal{F}$ of sets is written

> $$f : \mathcal{F} \to \mathbb{R}$$

- $\mathbb{R}$ is the set of real numbers.

A [[Probability|probability]] $P$ is a set function whose collection is the [[Event|events]] of a [[Sample Space|sample space]] $S$.

> [!example]- A fair die is rolled. What number does the probability set function $P$ assign to the event $E = \{2, 4, 6\}$? {Example}
> - The input of $P$ is the whole event $E$, not a single outcome.
> - The 6 outcomes are equally likely, so $P(E) = \frac{|E|}{|S|} = \frac{3}{6} = 0.5$.
> - $P$ assigns a number in the same way to each of the $2^6 = 64$ [[Combination#Number of subsets of a set|subsets]] of $S = \{1, 2, 3, 4, 5, 6\}$.

## Additive set functions

A set function $f$ is **additive** when, for any two sets $E$ and $F$ in $\mathcal{F}$ with no element in common, the number it assigns to their union is

> $$
> \begin{aligned}
> & f(E \cup F) = f(E) + f(F) \\
> & \text{if } E \cap F = \varnothing
> \end{aligned}
> $$

The number of elements in a set, $|E|$, is an additive set function. So is a probability, whose additivity is the third of the [[Axioms of Probability|axioms of probability]].

> [!example]- What is the probability that a client chosen at random has at least one policy? {Example}
> An agent has 100 clients. 35 have only an auto policy, 20 have only a homeowners policy and 25 have both.
>
> > [!answer]-
> > - The three groups have no client in common, so their counts add.
> > - The number of clients with at least one policy is $35 + 20 + 25 = 80$.
> > - Each of the 100 clients is equally likely to be chosen, so the probability is $\frac{80}{100} = 0.8$.

> [!example]- Let $g(E) = 1$ if a set $E$ has at least one element, and $g(E) = 0$ if $E$ is empty. Is $g$ additive? {Example}
> - $g$ is a set function, because it assigns one real number to each set.
> - Take $E = \{1\}$ and $F = \{2\}$, which have no element in common.
> - $g(E) + g(F) = 1 + 1 = 2$, but $g(E \cup F) = g(\{1, 2\}) = 1$.
> - $g$ is not additive.

> [!trap] Adding sets that overlap
> Additivity holds only for sets with no element in common. If 60 clients have auto and 45 have homeowners, $60 + 45 = 105$ counts the 25 clients with both twice. The count with at least one policy is $60 + 45 - 25 = 80$, by the [[Probability Addition Rule|addition rule]].
