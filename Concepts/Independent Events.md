---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:90666e5b88e56f1e628af55232955ced81a8845bdf27d868bbcd8ede10f15d89
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 conditional probability P(F|E)=P(F∩E)/P(E) for P(E)>0 (pp.133-134, PDF pp.141-142); Def. 4.1, Thm 4.1 P(E∩F)=P(E)P(F), Ex. 4.7-4.9, Def. 4.2 mutual independence over every subset and over any mix of events and complements, Exercise 7 (two tosses: heads first, heads second, tosses match — pairwise independent but not independent) (pp.139-141, 151, PDF pp.147-149, 159), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §5 Independence: P(A∩B)=P(A)P(B), equivalent to P(A|B)=P(A) when both positive; disjoint events with positive probability are dependent; complements of independent events independent; collection independent if product holds for every finite subcollection, stronger than pairwise; reliability: series p1p2…pn, parallel 1−(1−p1)…(1−pn), read 2026-12-19, sha256:5f47788c1c3a1a7a6b7b916b9d339bb59184c723dc6d2ccd05fd1a11639054c9 — https://www.randomservices.org/random/prob/Independence.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §3 Probability Measures: Kolmogorov axioms (a)-(c), countable additivity finite or countably infinite; discrete case P(A)=Σf(x), Σf=1; complement, difference and proper difference rules, increasing property and P(A)≤1; Boole and Bonferroni inequalities, two-event bounds; partition rule; inclusion-exclusion for two, three and n events, general Bonferroni inequalities for truncated sums, read 2026-12-19, sha256:381bc53d4a8e0bf0259a5ce1093eb2d759a56e205c38c362ddb3b1a03879c7e6 — https://www.randomservices.org/random/prob/Probability.html"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Ch.1 §5 Independence, Reliability: series p1p2⋯pn, parallel 1 − (1 − p1)⋯(1 − pn), read 2027-01-02, sha256:5f47788c1c3a1a7a6b7b916b9d339bb59184c723dc6d2ccd05fd1a11639054c9 — https://www.randomservices.org/random/prob/Independence.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Independent Events.md
---

![[Media/Figures/Independent_Events.svg|340]]

**Independent Events** are [[Event|events]] for which knowing that one occurred does not change the [[Probability|probability]] of the other. Two events $E$ and $F$ are independent when the probability that both occur is

> $$P(E \cap F) = P(E)\,P(F)$$

When $P(F) > 0$, this is the same as $P(E \mid F) = P(E)$, the [[Conditional Probability|conditional probability]] of $E$ given $F$.

> [!example]- Are being young and having a claim independent? {Example}
> 30% of an insurer's drivers are young, 13% have a claim, and 6% are young and have a claim.
>
> > [!answer]-
> > - Let $E$ be "young" and $F$ be "has a claim".
> > - Independence would need $P(E \cap F) = 0.30 \times 0.13 = 0.039$.
> > - The actual $P(E \cap F) = 0.06$ is larger, so the events are not independent. Young drivers have claims more often.

## Complements of independent events

If $E$ and $F$ are independent, so are $E$ and $F^c$, $E^c$ and $F$, and $E^c$ and $F^c$. So the probability that neither occurs is

> $$P(E^c \cap F^c) = \big(1 - P(E)\big)\big(1 - P(F)\big)$$

> [!example]- What is the probability that at least one of them files a claim? {Example}
> Two drivers are insured separately. Ana files a claim with probability 0.2 and Ben with probability 0.1, independently.
>
> > [!answer]-
> > - Neither files a claim with probability $(1 - 0.2)(1 - 0.1) = 0.72$.
> > - "At least one" is the complement of "neither", so its probability is $1 - 0.72 = 0.28$.

## Mutually independent events

Events $E_1, E_2, \ldots, E_n$ are **mutually independent** when the product rule holds for every group of them. In particular, the probability that all of them occur is

> $$
> \begin{aligned}
> & P(E_1 \cap E_2 \cap \cdots \cap E_n) \\
> & \quad = P(E_1)\,P(E_2) \cdots P(E_n)
> \end{aligned}
> $$

The rule applies to any mix of events and complements, so a sequence of independent trials has the product of its trials' probabilities.

> [!example]- What is the probability of no accident in years 1 and 2 and an accident in year 3? {Example}
> A driver has an accident in a year with probability 0.1, independently from year to year.
>
> > [!answer]-
> > - No accident in a year has probability $1 - 0.1 = 0.9$.
> > - The three years are independent, so the probability is $0.9 \times 0.9 \times 0.1 = 0.081$.

Independence of every pair is not enough for mutual independence.

> [!example]- Are $E$, $F$ and $G$ mutually independent? {Example}
> A fair coin is tossed twice. Let $E$ be "the first toss is heads", $F$ be "the second toss is heads" and $G$ be "the two tosses match".
>
> > [!answer]-
> > - Each event has probability $\frac{1}{2}$.
> > - Each pair occurs together only on $(H, H)$, with probability $\frac{1}{4}$, which is $\frac{1}{2} \times \frac{1}{2}$. Every pair is independent.
> > - All three occur only on $(H, H)$, so $P(E \cap F \cap G) = \frac{1}{4}$.
> > - The product rule would need $\frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{8}$, so the three events are not mutually independent.

## At least one of several independent events

If each of $n$ independent events has probability $p$, none of them occurs with probability $(1 - p)^n$. So the probability that at least one occurs is

> $$P(\text{at least one}) = 1 - (1 - p)^n$$

> [!example]- Five independent losses each exceed a deductible with probability 0.3. What is the probability that at least one exceeds it? {Example}
> - No loss exceeds the deductible with probability $0.7^5 = 0.16807$.
> - At least one exceeds it with probability $1 - 0.16807 = 0.83193$.

> [!trap] "At least one" as $np$
> Adding the probabilities gives $5 \times 0.3 = 1.5$, which is not a probability. The sum counts every overlap more than once. Use 1 minus the probability of none.

## Reliability of a system of independent components

A system built from independent components works with a probability, its **reliability**, that is a product. If component $i$ works with probability $r_i$, a series system works only if every component works:

> $$\text{Series: } r_1\,r_2 \cdots r_n$$

A parallel system fails only if every component fails, so it works with probability

> $$
> \begin{aligned}
> & \text{Parallel:} \\
> & 1 - (1 - r_1)(1 - r_2) \cdots (1 - r_n)
> \end{aligned}
> $$

> [!example]- Three independent components each work with probability 0.9. What is the reliability of the three in series, and in parallel? {Example}
> - In series, all three must work: $0.9^3 = 0.729$.
> - In parallel, all three must fail for the system to fail: $1 - 0.1^3 = 0.999$.
