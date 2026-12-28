---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-28
  last_checked_by: agent:validate-v1
  content_hash: sha256:4728f91e27bafea6d7be4909ae203ce89e8970e502ca348ba6bf7a3e8fbd25a8
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.1 A Counting Technique N=n1·n2·…·nr (p.76, PDF p.84); §3.2 Ex. 3.5 subsets of {a,b,c} and Cor. 3.5 a set of n elements has 2^n subsets (pp.93, 104, PDF pp.101, 112); Thm 3.8 Inclusion-Exclusion Principle with sign pattern (p.104, PDF p.112), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §3 Probability Measures: Kolmogorov axioms (a)-(c), countable additivity finite or countably infinite; discrete case P(A)=Σf(x), Σf=1; complement, difference and proper difference rules, increasing property and P(A)≤1; Boole and Bonferroni inequalities, two-event bounds; partition rule; inclusion-exclusion for two, three and n events, general Bonferroni inequalities for truncated sums, read 2026-12-19, sha256:381bc53d4a8e0bf0259a5ce1093eb2d759a56e205c38c362ddb3b1a03879c7e6 — https://www.randomservices.org/random/prob/Probability.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.0 §9 Measure Spaces: counting measure # is a positive measure; inclusion-exclusion for measures generalises the counting-measure formula, read 2026-12-19, sha256:28618b98aff6138228e74c519e5157f40f539f52ca70cade88fb7cdeb3986eab — https://www.randomservices.org/random/foundations/Measure.html"
    - "SOA, Exam P Sample Solutions (2026-05 file, re-issued: sha256 differs from earlier log entries), Q1 solution p.2: Pr(G∪B∪S)=0.28+0.29+0.19−0.14−0.10−0.12+0.08=0.48, read 2026-12-19, sha256:147ff95346ea891a1fc9e889f412701a3a41561dcd6f330d285422249ae25c84 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf"
    - "CAS, Exam MAS-I Content Outline 2026 (re-issued file: sha256 differs from the 2026-11-06 log entry), PDF p.6: Ross, Introduction to Probability Models (11th-13th ed.), Sections 9.1-9.6 on the syllabus, read 2026-12-19, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Ross, Introduction to Probability Models, 12th ed., printed Contents (TU Ilmenau scan via GBV), PDF p.6: 9.2.1 Minimal Path and Minimal Cut Sets, 9.4 Bounds on the Reliability Function, 9.4.1 Method of Inclusion and Exclusion, read 2026-12-19, sha256:0c754803d244fd8e3d9343742c99e98ded9a331894a833711e17b018622023dc — https://www.gbv.de/dms/ilmenau/toc/1665053453.PDF"
    - "Xing, ECE544 Lecture 11 Reliability Block Diagrams (UMass Dartmouth, Fall 2022), PDF p.9 (cut sets, minimal cut sets) and p.11 (system failure = all basic events in one or more mincuts occur; inclusion/exclusion), read 2026-12-19, sha256:725a5930f8439e9627f9139b86e6a48341b4f0b0b56f6b4330ad3e3d801f1c97 — https://xingteaching.sites.umassd.edu/files/2022/10/Lecture11-s.pdf"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "CAS, Exam MAS-I Content Outline 2026, PDF p.6: Ross, Introduction to Probability Models, Sections 9.1-9.6, read 2026-12-28, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Xing, ECE544 Lecture 11 Reliability Block Diagrams (UMass Dartmouth, Fall 2022), PDF p.9 (minimal cut sets) and p.11 (system failure is the union over minimal cut sets, computed by inclusion/exclusion), read 2026-12-28, sha256:725a5930f8439e9627f9139b86e6a48341b4f0b0b56f6b4330ad3e3d801f1c97 — https://xingteaching.sites.umassd.edu/files/2022/10/Lecture11-s.pdf"
    - "SOA, Probability Exam (Exam P) syllabus, January 2027, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-28, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Inclusion-Exclusion Principle.md
---

![[Media/Figures/Inclusion-Exclusion_Principle.svg|340]]

The **Inclusion-Exclusion Principle** gives the [[Probability|probability]] of a union of overlapping [[Event|events]]. It adds the probabilities of the single events, subtracts those of the intersections of two, adds those of the intersections of three, and so on. For two events, it is the [[Probability Addition Rule|addition rule]]. For three events $E$, $F$ and $G$, the probability that at least one occurs is

> $$
> \begin{aligned}
> & P(E \cup F \cup G) \\
> &= P(E) + P(F) + P(G) \\
> &\quad - P(E \cap F) \\
> &\quad - P(E \cap G) \\
> &\quad - P(F \cap G) \\
> &\quad + P(E \cap F \cap G)
> \end{aligned}
> $$

The same formula counts the elements of a union of sets, with $|E|$ in place of $P(E)$.

> [!idea] The idea
> An outcome in all three events is added three times by the single events, subtracted three times by the pairs and added back once by the triple, so it is counted exactly once.

> [!example]- How many hold none of the three? {Example}
> An insurer has 1,000 customers. 500 hold auto, 350 hold home and 200 hold life. 150 hold auto and home, 80 hold auto and life, 60 hold home and life, and 30 hold all three.
>
> > [!answer]-
> > - The single counts add to $500 + 350 + 200 = 1{,}050$.
> > - The pairwise counts add to $150 + 80 + 60 = 290$.
> > - The customers holding at least one policy number $1{,}050 - 290 + 30 = 790$.
> > - The customers holding none number $1{,}000 - 790 = 210$.

## Any number of events

For events $E_1, E_2, \ldots, E_n$, the probability that at least one occurs is

> $$
> \begin{aligned}
> & P\Big(\bigcup_{i=1}^{n} E_i\Big) \\
> &= \sum_{i} P(E_i) \\
> &\quad - \sum_{i<j} P(E_i \cap E_j) \\
> &\quad + \sum_{i<j<k} P(E_i \cap E_j \cap E_k) \\
> &\quad - \cdots \\
> &\quad + (-1)^{n+1}\, P(E_1 \cap \cdots \cap E_n)
> \end{aligned}
> $$

- The sum over $i<j$ runs over every pair of events, the sum over $i<j<k$ over every triple, and so on.

> [!example]- Four policyholders each file a claim with probability 0.1, independently. What is the probability that at least one files a claim? {Example}
> - Each single event has probability 0.1, and there are 4 of them: $4(0.1) = 0.4$.
> - Each of the $\binom{4}{2} = 6$ pairs has probability $0.1^2$, each of the 4 triples $0.1^3$, and all four $0.1^4$.
> - Adding the singles and triples and subtracting the pairs and the quadruple gives $0.4 - 0.06 + 0.004 - 0.0001$.
> - So $P(\text{at least one}) = 0.3439$.
> - This agrees with the [[Independent Events#At least one of several independent events|complement]], $1 - 0.9^4 = 0.3439$.

## Bounds on the probability of a union

When the higher intersections are unknown, stopping the sum early still bounds the union. Stopping after the single events gives an upper bound:

> $$P\Big(\bigcup_{i} E_i\Big) \le \sum_{i} P(E_i)$$

Stopping after the pairs gives a lower bound:

> $$P\Big(\bigcup_{i} E_i\Big) \ge \sum_{i} P(E_i) - \sum_{i<j} P(E_i \cap E_j)$$

> [!example]- For the 1,000 customers above, what bounds do the single and pairwise counts give on the probability of holding at least one policy? {Example}
> - The single events give the upper bound $\frac{1{,}050}{1{,}000} = 1.05$, which says nothing here.
> - The singles less the pairs give the lower bound $\frac{1{,}050 - 290}{1{,}000} = 0.76$.
> - The exact probability, with the triple added back, is $0.79$.

> [!trap] The triple term left off
> Stopping after the pairwise subtractions undercounts the union by $P(E \cap F \cap G)$. On the customer example, it gives 760 customers with at least one policy instead of 790.

## On other exams

Exam MAS-I uses the bounds above for the probability that a system of components fails, where failure is a union of events, one for each minimal cut set.
