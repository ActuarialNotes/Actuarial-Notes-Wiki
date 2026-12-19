---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-19
  last_checked_by: agent:validate-v1
  content_hash: sha256:983bcd34be761fdc0a9ac3353ab5396f7d5f6c9280cf468bd98253df83e15b85
  sources:
    - "Levin, Discrete Mathematics: An Open Introduction (4th ed.), §0.1 What is Discrete Mathematics? (discrete: individually separate and distinct, contrasted with the intervals of calculus), read 2026-12-19, sha256:11511f879a6cb3887ecff7c40d43fc3530114a05ecfea116899638d458534ef9 — https://discrete.openmathbooks.org/dmoi4/sec_intro-intro.html"
    - "Levin, Discrete Mathematics: An Open Introduction (4th ed.), §1.2 Implications: the only way for P→Q to be false is P true and Q false; Def. 1.2.7 converse Q→P and contrapositive ¬Q→¬P; a true statement with a false converse, read 2026-12-19, sha256:24f04c0c1c2fc88f3fb35fd7b68dfdacc4c5feca115810a4e0d84de7ed130bb5 — https://discrete.openmathbooks.org/dmoi4/sec_logic-implications.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Foundations > Sets: A⊆B iff x∈A ⇒ x∈B; B^c⊆A^c is the contrapositive and equivalent, read 2026-12-19, sha256:88ae6adae225bb78dcf149c6e9807cc4de3d615bf803a343f73b387d3729824a — https://www.randomservices.org/random/foundations/Sets.html"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.2 Example 3.5 and binomial coefficients, a set of n elements has 2^n subsets (p.93, PDF p.101), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 learning objective 'basic concepts of probability and discrete mathematics' and outcomes a-b (PDF p.2); Topic 2 discrete univariate distributions (PDF p.3), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Discrete Mathematics.md
---

![[Media/Figures/Discrete_Mathematics.svg|340]]

**Discrete Mathematics** is the branch of mathematics that studies countable, separate objects, such as sets, whole numbers and finite arrangements. In probability, it describes [[Event|events]] as sets and counts the outcomes in them.

Exam P uses three parts of it:

- [[Set Theory]] writes an event described in words as a set.
- [[Combinatorics]] counts the outcomes in an event without listing them.
- Sums over discrete values give the probabilities and means of a [[Discrete Random Variable|discrete random variable]].

> [!example]- If a policy is chosen at random from all possible policies, what is the probability that it has exactly 2 coverages? {Example}
> An insurer offers 4 optional coverages, and a policy may include any of them.
>
> > [!answer]-
> > - Each coverage is in or out of a policy, so there are $2^4 = 16$ possible policies, one for each [[Combination#Number of subsets of a set|subset]] of the 4 coverages.
> > - The policies with exactly 2 coverages are the combinations of 2 coverages from 4, $\binom{4}{2} = 6$.
> > - The [[Probability|probability]] is $\frac{6}{16} = 0.375$.

## Conditional statements

A statement "if $E$, then $F$" says that every outcome in $E$ is also in $F$:

> $$E \subseteq F$$

The statement fails only when $E$ occurs and $F$ does not. Its **contrapositive**, "if not $F$, then not $E$", is the same statement, $F^c \subseteq E^c$.

> [!example]- How many of the 16 possible policies are allowed? {Example}
> An insurer offers 4 optional coverages, and every policy with flood coverage must also have fire coverage.
>
> > [!answer]-
> > - The rule fails only for a policy with flood and without fire.
> > - In such a policy the other 2 coverages are free, so there are $2^2 = 4$ of them.
> > - The allowed policies number $16 - 4 = 12$.

> [!trap] Reversing "if … then"
> "If flood, then fire" does not mean "if fire, then flood". A policy may have fire coverage without flood coverage. Only the contrapositive, "if no fire, then no flood", says the same thing.
