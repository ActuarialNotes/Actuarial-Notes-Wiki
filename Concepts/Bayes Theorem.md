---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-19
  last_checked_by: agent:validate-v1
  content_hash: sha256:b301f910c6f97ac95c0d0b9154c62a470a4a983cc1af16d60d83d1284b1de260
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 Bayes' Formula: hypotheses partition Ω, prior, evidence P(E|H_i), posterior; eqs (4.1)-(4.3) and Bayes' formula (pp.145-146, PDF pp.153-154), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §5.1 Poisson distribution P(X=k)=λ^k e^{-λ}/k! eq. (5.2) (p.189, PDF p.197), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Probability Spaces > Conditional Probability: law of total probability over a partition, Bayes' theorem, P(A_j) prior and P(A_j|B) posterior, read 2026-12-19, sha256:32cfb9e6dc98cf7d7e99ddef2a57d71822ec0a4ba5374097807f548ea3566079 — https://www.randomservices.org/random/prob/Conditional.html"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.4.3 Bayes' Rule (partition, LTP denominator), read 2026-12-19, sha256:42c2f32ecb7bcf8af48aa02b046c7b1ac1a2231a35d5d6d802cc6486dc15d26f — https://www.probabilitycourse.com/chapter1/1_4_3_bayes_rule.php"
    - "Orloff & Bloom, MIT 18.05 (Spring 2022) Class 11 reading, Bayesian Updating with Discrete Priors, pp.1-2: Bayes' theorem inverts conditional probabilities; prior, likelihood P(D|H), posterior, read 2026-12-19, sha256:e57d4510ef2fc02efcb9a1cfb92323dfc1c0930f7abb6042af6a8b0f253ae771 — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class11-prep.pdf"
    - "SOA Exam P Sample Solutions (2026-05 file, re-issued), Q306 solution, PDF p.84: Bayes with survival likelihoods P(T>1|H), P(T>1|A) for a policy still in force, read 2026-12-19, sha256:147ff95346ea891a1fc9e889f412701a3a41561dcd6f330d285422249ae25c84 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 outcome g (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Bayes Theorem.md
---

![[Media/Figures/Bayes_Theorem.svg|340]]

**Bayes' Theorem** is the rule that reverses a [[Conditional Probability|conditional probability]]: it finds $P(F \mid E)$ from $P(E \mid F)$. For [[Event|events]] $E$ and $F$ with $P(E) > 0$, the probability of $F$ given $E$ is

> $$P(F \mid E) = \frac{P(E \mid F)\,P(F)}{P(E)}$$

- $P(F)$ is the **prior** probability of $F$, before $E$ is observed.
- $P(F \mid E)$ is the **posterior** probability of $F$, after $E$ is observed.
- $P(E \mid F)$ is the **likelihood** of $E$ when $F$ holds.

> [!example]- What is the probability that they are high-risk? {Example}
> 20% of an insurer's policyholders are high-risk and 80% are low-risk. A high-risk policyholder files a claim with probability 0.40, and a low-risk one with probability 0.10. A policyholder files a claim.
>
> > [!answer]-
> > - Let $F$ be "is high-risk" and $E$ be "files a claim", so $P(F) = 0.20$ and $P(E \mid F) = 0.40$.
> > - By the [[The Law of Total Probability|law of total probability]], $P(E)$ is $0.40(0.20) + 0.10(0.80)$, which is $0.16$.
> > - $P(F \mid E) = \frac{0.40 \times 0.20}{0.16} = 0.50$.
> > - The claim raised the probability of high-risk from the prior 0.20 to the posterior 0.50.

## Bayes' theorem for a partition

When the events $F_1, F_2, \ldots, F_n$ partition the sample space, the probability of $F_j$ given $E$ is

> $$P(F_j \mid E) = \frac{P(E \mid F_j)\,P(F_j)}{\sum_{i=1}^{n} P(E \mid F_i)\,P(F_i)}$$

- $F_1, \ldots, F_n$ are [[Mutually Exclusive Events|mutually exclusive]] and exhaustive: every outcome is in exactly one of them.

The denominator is $P(E)$, found by the law of total probability. The likelihood $P(E \mid F_i)$ can come from each class's distribution: a Poisson probability for a claim count, or a survival probability $P(T > t)$ for "still in force at time $t$".

> [!example]- What is the probability that the driver has mean 3? {Example}
> 60% of drivers have a Poisson claim count with mean 1, and 40% have mean 3. A driver has exactly 2 claims.
>
> > [!answer]-
> > - The likelihood of 2 claims is $\frac{e^{-1}\,1^2}{2!} = 0.1839$ for mean 1 and $\frac{e^{-3}\,3^2}{2!} = 0.2240$ for mean 3.
> > - $P(E)$ is $0.60(0.1839) + 0.40(0.2240)$, which is $0.2000$.
> > - The probability that the driver has mean 3 is $\frac{0.40 \times 0.2240}{0.2000} = 0.448$.

> [!trap] Reading the likelihood as the posterior
> A test flags 95% of defective items and 10% of good ones, and 2% of items are defective. "Flags 95% of defective items" is $P(\text{flagged} \mid \text{defective})$, not $P(\text{defective} \mid \text{flagged})$. The posterior is $\frac{0.95 \times 0.02}{0.95 \times 0.02 + 0.10 \times 0.98} = 0.162$, far below 0.95.
