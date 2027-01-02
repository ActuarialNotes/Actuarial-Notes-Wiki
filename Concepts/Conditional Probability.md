---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:5346e85fbd45788a2666b2fbf05cc8fdd8e28f73a19e0ca1cfd1a050d55037f3
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 Examples 4.1-4.2 'We consider E to be the new sample space', derivation c=1/P(E), P(F|E)=P(F∩E)/P(E) with P(E)>0 (pp.133-134, PDF pp.141-142), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 Def. 4.1 independence P(E|F)=P(E) (p.139, PDF p.147), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.4.0 Conditional Probability: Axiom 3 for disjoint events given C, P(A^c|C)=1−P(A|C), A⊂B gives P(A|B)=P(A)/P(B), chain rule P(A∩B)=P(B)P(A|B) (1.5), read 2026-12-19, sha256:710a9dc4a4649d3297aa9f12e83f4f17ac918720454ea919d507f7354e6c4150 — https://www.probabilitycourse.com/chapter1/1_4_0_conditional_probability.php"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.1.3 Conditioning and Independence: conditional PMF and E[X|A]=Σ x_i P_{X|A}(x_i), read 2026-12-19, sha256:150b7cd11102c665a7cf5bf0086fdcb1aae0fd06d5630615b454ef04d9135b79 — https://www.probabilitycourse.com/chapter5/5_1_3_conditioning_independence.php"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Probability Spaces > Conditional Probability: multiplication rule; Bayes' theorem as the reversal, read 2026-12-19, sha256:32cfb9e6dc98cf7d7e99ddef2a57d71822ec0a4ba5374097807f548ea3566079 — https://www.randomservices.org/random/prob/Conditional.html"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 outcomes e-g (PDF p.2), Topic 2 outcome b (PDF p.3), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Probability Spaces > Conditional Probability: how probabilities are updated in light of new information, read 2026-12-28, sha256:32cfb9e6dc98cf7d7e99ddef2a57d71822ec0a4ba5374097807f548ea3566079 — https://www.randomservices.org/random/prob/Conditional.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Games of Chance > Poker: the 52-card deck as 13 kinds by 4 suits, read 2026-12-28, sha256:658f51ec0a92d757ee6d9358b634243bc5b2467fde162d1e82728c2bf40f5703 — https://www.randomservices.org/random/games/Poker.html"
    - "FEMA, National Flood Insurance Program (floodsmart.gov), What's Your Flood Risk?, distance to rivers and other flooding sources listed among what sets a building's flood risk, read 2026-12-28, sha256:8eb354434fbb3fe44b9f41021cb5686037281998c68cbf191f3b8c708e2916e2 — https://www.floodsmart.gov/node/4024"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 conditional probability with E as the new sample space (pp.133-134, PDF pp.141-142), read 2026-12-28, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "SOA, Probability Exam (Exam P) syllabus, January 2027, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-28, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Conditional Probability: for P(B) > 0, A ⊆ B ⇒ P(A | B) = P(A)/P(B), read 2027-01-02, sha256:32cfb9e6dc98cf7d7e99ddef2a57d71822ec0a4ba5374097807f548ea3566079 — https://www.randomservices.org/random/prob/Conditional.html"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.4.0 Conditional Probability: Axiom 3 for disjoint events given B; P(A | B) = P(A)/P(B) when A is a subset of B, read 2027-01-02, sha256:72699e4ee6aef5388f2daef17d27be9a2a052c2f3a2a62ab9c85d4fd263ed057 — https://www.probabilitycourse.com/chapter1/1_4_0_conditional_probability.php"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Conditional Probability.md
---

![[Media/Figures/Conditional_Probability.svg|340]]

> [!why] What a conditional probability is for
> A conditional probability is for updating a probability when you learn something new. The probability that a card drawn from a 52-card deck is a king is 4 out of 52. If you then learn that the card is a jack, queen or king, the probability becomes 4 out of 12. In the same way, the probability of a flood claim goes up once an insurer learns that a house is beside a river.

A **Conditional Probability** is the probability that an [[Event|event]] $E$ occurs given that an event $F$ has occurred. If $P(F) > 0$, the conditional probability of $E$ given $F$ is

> $$P(E \mid F) = \frac{P(E \cap F)}{P(F)}$$

- $P(E \cap F)$ is the [[Probability|probability]] that both $E$ and $F$ occur.

> [!idea] The idea
> Knowing that $F$ occurred shrinks the [[Sample Space|sample space]] to $F$.

> [!example]- What is the probability that a young driver had a claim? {Example}
> An insurer covers 1,000 drivers. 300 are young, and 60 of the young drivers had a claim last year.
>
> > [!answer]-
> > - Let $E$ be "had a claim" and $F$ be "is young".
> > - $P(E \cap F) = \frac{60}{1{,}000} = 0.06$ and $P(F) = \frac{300}{1{,}000} = 0.30$.
> > - $P(E \mid F) = \frac{0.06}{0.30} = 0.20$.
> > - This is the same as $\frac{60}{300}$, the share of the young drivers who had a claim.

## The multiplication rule

Multiplying both sides by $P(F)$ gives the probability that both events occur:

> $$P(E \cap F) = P(E \mid F)\,P(F)$$

A statement such as "25% of those who insure a car also insure a home" gives a conditional probability, $P(\text{home} \mid \text{car}) = 0.25$. When $P(E \mid F) = P(E)$, knowing $F$ changes nothing, and $E$ and $F$ are [[Independent Events|independent]].

> [!example]- What is the probability that a policyholder insures both? {Example}
> 40% of policyholders insure a car, and 25% of those who insure a car also insure a home.
>
> > [!answer]-
> > - Let $F$ be "insures a car" and $E$ be "insures a home", so $P(F) = 0.40$ and $P(E \mid F) = 0.25$.
> > - $P(E \cap F) = 0.25 \times 0.40 = 0.10$.

## When one event contains the other

If every outcome of $E$ is also in $F$, $E \subseteq F$, then $E \cap F = E$, and

> $$P(E \mid F) = \frac{P(E)}{P(F)} \quad \text{if } E \subseteq F$$

> [!example]- A fair die is rolled and shows at least 4. What is the probability that it shows 6? {Example}
> - Let $E = \{6\}$ and $F = \{4, 5, 6\}$, so $E \subseteq F$.
> - $P(E \mid F) = \frac{1/6}{3/6} = \frac{1}{3}$.

## The rules of probability given an event

Given $F$, conditional probabilities follow the same rules as probabilities. For [[Mutually Exclusive Events|mutually exclusive]] events $E_1$ and $E_2$, the probability of their union given $F$ is the sum of their conditional probabilities given $F$:

> $$
> \begin{aligned}
> & P(E_1 \cup E_2 \mid F) \\
> & \quad = P(E_1 \mid F) + P(E_2 \mid F) \\
> & \text{if } E_1 \cap E_2 = \varnothing
> \end{aligned}
> $$

> [!example]- What is the probability that a policyholder with a claim is not middle-aged? {Example}
> Among policyholders with a claim, 30% are young, 50% are middle-aged and 20% are older.
>
> > [!answer]-
> > - The age classes are mutually exclusive.
> > - $P(\text{young or older} \mid \text{claim}) = 0.30 + 0.20 = 0.50$.

## Conditioning on a random variable

A condition on a [[Random Variable|random variable]] $X$ is an event such as $\{X > a\}$. For $b \ge a$, the event $\{X > b\}$ is contained in $\{X > a\}$, so

> $$P(X > b \mid X > a) = \frac{P(X > b)}{P(X > a)} \quad \text{for } b \ge a$$

The complement rule still holds inside the condition: $P(X \le b \mid X > a) = 1 - P(X > b \mid X > a)$.

> [!example]- A loss is uniform on $(0, 1{,}000)$. Given that it exceeds a deductible of 400, what is the probability that it is at most 800? {Example}
> - $P(X > 800) = 0.2$ and $P(X > 400) = 0.6$.
> - $P(X > 800 \mid X > 400) = \frac{0.2}{0.6} = \frac{1}{3}$.
> - The probability that the loss is at most 800 is $1 - \frac{1}{3} = \frac{2}{3}$.

## Expected value given an event

The [[Expected Value|expected value]] of a discrete random variable $X$ given an event $F$ weights each value by its probability within $F$:

> $$E[X \mid F] = \sum_x x \, \frac{P(\{X = x\} \cap F)}{P(F)}$$

> [!example]- What is the expected loss given that the loss is positive? {Example}
> A loss is 0, 100, 400 or 1,000 with probabilities 0.4, 0.3, 0.2 and 0.1.
>
> > [!answer]-
> > - The event $F$ is "the loss is positive", with $P(F) = 0.3 + 0.2 + 0.1 = 0.6$.
> > - The positive losses contribute $100(0.3)$, $400(0.2)$ and $1{,}000(0.1)$, which add to $210$.
> > - $E[X \mid F] = \frac{210}{0.6} = 350$.

> [!trap] Reading the condition backwards
> "20% of young drivers had a claim" is $P(\text{claim} \mid \text{young})$. "20% of drivers with a claim are young" is $P(\text{young} \mid \text{claim})$, a different number. When a question gives one and asks for the other, use [[Bayes Theorem|Bayes' theorem]].
