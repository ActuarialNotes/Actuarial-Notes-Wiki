---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-28
  last_checked_by: agent:validate-v1
  content_hash: sha256:1b46f87380fac343182f876a3fa9663fd7149b8b9f89950f253019f48e3883bd
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 (sample space, outcomes, every subset an event), Def. 1.2 (P(E)=Σ m(ω)), Ex. 1.6-1.9, set operations with inclusive 'or' and Fig. 1.7, Thm 1.1 (P(E)≥0, P(Ω)=1, monotonicity, disjoint additivity, complement with proof), Thm 1.2, Thm 1.3, Cor. 1.1, Thm 1.4 with proof 'added twice … subtracted once' and A∩B=∅ reduction (pp.18-24, PDF pp.26-32), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.3 uniform m(ω)=1/n and Ex. 1.11 two dice, 36 ordered pairs, sum 7 = 6/36 (pp.25-26, PDF pp.33-34); Infinite Sample Spaces, countably infinite Ω={ω1,ω2,…}, Ex. 1.13 geometric sum (p.29, PDF p.37), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 conditional probability P(F|E)=P(F∩E)/P(E) for P(E)>0 (pp.133-134, PDF pp.141-142); Def. 4.1, Thm 4.1 P(E∩F)=P(E)P(F), Ex. 4.7-4.9, Def. 4.2 mutual independence over every subset and over any mix of events and complements, Exercise 7 (two tosses: heads first, heads second, tosses match — pairwise independent but not independent) (pp.139-141, 151, PDF pp.147-149, 159), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §3 Probability Measures: Kolmogorov axioms (a)-(c), countable additivity finite or countably infinite; discrete case P(A)=Σf(x), Σf=1; complement, difference and proper difference rules, increasing property and P(A)≤1; Boole and Bonferroni inequalities, two-event bounds; partition rule; inclusion-exclusion for two, three and n events, general Bonferroni inequalities for truncated sums, read 2026-12-19, sha256:381bc53d4a8e0bf0259a5ce1093eb2d759a56e205c38c362ddb3b1a03879c7e6 — https://www.randomservices.org/random/prob/Probability.html"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §3 Probability Measures: probability as a measure of how likely an event is, between 0 and 1; a function on events satisfying the axioms; long-term relative frequency and the law of large numbers, read 2026-12-28, sha256:381bc53d4a8e0bf0259a5ce1093eb2d759a56e205c38c362ddb3b1a03879c7e6 — https://www.randomservices.org/random/prob/Probability.html"
    - "SOA, Probability Exam (Exam P) syllabus, January 2027, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-28, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Probability.md
---

![[Media/Figures/Probability.svg|340]]

> [!why] What probability is for
> Probability is for making good decisions when you don't know what will happen. It gives each possible result a number that says how likely it is. You can't predict one coin flip, but over thousands of flips, about half land heads. The probability of heads, 0.5, describes that pattern. In the same way, an insurer can't know which houses will burn down this year, but it can estimate how many will.

A **Probability** is a number from 0 to 1 that measures how likely an [[Event|event]] is to occur. The probability of an event $E$ is written $P(E)$.

If all outcomes in a finite sample space $S$ are equally likely, then the probability of an event $E$ is

> $$P(E) = \frac{|E|}{|S|}$$

- $|E|$ is the number of outcomes in the event $E$.
- $|S|$ is the number of outcomes in the sample space $S$.

> [!example]- Two fair coins are flipped. What is the probability that both coins are heads? {Example}
> The sample space lists every outcome of the experiment:
>
> | Coin 1 | Coin 2 |
> | ------ | ------ |
> | T      | T      |
> | T      | H      |
> | H      | T      |
> | H      | H      |
>
> - Because the coins are fair and flipped independently, the 4 outcomes are equally likely, so $|S| = 4$.
> - The event that both coins are heads contains one outcome, $E = \{(H, H)\}$, so $|E| = 1$.
> - The probability that both coins are heads is $P(E) = \frac{1}{4} = 0.25$.

## When outcomes are not equally likely

When the outcomes of a finite sample space $S$ are not equally likely, the probability of an event $E$ is the sum of the probabilities of the outcomes in it:

> $$P(E) = \sum_{s \in E} P(\{s\})$$

- $s$ is an outcome in the event $E$.
- $P(\{s\})$ is the probability of the event containing the single outcome $s$.
- When every outcome is equally likely, each $P(\{s\}) = \frac{1}{|S|}$, and the sum is $\frac{|E|}{|S|}$.

> [!example]- A biased coin lands heads with probability 0.7. It is flipped twice, independently. What is the probability of exactly one head? {Example}
> The sample space and the probability of each outcome:
>
> | Outcome | Probability |
> | ------- | ----------- |
> | (T, T)  | $0.3 \times 0.3 = 0.09$ |
> | (T, H)  | $0.3 \times 0.7 = 0.21$ |
> | (H, T)  | $0.7 \times 0.3 = 0.21$ |
> | (H, H)  | $0.7 \times 0.7 = 0.49$ |
>
> - The event of exactly one head contains two outcomes: $E = \{(T, H), (H, T)\}$.
> - Adding the probabilities of the outcomes in $E$ gives $P(E) = 0.21 + 0.21 = 0.42$.

> [!trap] Choose the sample space carefully
> Sometimes outcomes look unequal only because of how the sample space was defined.
>
> For example, if two fair dice are rolled, then the sums $2, 3, \ldots, 12$ are **not** equally likely. A sum of 7 can happen 6 ways, while a sum of 2 can happen only 1 way.
>
> Using the 36 ordered pairs $(d_1, d_2)$ as the sample space makes the outcomes equally likely again, so $P(\text{sum} = 7) = \frac{6}{36} = \frac{1}{6}$.

## Probability as a set function

In general, probabilities are assigned by a [[Set Function|set function]] $P$ that maps each event $E$ in a [[Sample Space|sample space]] $S$ to a real number $P(E)$ between 0 and 1, and that satisfies the [[Axioms of Probability|axioms of probability]].
