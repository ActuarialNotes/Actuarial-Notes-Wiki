---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-19
  last_checked_by: agent:validate-v1
  content_hash: sha256:d28a4d78366e265902a1a6a2d3ed6191e7acd700dcdb09020cf752f72aff5f71
  sources:
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2.1 Venn Diagrams: big rectangle = universal set S, each set a closed region, read 2026-12-19, sha256:bc3feaa149d5a1a5eb78553c6e6772c8636a2d29766c39a6fa6c5472eb9018d8 — https://www.probabilitycourse.com/chapter1/1_2_1_venn.php"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2.2 Set Operations: union, intersection, complement, difference A−B=A∩B^c, mutually exclusive = disjoint, partition, De Morgan's law, read 2026-12-19, sha256:f21652f4149e6fa0fcf85327cb70c6b407f645b4184c093697656d2bc56f953a — https://www.probabilitycourse.com/chapter1/1_2_2_set_operations.php"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.0 §1 Sets: a set is a collection of objects determined by its elements, x∈S, subset, universal set, Venn diagrams, De Morgan's laws, symmetric difference as exclusive or, partitions, read 2026-12-19, sha256:88ae6adae225bb78dcf149c6e9807cc4de3d615bf803a343f73b387d3729824a — https://www.randomservices.org/random/foundations/Sets.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §3 Probability Measures: Kolmogorov axioms (a)-(c), countable additivity finite or countably infinite; discrete case P(A)=Σf(x), Σf=1; complement, difference and proper difference rules, increasing property and P(A)≤1; Boole and Bonferroni inequalities, two-event bounds; partition rule; inclusion-exclusion for two, three and n events, general Bonferroni inequalities for truncated sums, read 2026-12-19, sha256:381bc53d4a8e0bf0259a5ce1093eb2d759a56e205c38c362ddb3b1a03879c7e6 — https://www.randomservices.org/random/prob/Probability.html"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 (sample space, outcomes, every subset an event), Def. 1.2 (P(E)=Σ m(ω)), Ex. 1.6-1.9, set operations with inclusive 'or' and Fig. 1.7, Thm 1.1 (P(E)≥0, P(Ω)=1, monotonicity, disjoint additivity, complement with proof), Thm 1.2, Thm 1.3, Cor. 1.1, Thm 1.4 with proof 'added twice … subtracted once' and A∩B=∅ reduction (pp.18-24, PDF pp.26-32), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.3.3 Finding Probabilities: complement rule, P(∅)=0, P(A)≤1, P(A−B)=P(A)−P(A∩B), inclusion-exclusion n=2, A⊂B ⇒ P(A)≤P(B), each proved from the axioms, read 2026-12-19, sha256:3db4c8fa361d352ef024f812ae63fdc781e28c56014fe18643c8d7e806126ab5 — https://www.probabilitycourse.com/chapter1/1_3_3_finding_probabilities.php"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Venn Diagram.md
---

![[Media/Figures/Venn_Diagram.svg|340]]

A **Venn Diagram** is a picture of [[Event|events]] in a [[Sample Space|sample space]]: a rectangle for the sample space $S$ and a circle inside it for each event. The circles cut the rectangle into regions with no outcome in common, so the [[Probability|probability]] of an event is the sum of the probabilities of the regions inside it.

Two events $E$ and $F$ cut $S$ into four regions:

| Region | Event |
| --- | --- |
| in both $E$ and $F$ | $E \cap F$ |
| in $E$ only | $E \cap F^c$ |
| in $F$ only | $E^c \cap F$ |
| in neither | $(E \cup F)^c$ |

The circle for $E$ holds the region in $E$ only and the region in both, so the probability of the region in $E$ only is

> $$P(E \cap F^c) = P(E) - P(E \cap F)$$

The region in neither is the complement of the union, so by the [[Axioms of Probability#The complement rule|complement rule]] its probability is

> $$P\big((E \cup F)^c\big) = 1 - P(E \cup F)$$

A count of people in each region works the same way as a probability. Dividing each count by the total gives the region's probability.

> [!example]- How many policyholders are in each region of the Venn diagram? {Example}
> An insurer has 100 policyholders. 70 have an auto policy, 40 have a homeowners policy and 20 have both.
>
> > [!answer]-
> > - Let $E$ be "has an auto policy" and $F$ be "has a homeowners policy".
> > - The region in both is given directly: 20.
> > - The auto circle's 70 includes the 20 in both, so auto only is $70 - 20 = 50$.
> > - Homeowners only is $40 - 20 = 20$.
> > - The union is $50 + 20 + 20 = 90$, the same as $70 + 40 - 20$ by the [[Probability Addition Rule|addition rule]].
> > - Neither is $100 - 90 = 10$.
> >
> > | Region | Policyholders |
> > | --- | --- |
> > | auto only | 50 |
> > | both | 20 |
> > | homeowners only | 20 |
> > | neither | 10 |

## Exactly one of two events

The event that exactly one of $E$ and $F$ occurs is the two "only" regions together. Its probability is

> $$P(\text{exactly one of } E, F) = P(E) + P(F) - 2P(E \cap F)$$

The event that at least one of $E$ and $F$ occurs is their union $E \cup F$. The event that at most one occurs is the complement of $E \cap F$.

> [!example]- What is the probability that a policyholder chosen at random has exactly one of the two policies? {Example}
> An insurer has 100 policyholders. 70 have an auto policy, 40 have a homeowners policy and 20 have both.
>
> > [!answer]-
> > - Let $E$ be "has an auto policy" and $F$ be "has a homeowners policy", so $P(E) = 0.70$, $P(F) = 0.40$ and $P(E \cap F) = 0.20$.
> > - The two "only" regions hold $50 + 20 = 70$ policyholders, which agrees with the formula.
> > - The probability of exactly one policy is $0.70 + 0.40 - 2(0.20) = 0.70$.

## Venn diagrams of three events

Three events $E$, $F$ and $G$ cut $S$ into eight regions: three in one event only, three in exactly two events, one in all three, and one outside all three. The probability of $E$ is the sum of the four regions inside its circle:

> $$
> \begin{aligned}
> P(E) = {} & P(E \cap F^c \cap G^c) \\
> & + P(E \cap F \cap G^c) \\
> & + P(E \cap F^c \cap G) \\
> & + P(E \cap F \cap G)
> \end{aligned}
> $$

Fill a three-event diagram from the centre out. Give each unknown region a symbol, and write each total the question gives as a sum of regions.

> [!example]- How many read exactly two papers, and how many read none? {Example}
> In a group of 120 people, 50 read paper $X$, 45 read $Y$ and 40 read $Z$. 20 read only $X$, 25 only $Y$, 15 only $Z$, and 5 read all three.
>
> > [!answer]-
> > - Let $a$, $b$ and $c$ be the numbers who read only $X$ and $Y$, only $X$ and $Z$, and only $Y$ and $Z$.
> > - Each paper's total is the sum of its four regions: $20 + a + b + 5 = 50$, $25 + a + c + 5 = 45$ and $15 + b + c + 5 = 40$.
> > - So $a + b = 25$, $a + c = 15$ and $b + c = 20$.
> > - Adding the three gives $2(a + b + c) = 60$, so $a + b + c = 30$ read exactly two papers.
> > - The seven regions inside the circles hold $20 + 25 + 15 + 30 + 5 = 95$ people, so $120 - 95 = 25$ read none.

> [!trap] A pairwise count used as an "exactly two" region
> "30 read $X$ and $Y$" includes the people who read all three papers. If 5 read all three, the region for $X$ and $Y$ only is $30 - 5 = 25$. Putting 30 in that region counts the centre twice.
