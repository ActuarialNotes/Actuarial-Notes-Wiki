# Answerability: Exam P-1 (SOA)

Run `answerability-20261228-p-soa64` · 64 questions checked of 64 attempted · cost $1.66

Each question's official solution was broken into the knowledge it uses (by a model that saw no study page), and each item was looked for on the pages the vault gives for the question. An item counts as taught only if a quote of the teaching passage is really on the page; the check is done in code. *Answerable* is necessary, not sufficient: a page can hold the formula and still not teach it well.

| Verdict | Questions | Share |
|---|---|---|
| **Answerable** — everything taught on a tagged page, one link away, on the exam's syllabus or on a prerequisite exam's page | 57 | 89% |
| **Untagged** — everything is in the vault, but some of it on a page neither tagged nor linked | 5 | 8% |
| **Gap** — something the solution uses is taught on no page | 2 | 3% |

Requirements: 231 — tagged 192 (83%), linked 19 (8%), syllabus 13 (6%), prerequisite 0 (0%), elsewhere 5 (2%), missing 2 (1%)
Not checked: 9 off syllabus.

## By sitting

A paper whose gaps far outrun the rest may test a reading the syllabus has since dropped.

| Sitting | Questions | Answerable | Untagged | Gap |
|---|---|---|---|---|
| Undated (samples and the vault's own) | 64 | 57 | 5 | 2 (3%) |

## Gaps, by the page that should teach them

Ranked by how many questions each page's gaps cost. The page is the one named for the item's concept; "no page" means the vault has no page by that name.

### `Concepts/Combinatorics.md` — 1 question(s)

- `p-690` (formula): The number of distinct ways to arrange n items in which some are identical is given by the multinomial coefficient n!/(n1! n2! ... nk!), which reduces to the binomial coefficient when there are two types.

### `Concepts/Mixture Distribution.md` — 1 question(s)

- `p-104` (procedure): For a payment with a point mass q at zero (no loss event), a percentile level p greater than q corresponds to the conditional percentile level (p − q)/(1 − q) of the distribution given that a loss event occurs, by the law of total probability.

## Tagging and linking gaps

The vault teaches what these questions need, but on a page the question isn't tagged with and its tagged pages don't link to. Adding the page to the question's `wiki_link` (or linking it from the tagged page) puts it in reach.

| Question | Pages that teach what it needs |
|---|---|
| `p-274` | Set Operations |
| `p-686` | Underwriting Profit |
| `p-701` | Geometric Progression |
| `p-729` | Geometric Progression |
| `p-731` | Standard Deviation (SD) |

## Taught only in a collapsed section

The passage that teaches these items sits inside a folded callout (a worked example, a table behind a toggle). A reader who skims never opens it.

| Page | Questions | Items |
|---|---|---|
| Mixture Distribution | 1 | For an exponential random variable with rate k, the survival function is P(T ≥ … |

## Every question

<details><summary><code>p-062</code> · answerable</summary>

Tagged pages: Exponential Distribution, Median

| Item | Kind | Status | Where |
|---|---|---|---|
| An exponential random variable with mean θ has survival function P(T > t) = e^(-t/θ), equivalently CDF F(t) = 1 - e^(-t/θ) for t ≥ 0. | formula | tagged | Exponential Distribution: “So the cumulative distribution function is $F(x) = 1 - e^{-x/\theta}$, and $P(a < X < b) = e^{-a/\t…” |
| The median of a continuous random variable is the value m at which the cumulative distribution function equals 0.5, so F(m) = 0.5. | definition | tagged | Median: “For a [[Continuous Random Variable\\|continuous]] $X$ with [[Cumulative Distribution Function (CDF)\…” |

</details>

<details><summary><code>p-101</code> · answerable</summary>

Tagged pages: Deductible, Exponential Distribution, Payment Random Variable, Variance

| Item | Kind | Status | Where |
|---|---|---|---|
| An exponential random variable with mean θ has variance θ². | fact | tagged | Exponential Distribution: “$$\text{Var}(X) = \theta^2$$” |
| With an ordinary deductible d, the insurer pays nothing if the loss X is at most d and pays X − d if the loss exceeds d. | definition | tagged | Deductible: “If the loss is at most $d$, the insurer pays nothing, and above $d$ it pays the excess $X - d$.” |
| The exponential distribution is memoryless: given that X exceeds d, the excess X − d is exponential with the same mean as X. | fact | tagged | Exponential Distribution: “So given $X > d$, the excess $X - d$ is again exponential with mean $\theta$.” |
| By the law of total expectation, a moment of the per-loss payment equals P(X > d) times the corresponding moment of the payment conditional… | formula | tagged | Deductible: “$$E[X - d \mid X > d] = \frac{E[(X - d)_+]}{P(X > d)}$$” |
| The variance of a random variable equals its second moment minus the square of its mean: Var(Y) = E[Y²] − (E[Y])². | formula | tagged | Variance: “$$\text{Var}(X) = E[X^2] - (E[X])^2$$” |

</details>

<details><summary><code>p-102</code> · answerable</summary>

Tagged pages: Variance for Conditional and Marginal Distributions, Poisson Distribution, Exponential Distribution, Compound Poisson Process

| Item | Kind | Status | Where |
|---|---|---|---|
| A Poisson random variable has variance equal to its mean. | fact | tagged | Poisson Distribution: “The mean and the variance of a Poisson random variable are both $\lambda$:” |
| An exponential random variable with mean θ has variance θ². | formula | tagged | Exponential Distribution: “$$\text{Var}(X) = \theta^2$$” |
| The law of total variance states that Var(X) = Var(E[X \| N]) + E[Var(X \| N)]. | formula | linked | Mixture Distribution: “$$\text{Var}(X) = E\left[\text{Var}(X \mid I)\right] + \text{Var}\left(E[X \mid I]\right)$$” |
| The variance of a sum of independent random variables is the sum of their variances. | fact | syllabus | Variance: “$$\text{Var}(aX + bY) = a^2\,\text{Var}(X) + b^2\,\text{Var}(Y)$$” |
| Multiplying a random variable by a constant a multiplies its variance by a². | fact | syllabus | Variance: “$$\text{Var}(aX + b) = a^2\,\text{Var}(X)$$” |

</details>

<details><summary><code>p-103</code> · answerable</summary>

Tagged pages: Variance for Conditional and Marginal Distributions, Binomial Distribution, Exponential Distribution, Coinsurance Percentage

| Item | Kind | Status | Where |
|---|---|---|---|
| The number of successes in a fixed number of independent trials, each with the same success probability, follows a binomial distribution. | fact | tagged | Binomial Distribution: “A **Binomial Distribution** is the distribution of the number of successes in $n$ independent trial…” |
| A binomial random variable with parameters n and p has mean np and variance np(1-p). | formula | tagged | Binomial Distribution: “$$\text{Var}(X) = np(1-p)$$” |
| An exponential random variable with mean θ has variance θ². | fact | tagged | Exponential Distribution: “$$\text{Var}(X) = \theta^2$$” |
| Multiplying a random variable by a constant c multiplies its mean by c and its variance by c². | fact | tagged | Coinsurance Percentage: “$$\text{Var}(Y) = \alpha^2\,\text{Var}\big((X - d)_+\big)$$” |
| When an insurer reimburses a proportion α of each loss, the unreimbursed amount retained by the insured is (1-α) times the loss. | procedure | tagged | Coinsurance Percentage: “The insured pays the deductible and the remaining share $1 - \alpha$ of the excess.” |
| The law of total variance states that Var(X) = Var(E[X\|N]) + E[Var(X\|N)]. | formula | linked | Mixture Distribution: “$$\text{Var}(X) = E\left[\text{Var}(X \mid I)\right] + \text{Var}\left(E[X \mid I]\right)$$” |
| For a random sum of N independent, identically distributed losses that are independent of N, the conditional mean given N is N·E[X] and the… | fact | tagged | Variance for Conditional and Marginal Distributions: “Given $N$, $E[S \mid N] = N\mu$ and $\text{Var}(S \mid N) = N\sigma^2$, so the law of total varianc…” |

</details>

<details><summary><code>p-104</code> · gap</summary>

Tagged pages: Percentile, Deductible, Exponential Distribution, Payment Random Variable

| Item | Kind | Status | Where |
|---|---|---|---|
| Under a policy with an ordinary deductible d, the insurer pays nothing if the loss is at most d and pays the loss minus d if the loss excee… | definition | tagged | Deductible: “If the loss is at most $d$, the insurer pays nothing, and above $d$ it pays the excess $X - d$.” |
| The 100p-th percentile of a random variable is the smallest value x at which the cumulative distribution function F(x) is at least p. | definition | tagged | Percentile: “The $100p$th percentile $x_p$ is the smallest value at which the [[Cumulative Distribution Function…” |
| For a payment with a point mass q at zero (no loss event), a percentile level p greater than q corresponds to the conditional percentile le… | procedure | missing |  |
| An exponential random variable with mean θ has cumulative distribution function F(x) = 1 − e^(−x/θ) for x ≥ 0. | formula | tagged | Exponential Distribution: “So the cumulative distribution function is $F(x) = 1 - e^{-x/\theta}$, and $P(a < X < b) = e^{-a/\t…” |
| Percentiles are preserved under non-decreasing transformations, so a percentile of the payment (X − d)+ equals the same percentile of the l… | fact | tagged | Percentile: “Under a deductible $d$, the payment percentile is $x_p - d$ when $x_p > d$, and 0 otherwise.” |

</details>

<details><summary><code>p-105</code> · answerable</summary>

Tagged pages: Hypergeometric Distribution, Combination

| Item | Kind | Status | Where |
|---|---|---|---|
| When n items are drawn at random without replacement from N items of which K have a given property, the number drawn with that property is … | formula | tagged | Hypergeometric Distribution: “A **Hypergeometric Distribution** is the distribution of the number of successes in a sample of $n$…” |
| The number of ways to choose k objects from n distinct objects without regard to order is C(n, k) = n! / (k! (n − k)!). | formula | tagged | Combination: “The number of combinations of $k$ objects chosen from $n$ distinct objects, $\binom{n}{k}$, read "$…” |

</details>

<details><summary><code>p-274</code> · untagged</summary>

Tagged pages: Conditional Probability, Probability Multiplication Rule, Probability Addition Rule

| Item | Kind | Status | Where |
|---|---|---|---|
| The multiplication rule gives the probability of an intersection as P(A ∩ B) = P(B \| A) P(A). | formula | tagged | Conditional Probability: “$$P(E \cap F) = P(E \mid F)\,P(F)$$” |
| The addition rule for two events is P(A ∪ B) = P(A) + P(B) − P(A ∩ B). | formula | tagged | Probability Addition Rule: “$$P(E \cup F) = P(E) + P(F) - P(E \cap F)$$” |
| By De Morgan's law, the event that neither A nor B occurs, A^c ∩ B^c, is the complement of A ∪ B. | fact | syllabus | Set Theory: “$$(E \cup F)^c = E^c \cap F^c$$” |
| The probability of the complement of an event is one minus the probability of the event. | formula | elsewhere | Set Operations: “The [[Axioms of Probability#The complement rule\\|complement rule]] gives the probability of "not $E…” |

</details>

<details><summary><code>p-681</code> · answerable</summary>

Tagged pages: Moments for Linear Combinations, Variance, Linear Combinations of Random Variables, Independent Random Variables

| Item | Kind | Status | Where |
|---|---|---|---|
| The expected value of a function g of a discrete random variable is the sum of g(x) times P(X = x) over all possible values x. | formula | linked | Expected Value: “$$E[g(X)] = \sum_x g(x)\,f(x)$$” |
| The variance of a random variable equals its second moment minus the square of its mean, Var(X) = E(X²) − [E(X)]². | formula | tagged | Variance: “$$\text{Var}(X) = E[X^2] - (E[X])^2$$” |
| The variance of a sum of independent random variables equals the sum of their variances. | fact | tagged | Variance: “$$\text{Var}(aX + bY) = a^2\,\text{Var}(X) + b^2\,\text{Var}(Y)$$” |

</details>

<details><summary><code>p-682</code> · answerable</summary>

Tagged pages: Conditional Probability, Binomial Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| The number of successes in a fixed number of independent trials, each with the same success probability, follows a binomial distribution. | fact | tagged | Binomial Distribution: “A **Binomial Distribution** is the distribution of the number of successes in $n$ independent trial…” |
| For a binomial random variable with n trials and success probability p, P(X = k) = C(n, k) p^k (1 − p)^(n − k). | formula | tagged | Binomial Distribution: “$$P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}$$” |
| The conditional probability of A given B is P(A \| B) = P(A ∩ B) / P(B), provided P(B) > 0. | formula | tagged | Conditional Probability: “$$P(E \mid F) = \frac{P(E \cap F)}{P(F)}$$” |
| If event A is a subset of event B, then A ∩ B = A, so P(A \| B) = P(A) / P(B). | fact | tagged | Conditional Probability: “If every outcome of $E$ is also in $F$, $E \subseteq F$, then $E \cap F = E$, and … $$P(E \mid F) =…” |
| The probability of an event equals one minus the probability of its complement, P(A) = 1 − P(A^c). | formula | tagged | Conditional Probability: “The complement rule still holds inside the condition: $P(X \le b \mid X > a) = 1 - P(X > b \mid X >…” |

</details>

<details><summary><code>p-683</code> · answerable</summary>

Tagged pages: Conditional Probability, Probability Rules, Probability Addition Rule

| Item | Kind | Status | Where |
|---|---|---|---|
| The probability of an event's complement is one minus the probability of the event, P(A^c) = 1 - P(A). | fact | tagged | Probability Rules: “$$P(E^c) = 1 - P(E)$$” |
| The event that neither of two events occurs is the complement of their union, so P(A ∪ B) = 1 - P(neither A nor B). | fact | tagged | Probability Rules: “The probability that neither event occurs is $1 - P(E \cup F)$, by the complement rule.” |
| The addition rule states that P(A ∪ B) = P(A) + P(B) - P(A ∩ B). | formula | tagged | Probability Rules: “$$P(E \cup F) = P(E) + P(F) - P(E \cap F)$$” |
| The conditional probability of A given B is P(A \| B) = P(A ∩ B) / P(B), provided P(B) > 0. | formula | tagged | Conditional Probability: “$$P(E \mid F) = \frac{P(E \cap F)}{P(F)}$$” |

</details>

<details><summary><code>p-684</code> · answerable</summary>

Tagged pages: Deductible, Uniform Continuous Distribution, Standard Deviation, Payment Random Variable

| Item | Kind | Status | Where |
|---|---|---|---|
| Under an ordinary deductible d, the insurer pays nothing when the loss is at most d and pays the loss minus d when the loss exceeds d. | definition | tagged | Deductible: “If the loss is at most $d$, the insurer pays nothing, and above $d$ it pays the excess $X - d$.” |
| A uniform random variable on [a, b] has constant density 1/(b − a) on that interval and zero elsewhere. | formula | tagged | Uniform Continuous Distribution: “A **Uniform Continuous Distribution** is a continuous distribution whose density is constant on an …” |
| The expected value of a function g of a continuous random variable X is the integral of g(x) times the density of X over its support. | formula | linked | Transformations of Random Variables: “$$E[g(X)] = \int_{-\infty}^{\infty} g(x)\,f(x)\,dx$$” |
| The variance of a random variable equals its second moment minus the square of its mean, Var(Y) = E(Y²) − E(Y)². | formula | linked | Variance: “$$\text{Var}(X) = E[X^2] - (E[X])^2$$” |
| The standard deviation of a random variable is the square root of its variance. | definition | tagged | Standard Deviation: “A **Standard Deviation** is the positive square root of the [[Variance\\|variance]] of a [[Random Va…” |

</details>

<details><summary><code>p-685</code> · answerable</summary>

Tagged pages: Conditional Probability, Independent Events, Probability Addition Rule

| Item | Kind | Status | Where |
|---|---|---|---|
| The conditional probability of A given B is P(A \| B) = P(A ∩ B) / P(B), the probability of A once B is known to have occurred. | definition | tagged | Conditional Probability: “A **Conditional Probability** is the probability that an [[Event\\|event]] $E$ occurs given that an …” |
| If event A is a subset of event B, then A ∩ B = A, so P(A \| B) = P(A) / P(B). | fact | tagged | Conditional Probability: “If every outcome of $E$ is also in $F$, $E \subseteq F$, then $E \cap F = E$, and” |
| The addition rule gives the probability of a union as P(A ∪ B) = P(A) + P(B) − P(A ∩ B). | formula | tagged | Probability Addition Rule: “$$P(E \cup F) = P(E) + P(F) - P(E \cap F)$$” |
| If events A and B are independent, then P(A ∩ B) = P(A)P(B). | formula | tagged | Independent Events: “Two events $E$ and $F$ are independent when the probability that both occur is” |
| The probability of the complement of an event is one minus the probability of the event. | fact | syllabus | Axioms of Probability: “$$P(E^c) = 1 - P(E)$$” |

</details>

<details><summary><code>p-686</code> · untagged</summary>

Tagged pages: Expected Value, Coinsurance Percentage, Insurer

| Item | Kind | Status | Where |
|---|---|---|---|
| Expected profit per policyholder equals the premium minus the expected claim payments and any expenses. | formula | elsewhere | Underwriting Profit: “**Underwriting Profit** is the income from the insurance operation alone: earned premium less incur…” |
| When the loss per event is a fixed amount, the expected total loss is that amount multiplied by the expected number of events. | formula | linked | Claim: “Given the number of claims, the expected aggregate claims are $E[S \mid N] = N\,E[X]$.” |
| Expectation is linear, so the expected value of a sum of constant multiples of random variables is the same combination of their expected v… | fact | tagged | Expected Value: “$$E[aX + bY + c] = aE[X] + bE[Y] + c$$” |
| Under proportional reimbursement (coinsurance), the insurer pays a constant proportion of each loss. | definition | tagged | Coinsurance Percentage: “A **Coinsurance Percentage** is the share of each covered loss, after any [[Deductible\\|deductible]…” |

</details>

<details><summary><code>p-687</code> · answerable</summary>

Tagged pages: Central Limit Theorem, Normal Approximation, Poisson Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| The variance of a Poisson random variable equals its mean. | fact | tagged | Poisson Distribution: “The mean and the variance of a Poisson random variable are both $\lambda$:” |
| The mean of a sum of random variables equals the sum of their means. | fact | syllabus | Expected Value: “The expected value of a total is the total of the expected values.” |
| The variance of a sum of independent random variables equals the sum of their variances. | fact | syllabus | Linear Combinations of Random Variables: “For independent or uncorrelated random variables, the variance of $a_1 X_1 + \cdots + a_n X_n$ is” |
| By the central limit theorem, the sum of a large number of independent, identically distributed random variables with finite variance is ap… | fact | tagged | Central Limit Theorem: “The **Central Limit Theorem** states that the sum of a large number of [[Independent and Identicall…” |
| To find a probability for a normal random variable, standardize the value by subtracting the mean and dividing by the standard deviation, t… | procedure | tagged | Normal Approximation: “An upper-tail probability is $P(Z > z) = 1 - \Phi(z)$, which by symmetry equals $\Phi(-z)$.” |

</details>

<details><summary><code>p-688</code> · answerable</summary>

Tagged pages: Combinatorics, Combination, Hypergeometric Distribution, Mutually Exclusive Events

| Item | Kind | Status | Where |
|---|---|---|---|
| The number of ways to choose k objects from n distinct objects without regard to order is the binomial coefficient C(n,k) = n!/(k!(n-k)!). | formula | tagged | Combination: “The number of combinations of $k$ objects chosen from $n$ distinct objects, $\binom{n}{k}$, read "$…” |
| When all outcomes are equally likely, the probability of an event is the number of outcomes in the event divided by the total number of out… | formula | tagged | Combinatorics: “When outcomes are equally likely, a probability is one count divided by another.” |
| Multiplication rule of counting: if a selection is made in successive independent stages, the number of ways to make it is the product of t… | fact | tagged | Combinatorics: “if an outcome is built in $k$ consecutive steps, with … then the total number of outcomes is … $$m_…” |
| Addition rule of counting: the number of outcomes in a union of mutually exclusive cases is the sum of the numbers of outcomes in each case. | fact | tagged | Mutually Exclusive Events: “The probability that one of two mutually exclusive events occurs is … $$P(E \cup F) = P(E) + P(F)$$” |

</details>

<details><summary><code>p-689</code> · answerable</summary>

Tagged pages: Conditional and Marginal Probability Functions, Moments for Joint Distributions, Expected Value, Marginal Probability Function

| Item | Kind | Status | Where |
|---|---|---|---|
| The probability that two events both occur equals the probability of the first times the conditional probability of the second given the fi… | formula | linked | Conditional Probability: “$$P(E \cap F) = P(E \mid F)\,P(F)$$” |
| A discrete uniform random variable on n equally likely outcomes assigns probability 1/n to each outcome. | definition | syllabus | Uniform Discrete: “A **Uniform Discrete** distribution gives the same probability to each of $n$ consecutive integers.” |
| The marginal probability function of one discrete variable is found by summing the joint probabilities over all values of the other variabl… | formula | tagged | Conditional and Marginal Probability Functions: “$$f_X(x) = \sum_y f(x, y)$$” |
| The expected value of a discrete random variable is the sum of each possible value multiplied by its probability. | formula | tagged | Expected Value: “$$E[X] = \sum_x x\,f(x)$$” |

</details>

<details><summary><code>p-690</code> · gap</summary>

Tagged pages: Probabilities for Linear Combinations, Independent Random Variables, Discrete Univariate Distributions

| Item | Kind | Status | Where |
|---|---|---|---|
| The probability that independent events all occur together is the product of their individual probabilities. | fact | tagged | Independent Random Variables: “Then the probability that a condition on $X$ and a condition on $Y$ both hold is the product of the…” |
| The probability of an event that can occur in several mutually exclusive ways is the sum of the probabilities of those ways. | fact | linked | Discrete Random Variable: “The probability of an event is the sum of $f$ over the values in it.” |
| The number of distinct ways to arrange n items in which some are identical is given by the multinomial coefficient n!/(n1! n2! ... nk!), wh… | formula | missing |  |

</details>

<details><summary><code>p-691</code> · answerable</summary>

Tagged pages: Mutually Exclusive Events, Probability Addition Rule, Probability Rules

| Item | Kind | Status | Where |
|---|---|---|---|
| The probability of the complement of an event equals one minus the probability of the event. | fact | tagged | Probability Rules: “$$P(E^c) = 1 - P(E)$$” |
| Mutually exclusive events are events that cannot occur together, so their intersection is empty. | definition | tagged | Mutually Exclusive Events: “**Mutually Exclusive Events** are [[Event\\|events]] that cannot occur together.” |
| The probability of the union of mutually exclusive events is the sum of their individual probabilities. | formula | tagged | Mutually Exclusive Events: “$$P(E \cup F) = P(E) + P(F)$$” |

</details>

<details><summary><code>p-692</code> · answerable</summary>

Tagged pages: Central Limit Theorem, Normal Approximation, Linear Combinations of Random Variables

| Item | Kind | Status | Where |
|---|---|---|---|
| The expected value of a sum of random variables equals the sum of their expected values, so n identically distributed variables with mean μ… | fact | tagged | Linear Combinations of Random Variables: “The mean of a sum of any number of random variables is the sum of their means.” |
| The variance of a sum of independent random variables equals the sum of their variances, so n i.i.d. variables with standard deviation σ ha… | fact | tagged | Linear Combinations of Random Variables: “For independent or uncorrelated random variables, the variance of $a_1 X_1 + \cdots + a_n X_n$ is” |
| By the Central Limit Theorem, the sum of a large number of independent, identically distributed random variables with finite variance is ap… | fact | tagged | Central Limit Theorem: “The **Central Limit Theorem** states that the sum of a large number of [[Independent and Identicall…” |
| To find a normal probability, standardize the value by subtracting the mean and dividing by the standard deviation, then evaluate it using … | procedure | tagged | Normal Approximation: “$$P(S_n \le s) \approx \Phi\!\left(\frac{s - n\mu}{\sigma\sqrt{n}}\right)$$” |
| The standard normal distribution is symmetric about zero, so P(Z > -z) = P(Z < z). | fact | tagged | Normal Approximation: “An upper-tail probability is $P(Z > z) = 1 - \Phi(z)$, which by symmetry equals $\Phi(-z)$.” |

</details>

<details><summary><code>p-693</code> · answerable</summary>

Tagged pages: Exponential Distribution, Conditional Probability

| Item | Kind | Status | Where |
|---|---|---|---|
| For an exponential random variable with rate k, the survival function is P(T ≥ t) = e^(-kt) for t ≥ 0. | formula | linked | Mixture Distribution (collapsed): “Given $\Lambda = \lambda$, $P(X > x) = e^{-\lambda x}$.” |
| The conditional probability of A given B is P(A \| B) = P(A and B) / P(B), so for survival times with s > t, P(T ≥ s \| T ≥ t) = P(T ≥ s) /… | formula | tagged | Conditional Probability: “$$P(X > b \mid X > a) = \frac{P(X > b)}{P(X > a)}$$” |

</details>

<details><summary><code>p-694</code> · answerable</summary>

Tagged pages: Hypergeometric Distribution, Combination, Probability Rules

| Item | Kind | Status | Where |
|---|---|---|---|
| For a sample of size n drawn without replacement from N items of which K are of a given type, the number X of that type in the sample is hy… | formula | tagged | Hypergeometric Distribution: “$$P(X = k) = \frac{\dbinom{K}{k}\dbinom{N-K}{n-k}}{\dbinom{N}{n}}$$” |
| The number of ways to choose k items from n without regard to order is C(n, k) = n! / (k! (n−k)!). | formula | tagged | Combination: “$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$$” |
| The probability of an event equals one minus the probability of its complement. | fact | tagged | Probability Rules: “Read the other way, $P(E) = 1 - P(E^c)$. This is the faster route whenever the complement has fewer…” |

</details>

<details><summary><code>p-695</code> · answerable</summary>

Tagged pages: Poisson Distribution, Conditional Probability, Moment

| Item | Kind | Status | Where |
|---|---|---|---|
| A Poisson random variable with parameter λ has probability function P(X = k) = e^(−λ) λ^k / k! for k = 0, 1, 2, …. | formula | tagged | Poisson Distribution: “$$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}$$” |
| For a Poisson distribution with parameter λ, the mean and the variance both equal λ, and λ is positive. | fact | tagged | Poisson Distribution: “The mean and the variance of a Poisson random variable are both $\lambda$:” |
| The second moment of a random variable equals its variance plus the square of its mean: E[X²] = Var(X) + (E[X])². | formula | tagged | Moment: “So the second moment is $E[X^2] = \text{Var}(X) + \mu^2$.” |
| The conditional probability of A given B is P(A \| B) = P(A ∩ B) / P(B), where P(B) > 0. | formula | tagged | Conditional Probability: “$$P(E \mid F) = \frac{P(E \cap F)}{P(F)}$$” |
| The probability of an event equals one minus the probability of its complement. | fact | tagged | Conditional Probability: “The complement rule still holds inside the condition: $P(X \le b \mid X > a) = 1 - P(X > b \mid X >…” |

</details>

<details><summary><code>p-696</code> · answerable</summary>

Tagged pages: Normal Distribution, Percentile, Independent Events

| Item | Kind | Status | Where |
|---|---|---|---|
| For independent events, the probability that all of them occur is the product of their individual probabilities. | fact | tagged | Independent Events: “The rule applies to any mix of events and complements, so a sequence of independent trials has the …” |
| To convert between a normal random variable and the standard normal, standardize with Z = (X − μ)/σ, so that the percentiles of X are μ + σ… | procedure | tagged | Normal Distribution: “$\Phi$ is the cumulative distribution function of the standard normal $Z = (X - \mu)/\sigma$, which…” |
| The standard normal distribution is symmetric about zero, so Φ(−z) = 1 − Φ(z) and the 100p-th percentile is the negative of the 100(1−p)-th… | fact | tagged | Normal Distribution: “$$\Phi(-z) = 1 - \Phi(z)$$” |
| Standard normal percentiles and cumulative probabilities are found from the standard normal table or its inverse. | procedure | tagged | Normal Distribution: “- $z_p$ is the standard normal value with $\Phi(z_p) = p$.” |
| The 100p-th percentile of a continuous random variable is the value below which the variable falls with probability p. | definition | tagged | Percentile: “A **Percentile** of a [[Random Variable\\|random variable]] $X$ is a value at or below which a given…” |

</details>

<details><summary><code>p-697</code> · answerable</summary>

Tagged pages: Exponential Distribution, Independent Random Variables

| Item | Kind | Status | Where |
|---|---|---|---|
| For an exponential random variable with mean θ, the survival function is P(X > x) = e^(-x/θ). | formula | tagged | Exponential Distribution: “$$P(X > x) = e^{-x/\theta}$$” |
| For independent random variables, the probability that all of their events occur is the product of the individual probabilities. | fact | tagged | Independent Random Variables: “Then the probability that a condition on $X$ and a condition on $Y$ both hold is the product of the…” |

</details>

<details><summary><code>p-698</code> · answerable</summary>

Tagged pages: Probabilities for Linear Combinations, Poisson Distribution, Independent Random Variables

| Item | Kind | Status | Where |
|---|---|---|---|
| A Poisson random variable with mean λ has probability function P(N = n) = e^(-λ) λ^n / n! for n = 0, 1, 2, …. | formula | tagged | Poisson Distribution: “$$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}$$” |
| The sum of independent Poisson random variables is Poisson with mean equal to the sum of the individual means. | fact | tagged | Probabilities for Linear Combinations: “The sum of independent [[Poisson Distribution\\|Poisson]] random variables is Poisson, with mean equ…” |
| The probability of an event equals one minus the probability of its complement. | fact | syllabus | Axioms of Probability: “The [[Event#Combining events\\|complement]] $E^c$ is the event that $E$ does not occur. Its probabil…” |

</details>

<details><summary><code>p-699</code> · answerable</summary>

Tagged pages: Bayes Theorem, Poisson Distribution, The Law of Total Probability

| Item | Kind | Status | Where |
|---|---|---|---|
| A Poisson random variable with mean λ has probability function P(N = n) = λ^n e^(-λ) / n!. | formula | tagged | Poisson Distribution: “P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}” |
| Bayes' theorem gives P(A_i \| B) = P(B \| A_i)P(A_i) / Σ_j P(B \| A_j)P(A_j), where the events A_j partition the sample space and the denom… | formula | tagged | Bayes Theorem: “P(F_j \mid E) = \frac{P(E \mid F_j)\,P(F_j)}{\sum_{i=1}^{n} P(E \mid F_i)\,P(F_i)}” |

</details>

<details><summary><code>p-700</code> · answerable</summary>

Tagged pages: Probabilities for Linear Combinations, Poisson Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| The sum of independent Poisson random variables is Poisson distributed with mean equal to the sum of the individual means. | fact | tagged | Probabilities for Linear Combinations: “The sum of independent [[Poisson Distribution\\|Poisson]] random variables is Poisson, with mean equ…” |
| A Poisson random variable with mean λ has probability function P(N = n) = e^(-λ) λ^n / n! for n = 0, 1, 2, and so on. | formula | tagged | Poisson Distribution: “$$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}$$” |

</details>

<details><summary><code>p-701</code> · untagged</summary>

Tagged pages: Axioms of Probability, Sample Space, Mutually Exclusive Events

| Item | Kind | Status | Where |
|---|---|---|---|
| The probabilities of mutually exclusive and exhaustive outcomes sum to 1. | fact | tagged | Sample Space: “Then the probabilities of the outcomes add to 1:” |
| The probability of an event made up of mutually exclusive outcomes, even countably infinitely many, is the sum of the probabilities of thos… | fact | tagged | Axioms of Probability: “The third axiom, **additivity**, states that for any sequence of [[Mutually Exclusive Events\\|mutua…” |
| An infinite geometric series with first term a and common ratio r, where \|r\| < 1, sums to a/(1 − r). | formula | elsewhere | Geometric Progression: “When $-1 < x < 1$, the sum of all the terms is … $$\frac{P}{1 - x}$$” |

</details>

<details><summary><code>p-702</code> · answerable</summary>

Tagged pages: Correlation Coefficient, Covariance, Joint Probability Function

| Item | Kind | Status | Where |
|---|---|---|---|
| The marginal probability of a value of one variable is found by summing the joint probabilities over all values of the other variable. | procedure | linked | Marginal Probability Function: “For discrete $X$ and $Y$, the marginal probability function of $X$ adds the joint probability funct…” |
| A Bernoulli random variable that equals 1 with probability p and 0 otherwise has mean p. | formula | syllabus | Binomial Distribution: “A binomial count is a sum of $n$ independent Bernoulli indicators, each with mean $p$ and variance …” |
| A Bernoulli random variable that equals 1 with probability p and 0 otherwise has variance p(1 − p). | formula | syllabus | Binomial Distribution: “A binomial count is a sum of $n$ independent Bernoulli indicators, each with mean $p$ and variance …” |
| The expected value of a function of two discrete random variables, such as their product, is the sum of the function's value times the join… | formula | tagged | Covariance: “- Only the cells $(1, 1)$ and $(1, 2)$ have a nonzero product $xy$, so $E[XY]$ is $0.20 + 2(0.10) =…” |
| The covariance of X and Y is Cov(X, Y) = E(XY) − E(X)E(Y). | formula | tagged | Covariance: “$$\text{Cov}(X, Y) = E[XY] - E[X]\,E[Y]$$” |
| The correlation coefficient of X and Y is their covariance divided by the square root of the product of their variances. | formula | tagged | Correlation Coefficient: “$\rho(X, Y) = \frac{\text{Cov}(X, Y)}{\sigma_X\,\sigma_Y}$ … $\sigma_X = \sqrt{\text{Var}(X)}$ and …” |

</details>

<details><summary><code>p-703</code> · answerable</summary>

Tagged pages: Negative Binomial Distribution, Geometric Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| The probability of a specific sequence of outcomes from independent trials is the product of the probabilities of the individual outcomes. | fact | syllabus | Independent Events: “The rule applies to any mix of events and complements, so a sequence of independent trials has the …” |
| In independent Bernoulli trials with success probability p, the probability that the first success occurs on trial n is (1-p)^(n-1) p. | formula | tagged | Geometric Distribution: “$$P(X = k) = (1-p)^{k-1}p$$” |
| In independent Bernoulli trials with success probability p, the probability that the r-th success occurs on trial n is C(n-1, r-1) p^r (1-p… | formula | tagged | Negative Binomial Distribution: “$$P(X = k) = \binom{k-1}{r-1}p^r(1-p)^{k-r}$$” |

</details>

<details><summary><code>p-704</code> · answerable</summary>

Tagged pages: Binomial Distribution, Independent Events, Probability Rules

| Item | Kind | Status | Where |
|---|---|---|---|
| The probability that independent events all occur is the product of their individual probabilities. | fact | tagged | Independent Events: “Two events $E$ and $F$ are independent when the probability that both occur is … $$P(E \cap F) = P(…” |
| The number of successes in a fixed number of independent trials, each with the same success probability, follows a binomial distribution. | definition | tagged | Binomial Distribution: “A **Binomial Distribution** is the distribution of the number of successes in $n$ independent trial…” |
| The binomial probability function is P(X = k) = C(n, k) p^k (1 − p)^(n − k). | formula | tagged | Binomial Distribution: “$$P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}$$” |
| The probability of an event equals one minus the probability of its complement. | fact | tagged | Probability Rules: “The complement rule is that the probability that an event $E$ does not occur is … $$P(E^c) = 1 - P(…” |

</details>

<details><summary><code>p-705</code> · answerable</summary>

Tagged pages: Continuous Univariate Distributions, Coinsurance Percentage, Probability Density Function (PDF)

| Item | Kind | Status | Where |
|---|---|---|---|
| Under proportional reimbursement (coinsurance), the insurer pays a fixed percentage of each loss and the policyholder's unreimbursed amount… | definition | tagged | Coinsurance Percentage: “The insured pays the deductible and the remaining share $1 - \alpha$ of the excess.” |
| For a continuous random variable with density f, the probability that it falls in an interval is the integral of f over that interval, rest… | formula | tagged | Continuous Univariate Distributions: “The density is 0 outside the values $X$ can take, so every integral runs only over that range.” |

</details>

<details><summary><code>p-706</code> · answerable</summary>

Tagged pages: Percentile, Exponential Distribution, Cumulative Distribution Function (CDF)

| Item | Kind | Status | Where |
|---|---|---|---|
| An exponential random variable with mean θ has cumulative distribution function F(t) = 1 − e^(−t/θ) for t ≥ 0. | formula | tagged | Exponential Distribution: “So the cumulative distribution function is $F(x) = 1 - e^{-x/\theta}$, and $P(a < X < b) = e^{-a/\t…” |
| The 100p-th percentile of a continuous random variable is the value x at which the cumulative distribution function satisfies F(x) = p. | definition | tagged | Percentile: “The $100p$th percentile $x_p$ is the smallest value at which the [[Cumulative Distribution Function…” |

</details>

<details><summary><code>p-707</code> · answerable</summary>

Tagged pages: Deductible, Uniform Continuous Distribution, Expected Value, Payment Random Variable

| Item | Kind | Status | Where |
|---|---|---|---|
| A continuous random variable uniformly distributed on [a, b] has density 1/(b − a) on that interval and 0 elsewhere. | formula | tagged | Uniform Continuous Distribution: “$$f(x) = \frac{1}{b - a}$$ … $a < x < b$, and $f(x) = 0$ outside the interval.” |
| Under an ordinary deductible d, the claim payment on a loss X is X − d if X exceeds d and 0 otherwise. | definition | tagged | Deductible: “If the loss is at most $d$, the insurer pays nothing, and above $d$ it pays the excess $X - d$.” |
| The expected value of a function g(X) of a continuous random variable is the integral of g(x) times the density f(x) over the support of X. | formula | tagged | Expected Value: “For a continuous $X$, the sum is the integral $\int g(x)\,f(x)\,dx$.” |

</details>

<details><summary><code>p-708</code> · answerable</summary>

Tagged pages: Median, Continuous Univariate Distributions, Cumulative Distribution Function (CDF)

| Item | Kind | Status | Where |
|---|---|---|---|
| The median of a continuous random variable is the value m at which the cumulative distribution function equals 0.5, so that half the probab… | definition | tagged | Median: “A **Median** of a [[Random Variable\\|random variable]] $X$ is its 50th [[Percentile\\|percentile]], …” |
| For a continuous random variable, the cumulative distribution function F(x), and the probability of any interval, is obtained by integratin… | formula | tagged | Continuous Univariate Distributions: “$$F(x) = \int_{-\infty}^{x} f(t)\,dt$$” |

</details>

<details><summary><code>p-709</code> · answerable</summary>

Tagged pages: Continuous Univariate Distributions, Probability Density Function (PDF)

| Item | Kind | Status | Where |
|---|---|---|---|
| A probability density function integrates to 1 over its support, which determines the normalizing constant of a density known only up to pr… | fact | tagged | Continuous Univariate Distributions: “$$\int_{-\infty}^{\infty} f(x)\,dx = 1$$” |
| For a continuous random variable, the probability of falling in an interval is the integral of the density over that interval, so P(X > a) … | formula | tagged | Continuous Univariate Distributions: “The [[Cumulative Distribution Function (CDF)\\|cumulative distribution function]] is the area to the…” |

</details>

<details><summary><code>p-710</code> · answerable</summary>

Tagged pages: Uniform Continuous Distribution, Percentile, Median

| Item | Kind | Status | Where |
|---|---|---|---|
| The mean of a uniform distribution on [a, b] is the midpoint (a + b)/2. | formula | tagged | Uniform Continuous Distribution: “$$E[X] = \frac{a + b}{2}$$” |
| The median of a continuous distribution is the value with cumulative probability 0.5, that is, the 50th percentile. | definition | tagged | Median: “A **Median** of a [[Random Variable\\|random variable]] $X$ is its 50th [[Percentile\\|percentile]], …” |
| The 100p-th percentile of a continuous distribution is the value π_p at which the cumulative distribution function equals p. | definition | tagged | Percentile: “The $100p$th percentile $x_p$ is the smallest value at which the [[Cumulative Distribution Function…” |
| The 100p-th percentile of a uniform distribution on [a, b] is a + p(b − a), so the median equals the midpoint. | formula | tagged | Percentile: “$$x_p = a + p(b - a)$$” |

</details>

<details><summary><code>p-711</code> · answerable</summary>

Tagged pages: Exponential Distribution, Conditional Probability

| Item | Kind | Status | Where |
|---|---|---|---|
| For an exponential random variable with mean θ, the survival function is P(T > t) = e^(-t/θ) for t ≥ 0. | formula | tagged | Exponential Distribution: “$$P(X > x) = e^{-x/\theta}$$” |
| The conditional probability of A given B is P(A \| B) = P(A ∩ B) / P(B), provided P(B) > 0. | formula | tagged | Conditional Probability: “$$P(E \mid F) = \frac{P(E \cap F)}{P(F)}$$” |
| For a continuous random variable, the probability of falling in an interval is the difference of the survival function at its endpoints, P(… | formula | tagged | Exponential Distribution: “So the cumulative distribution function is $F(x) = 1 - e^{-x/\theta}$, and $P(a < X < b) = e^{-a/\t…” |

</details>

<details><summary><code>p-712</code> · answerable</summary>

Tagged pages: Exponential Distribution, Cumulative Distribution Function (CDF)

| Item | Kind | Status | Where |
|---|---|---|---|
| An exponentially distributed lifetime T with rate β has survival function P(T > t) = e^(-βt) for t ≥ 0. | formula | tagged | Exponential Distribution: “$$P(X > x) = e^{-x/\theta}$$” |
| For a continuous random variable T, the probability of falling in an interval is P(a < T < b) = P(T > a) − P(T > b). | formula | tagged | Exponential Distribution: “So the cumulative distribution function is $F(x) = 1 - e^{-x/\theta}$, and $P(a < X < b) = e^{-a/\t…” |

</details>

<details><summary><code>p-713</code> · answerable</summary>

Tagged pages: Median, Continuous Univariate Distributions, Probability Density Function (PDF)

| Item | Kind | Status | Where |
|---|---|---|---|
| A probability density function must integrate to 1 over its support, which determines its constant of proportionality. | fact | tagged | Continuous Univariate Distributions: “It is given by a [[Probability Density Function (PDF)\\|probability density function]] $f(x) \ge 0$ …” |
| The median of a continuous random variable is the value m at which the cumulative probability P(X ≤ m) equals 0.5. | definition | tagged | Median: “A **Median** of a [[Random Variable\\|random variable]] $X$ is its 50th [[Percentile\\|percentile]], …” |
| For a continuous random variable, the probability of falling at or below a value is the integral of the density from the lower end of the s… | formula | linked | Cumulative Distribution Function (CDF): “For a [[Continuous Random Variable\\|continuous random variable]] with [[Probability Density Functio…” |

</details>

<details><summary><code>p-714</code> · answerable</summary>

Tagged pages: Percentile, Continuous Univariate Distributions, Probability Density Function (PDF)

| Item | Kind | Status | Where |
|---|---|---|---|
| The 100p-th percentile of a continuous random variable is the value s at which the cumulative distribution function equals p, that is, P(X … | definition | tagged | Percentile: “The $100p$th percentile $x_p$ is the smallest value at which the [[Cumulative Distribution Function…” |
| For a continuous random variable, the cumulative distribution function is the integral of the density from the lower end of the support up … | formula | tagged | Continuous Univariate Distributions: “$$F(x) = \int_{-\infty}^{x} f(t)\,dt$$” |

</details>

<details><summary><code>p-715</code> · answerable</summary>

Tagged pages: Median, Discrete Univariate Distributions, The Law of Total Probability

| Item | Kind | Status | Where |
|---|---|---|---|
| The law of total probability gives the unconditional probability of an outcome as the sum, over the groups in a partition, of each group's … | formula | tagged | The Law of Total Probability: “$$P(E) = \sum_{i=1}^{n} P(E \mid F_i)\,P(F_i)$$” |
| The median of a discrete distribution is the smallest value at which the cumulative probability is at least 0.5. | definition | tagged | Median: “When no value has $F = 0.5$ exactly, the median is the smallest $m$ at which the CDF reaches one ha…” |
| The cumulative distribution function at a value is the probability of being less than or equal to that value, found for a discrete variable… | definition | linked | Cumulative Distribution Function (CDF): “A **Cumulative Distribution Function (CDF)** is the function that gives, for each $x$, the [[Probab…” |

</details>

<details><summary><code>p-716</code> · answerable</summary>

Tagged pages: Expected Value, The Law of Total Probability, Conditional Probability Function

| Item | Kind | Status | Where |
|---|---|---|---|
| The law of total probability gives the unconditional probability of an event as the sum, over a partition, of the conditional probability o… | formula | tagged | The Law of Total Probability: “If the events $F_1, F_2, \ldots, F_n$ partition the sample space, the probability of $E$ is … $$P(E…” |
| The expected value of a discrete random variable is the sum of each possible value multiplied by its probability. | formula | tagged | Expected Value: “For a [[Discrete Random Variable\\|discrete]] $X$ with probability function $f(x)$, the expected val…” |

</details>

<details><summary><code>p-717</code> · answerable</summary>

Tagged pages: Variance for Conditional and Marginal Distributions, Conditional Probability Function, Joint Probability Function

| Item | Kind | Status | Where |
|---|---|---|---|
| The conditional probability of an event A given an event B is P(A ∩ B) / P(B), so a conditional distribution is found by dividing the joint… | formula | tagged | Conditional Probability Function: “$$P(X = x \mid E) = \frac{P(X = x \text{ and } E)}{P(E)}$$” |
| The probability of an event involving discrete random variables, including a marginal probability, is found by summing the joint probabilit… | procedure | tagged | Joint Probability Function: “Every probability about $X$ and $Y$ is a sum of values of their joint probability function.” |
| The expected value of a function g(Y) of a discrete random variable is the sum of g(y) times the probability of y, using conditional probab… | formula | tagged | Conditional Probability Function: “$$E[Y \mid X = x] = \sum_y y\, f_{Y \mid X}(y \mid x)$$” |
| The variance of a random variable is Var(Y) = E(Y²) − [E(Y)]², and a conditional variance uses the same formula with both moments taken und… | formula | tagged | Variance for Conditional and Marginal Distributions: “&\text{Var}(Y \mid X = x) \\ … &\quad = E[Y^2 \mid X = x] \\ … &\quad\quad - \big(E[Y \mid X = x]\b…” |

</details>

<details><summary><code>p-718</code> · answerable</summary>

Tagged pages: Poisson Distribution, Mode

| Item | Kind | Status | Where |
|---|---|---|---|
| A Poisson random variable with mean λ has probability function P(X = k) = e^(-λ) λ^k / k! for k = 0, 1, 2, ..., so λ is its expected value. | formula | tagged | Poisson Distribution: “If the number of events $X$ has mean $\lambda$, the probability of $k$ events is … $$P(X = k) = \fr…” |
| A mode of a discrete distribution is a value at which the probability function attains its maximum, and there can be more than one mode, al… | definition | tagged | Mode: “A **Mode** of a [[Random Variable\\|random variable]] $X$ is a value at which its probability functi…” |
| For a Poisson distribution, P(X = k+1)/P(X = k) = λ/(k+1), so the probabilities increase while k+1 < λ and decrease once k+1 > λ, giving mo… | fact | tagged | Poisson Distribution: “The probabilities rise while $\lambda/k > 1$. So the most likely count, the [[Mode\\|mode]], is the …” |

</details>

<details><summary><code>p-719</code> · answerable</summary>

Tagged pages: Poisson Distribution, Moment, Expected Value

| Item | Kind | Status | Where |
|---|---|---|---|
| A Poisson random variable with parameter λ has mean λ and variance λ. | fact | tagged | Poisson Distribution: “The mean and the variance of a Poisson random variable are both $\lambda$:” |
| Expectation is linear, so the expected value of a difference of random variables equals the difference of their expected values. | fact | tagged | Expected Value: “$$E[aX + bY + c] = aE[X] + bE[Y] + c$$” |
| The second moment of a random variable X is E(X²). | definition | tagged | Moment: “"The second moment" said without qualification is $E[X^2]$, taken about 0, not the variance.” |
| The variance satisfies Var(X) = E(X²) − [E(X)]², so E(X²) = Var(X) + [E(X)]². | formula | tagged | Moment: “So the second moment is $E[X^2] = \text{Var}(X) + \mu^2$.” |

</details>

<details><summary><code>p-720</code> · answerable</summary>

Tagged pages: Normal Distribution, Percentile, Coefficient of Variation

| Item | Kind | Status | Where |
|---|---|---|---|
| The 100p-th percentile of a continuous random variable is the value x such that P(X ≤ x) = p. | definition | tagged | Normal Distribution: “The value $x$ with $P(X \le x) = p$, the $100p$th [[Percentile\\|percentile]], is” |
| If X is normal with mean μ and standard deviation σ, then its 100p-th percentile is μ + z_p σ, where z_p is the corresponding standard norm… | formula | tagged | Normal Distribution: “$$x = \mu + z_p\,\sigma$$” |
| Standard normal percentiles are found by inverse lookup in the standard normal table, using the symmetry z_p = −z_(1−p) for probabilities b… | procedure | tagged | Normal Distribution: “The standard normal table lists only $z \ge 0$. A negative $z$ uses the symmetry of the curve: … $$…” |

</details>

<details><summary><code>p-721</code> · answerable</summary>

Tagged pages: Linear Combinations of Random Variables, Normal Distribution, Percentile, Moments for Linear Combinations

| Item | Kind | Status | Where |
|---|---|---|---|
| A sum of independent normal random variables is itself normally distributed. | fact | tagged | Linear Combinations of Random Variables: “A linear combination of independent [[Normal Distribution\\|normal]] random variables is itself norm…” |
| The variance of a sum of independent random variables equals the sum of their variances. | formula | linked | Independent Random Variables: “$$\text{Var}(X + Y) = \text{Var}(X) + \text{Var}(Y)$$” |
| The standard deviation is the square root of the variance. | definition | syllabus | Variance: “The [[Standard Deviation\\|standard deviation]] $\sigma$ is the square root of the variance, so the …” |
| The 100p-th percentile of a continuous random variable is the value x such that P(X ≤ x) = p. | definition | tagged | Normal Distribution: “The value $x$ with $P(X \le x) = p$, the $100p$th [[Percentile\\|percentile]], is” |
| The 100p-th percentile of a normal random variable is μ + z_p σ, where z_p is the 100p-th percentile of the standard normal distribution. | formula | tagged | Normal Distribution: “$$x = \mu + z_p\,\sigma$$” |
| Find a standard normal percentile z_p by looking up the probability p in the standard normal distribution table (inverse lookup). | procedure | tagged | Normal Distribution: “$z_p$ is the standard normal value with $\Phi(z_p) = p$.” |

</details>

<details><summary><code>p-722</code> · answerable</summary>

Tagged pages: Variance, Poisson Distribution, Expected Value

| Item | Kind | Status | Where |
|---|---|---|---|
| A Poisson random variable with mean λ has probability function P(N = n) = e^(−λ) λ^n / n! for n = 0, 1, 2, …. | formula | tagged | Poisson Distribution: “$$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}$$” |
| The probability of an event equals one minus the probability of its complement, so a tail probability P(N ≥ k) is one minus the sum of the … | fact | linked | Cumulative Distribution Function (CDF): “The probability that $X$ exceeds $x$ is $1 - F(x)$, called the survival function $S(x)$.” |
| The expected value of a function g of a discrete random variable is the sum of g(n) P(N = n) over all possible values n. | formula | tagged | Expected Value: “$$E[g(X)] = \sum_x g(x)\,f(x)$$” |
| The variance of a random variable equals its second moment minus the square of its mean, Var(Y) = E(Y²) − [E(Y)]². | formula | tagged | Variance: “$$\text{Var}(X) = E[X^2] - (E[X])^2$$” |

</details>

<details><summary><code>p-723</code> · answerable</summary>

Tagged pages: The Law of Total Probability, Conditional Probability

| Item | Kind | Status | Where |
|---|---|---|---|
| The probabilities of mutually exclusive and exhaustive events sum to 1, so the probability of the remaining group is 1 minus the sum of the… | fact | linked | Mutually Exclusive Events: “Events that are mutually exclusive and together cover every outcome form a [[Set Theory#Partitions\…” |
| The law of total probability states that for a partition B_1, ..., B_n of the sample space, P(A) is the sum over i of P(A \| B_i) P(B_i). | formula | tagged | The Law of Total Probability: “$$P(E) = \sum_{i=1}^{n} P(E \mid F_i)\,P(F_i)$$” |

</details>

<details><summary><code>p-724</code> · answerable</summary>

Tagged pages: Linear Combinations of Random Variables, Normal Distribution, Percentile, Moments for Linear Combinations

| Item | Kind | Status | Where |
|---|---|---|---|
| The sum of independent normally distributed random variables is itself normally distributed. | fact | tagged | Linear Combinations of Random Variables: “A linear combination of independent [[Normal Distribution\\|normal]] random variables is itself norm…” |
| The sum of n independent, identically distributed random variables with mean μ and variance σ² has mean nμ and variance nσ², so its standar… | formula | tagged | Linear Combinations of Random Variables: “For $n$ [[Independent and Identically Distributed\\|independent and identically distributed]] random…” |
| The 100p-th percentile of a continuous random variable is the value x such that P(X ≤ x) = p. | definition | tagged | Normal Distribution: “The value $x$ with $P(X \le x) = p$, the $100p$th [[Percentile\\|percentile]], is” |
| The 100p-th percentile of a normal random variable with mean μ and standard deviation σ is μ + z_p σ, where z_p is the corresponding standa… | formula | tagged | Normal Distribution: “$$x = \mu + z_p\,\sigma$$” |
| Standard normal percentiles, such as the z-value for a given cumulative probability, are read from the standard normal table or its inverse. | procedure | tagged | Normal Distribution: “Values of $\Phi$ are read from the standard normal table.” |

</details>

<details><summary><code>p-725</code> · answerable</summary>

Tagged pages: Poisson Distribution, Probability Rules

| Item | Kind | Status | Where |
|---|---|---|---|
| A Poisson random variable with mean λ has probability function P(N = k) = e^(-λ) λ^k / k! for k = 0, 1, 2, …. | formula | tagged | Poisson Distribution: “$$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}$$” |
| The probability of an event equals one minus the probability of its complement. | fact | tagged | Probability Rules: “$$P(E^c) = 1 - P(E)$$” |

</details>

<details><summary><code>p-726</code> · answerable</summary>

Tagged pages: Variance for Conditional and Marginal Distributions, Conditional and Marginal Probability Functions, Joint Probability Function

| Item | Kind | Status | Where |
|---|---|---|---|
| The marginal probability function of one variable is obtained by summing the joint probability function over all values of the other variab… | formula | tagged | Conditional and Marginal Probability Functions: “For discrete $X$ and $Y$ with [[Joint Probability Function\\|joint probability function]] $f(x, y)$,…” |
| The conditional probability function of Y given X = x is the joint probability p(x, y) divided by the marginal probability of X = x. | formula | tagged | Conditional and Marginal Probability Functions: “$$f_{X \mid Y}(x \mid y) = \frac{f(x, y)}{f_Y(y)}$$” |
| The expected value of a function g of a discrete random variable is the sum of g(y) times the probability of y over all values y. | formula | linked | Mixture Distribution: “$$E[g(X)] = \sum_{j} g(x_j)\,P(X = x_j) + \int g(x)\,f(x)\,dx$$” |
| The variance of a random variable equals its second moment minus the square of its mean, Var(Y) = E(Y²) − [E(Y)]². | formula | syllabus | Variance: “$$\text{Var}(X) = E[X^2] - (E[X])^2$$” |
| The conditional variance Var(Y \| X = x) is the variance of Y computed using its conditional distribution given X = x, namely E(Y² \| X = x… | definition | tagged | Variance for Conditional and Marginal Distributions: “The conditional variance of $Y$ given $X = x$ is the variance of the conditional distribution of $Y…” |

</details>

<details><summary><code>p-727</code> · answerable</summary>

Tagged pages: Deductible, Exponential Distribution, Payment Random Variable, Expected Value

| Item | Kind | Status | Where |
|---|---|---|---|
| Under an ordinary deductible d, the insurer pays nothing for a loss of d or less and pays the loss minus d for a loss above d. | definition | tagged | Deductible: “If the loss is at most $d$, the insurer pays nothing, and above $d$ it pays the excess $X - d$.” |
| The expected payment per loss equals the probability that the loss exceeds the deductible times the expected payment given that it does. | formula | tagged | Deductible: “$$E[X - d \mid X > d] = \frac{E[(X - d)_+]}{P(X > d)}$$” |
| For an exponential random variable with mean θ, the survival function is P(X > x) = e^(-x/θ). | formula | tagged | Exponential Distribution: “$$P(X > x) = e^{-x/\theta}$$” |
| By the memoryless property, the excess of an exponential loss over a deductible, given that the loss exceeds it, is again exponential with … | fact | tagged | Exponential Distribution: “So given $X > d$, the excess $X - d$ is again exponential with mean $\theta$.” |

</details>

<details><summary><code>p-728</code> · answerable</summary>

Tagged pages: Probabilities for Linear Combinations, Poisson Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| A Poisson random variable with mean λ has probability function P(N = n) = e^(-λ) λ^n / n! for n = 0, 1, 2, …. | formula | tagged | Poisson Distribution: “$$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}$$” |
| The sum of independent Poisson random variables is Poisson with mean equal to the sum of their means. | fact | tagged | Probabilities for Linear Combinations: “The sum of independent [[Poisson Distribution\\|Poisson]] random variables is Poisson, with mean equ…” |

</details>

<details><summary><code>p-729</code> · untagged</summary>

Tagged pages: Discrete Univariate Distributions, Geometric Distribution, Conditional Probability

| Item | Kind | Status | Where |
|---|---|---|---|
| The probabilities of a discrete random variable's probability function sum to 1 over all its possible values, which determines any unknown … | fact | tagged | Discrete Univariate Distributions: “It is given by the [[Probability Mass Function (PMF)\\|probability mass function]] $f(k) = P(X = k)$…” |
| An infinite geometric series with first term a and ratio r, where \|r\| < 1, sums to a/(1 − r). | formula | elsewhere | Geometric Progression: “When $-1 < x < 1$, the sum of all the terms is … $$\frac{P}{1 - x}$$” |
| The conditional probability of A given B is P(A and B) divided by P(B), provided P(B) > 0. | formula | tagged | Conditional Probability: “If $P(F) > 0$, the conditional probability of $E$ given $F$ is … $$P(E \mid F) = \frac{P(E \cap F)}…” |
| The probability of an event equals one minus the probability of its complement. | fact | linked | Cumulative Distribution Function (CDF): “The probability that $X$ exceeds $x$ is $1 - F(x)$, called the survival function $S(x)$.” |

</details>

<details><summary><code>p-730</code> · answerable</summary>

Tagged pages: Exponential Distribution, Percentile, Median

| Item | Kind | Status | Where |
|---|---|---|---|
| An exponential random variable with mean β has survival function P(X > x) = e^(-x/β) and CDF P(X ≤ x) = 1 − e^(-x/β) for x ≥ 0. | formula | tagged | Exponential Distribution: “$$P(X > x) = e^{-x/\theta}$$” |
| The 100p-th percentile of a continuous random variable X is the value π_p satisfying P(X ≤ π_p) = p. | definition | tagged | Exponential Distribution: “Solving $F(x) = p$ gives the $100p$th [[Percentile\\|percentile]]:” |
| The median of a distribution is its 50th percentile, the value with half of the probability at or below it. | definition | tagged | Percentile: “The 50th percentile is the [[Median\\|median]].” |

</details>

<details><summary><code>p-731</code> · untagged</summary>

Tagged pages: Normal Distribution, Percentile, Expected Value, Variance

| Item | Kind | Status | Where |
|---|---|---|---|
| The 100p-th percentile of a continuous random variable is the value x_p such that P(X ≤ x_p) = p. | definition | tagged | Normal Distribution: “The value $x$ with $P(X \le x) = p$, the $100p$th [[Percentile\\|percentile]], is” |
| The 100p-th percentile of a normal random variable with mean μ and standard deviation σ is x_p = μ + z_p σ, where z_p is the same percentil… | formula | tagged | Normal Distribution: “$$x = \mu + z_p\,\sigma$$” |
| Standard normal percentiles z_p are found by inverting the standard normal cumulative distribution function using a table or calculator. | procedure | tagged | Normal Distribution: “- $z_p$ is the standard normal value with $\Phi(z_p) = p$.” |
| The standard deviation of a random variable is the square root of its variance. | definition | elsewhere | Standard Deviation (SD): “The **Standard Deviation** of a [[Random Variable\\|random variable]] $X$ is the positive square roo…” |
| For constants a and b, the expected value of a linear transformation is E(aX + b) = aE(X) + b. | formula | tagged | Expected Value: “$$E[aX + bY + c] = aE[X] + bE[Y] + c$$” |
| For constants a and b, the variance of a linear transformation is Var(aX + b) = a² Var(X). | formula | tagged | Variance: “$$\text{Var}(aX + b) = a^2\,\text{Var}(X)$$” |

</details>

<details><summary><code>p-732</code> · answerable</summary>

Tagged pages: Central Limit Theorem, Normal Approximation, Exponential Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| An exponential distribution has a standard deviation equal to its mean. | fact | tagged | Exponential Distribution: “So the standard deviation equals the mean, and $E[X^2] = 2\theta^2$.” |
| The mean of a random sample of n independent observations has expected value equal to the population mean μ. | formula | tagged | Central Limit Theorem: “The [[Sample Mean\\|sample mean]] $\bar{X} = S_n / n$ has mean $\mu$ and standard deviation $\sigma/…” |
| The mean of a random sample of n independent observations has standard deviation σ/√n, where σ is the population standard deviation. | formula | tagged | Central Limit Theorem: “The [[Sample Mean\\|sample mean]] $\bar{X} = S_n / n$ has mean $\mu$ and standard deviation $\sigma/…” |
| By the Central Limit Theorem, the mean of a large random sample from a distribution with finite variance is approximately normally distribu… | fact | linked | Sample Mean: “For a random sample from any distribution with finite variance, the [[Central Limit Theorem#The sam…” |
| A normal random variable is standardized by subtracting its mean and dividing by its standard deviation, giving a standard normal variable … | procedure | linked | Sample Mean: “$$Z = \frac{\bar{X} - \mu}{\sigma/\sqrt{n}}$$” |
| Standard normal probabilities are read from the cumulative distribution table Φ(z), with the upper tail given by P(Z > z) = 1 − Φ(z). | procedure | tagged | Normal Approximation: “An upper-tail probability is $P(Z > z) = 1 - \Phi(z)$, which by symmetry equals $\Phi(-z)$.” |

</details>

<details><summary><code>p-733</code> · answerable</summary>

Tagged pages: Conditional Probability, Probability Addition Rule, Probability Multiplication Rule

| Item | Kind | Status | Where |
|---|---|---|---|
| The conditional probability of B given A is P(B \| A) = P(A ∩ B) / P(A), so a statement such as 'a given percentage of those with A also ha… | definition | tagged | Conditional Probability: “$$P(E \mid F) = \frac{P(E \cap F)}{P(F)}$$” |
| The addition rule states that the probability of A or B or both is P(A ∪ B) = P(A) + P(B) − P(A ∩ B). | formula | tagged | Probability Addition Rule: “$$P(E \cup F) = P(E) + P(F) - P(E \cap F)$$” |

</details>

<details><summary><code>p-734</code> · answerable</summary>

Tagged pages: Percentile, Exponential Distribution, Variance

| Item | Kind | Status | Where |
|---|---|---|---|
| An exponential random variable with mean θ has cumulative distribution function F(x) = 1 − e^(−x/θ) for x ≥ 0. | formula | tagged | Exponential Distribution: “So the cumulative distribution function is $F(x) = 1 - e^{-x/\theta}$, and $P(a < X < b) = e^{-a/\t…” |
| An exponential random variable with mean θ has variance θ². | formula | tagged | Exponential Distribution: “$$\text{Var}(X) = \theta^2$$” |
| The kth percentile of a continuous random variable X is the value π satisfying P(X ≤ π) = k/100. | definition | tagged | Percentile: “A **Percentile** of a [[Random Variable\\|random variable]] $X$ is a value at or below which a given…” |

</details>

<details><summary><code>p-735</code> · answerable</summary>

Tagged pages: Moments for Joint Distributions, Marginal Probability Function, Joint Probability Function, Coinsurance Percentage

| Item | Kind | Status | Where |
|---|---|---|---|
| The marginal probability function of one discrete random variable is found by summing the joint probability function over all values of the… | procedure | tagged | Marginal Probability Function: “For discrete $X$ and $Y$, the marginal probability function of $X$ adds the joint probability funct…” |
| The expected value of a discrete random variable is the sum of each possible value times its probability, E(X) = Σ x p(x). | formula | tagged | Moments for Joint Distributions: “$$E[g(X, Y)] = \sum_x \sum_y g(x, y)\,p(x, y)$$” |
| Expectation is linear under scaling by a constant, so E(cX) = cE(X). | fact | tagged | Coinsurance Percentage: “$$E[Y] = \alpha\,E[(X - d)_+]$$” |
| Under proportional reimbursement, where the insurer pays a fraction α of a loss, the policyholder's unreimbursed loss is (1 − α) times the … | procedure | tagged | Coinsurance Percentage: “A **Coinsurance Percentage** is the share of each covered loss, after any [[Deductible\\|deductible]…” |

</details>

<details><summary><code>p-736</code> · answerable</summary>

Tagged pages: Poisson Distribution, Moment, Probability Rules

| Item | Kind | Status | Where |
|---|---|---|---|
| A Poisson random variable with parameter λ has probability function P(X = k) = e^(-λ) λ^k / k! for k = 0, 1, 2, …. | formula | tagged | Poisson Distribution: “$$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}$$” |
| The mean and variance of a Poisson distribution are both equal to its parameter λ, which is nonnegative. | fact | tagged | Poisson Distribution: “The mean and the variance of a Poisson random variable are both $\lambda$:” |
| The second raw moment equals the variance plus the square of the mean: E(X²) = Var(X) + [E(X)]². | formula | tagged | Moment: “So the second moment is $E[X^2] = \text{Var}(X) + \mu^2$.” |
| The probability of an event equals one minus the probability of its complement, so P(X ≥ k) = 1 − P(X < k). | fact | tagged | Probability Rules: “For a count $N$, the event $N \ge k$ is the complement of $N \le k - 1$, so $P(N \ge k) = 1 - P(N \…” |

</details>

<details><summary><code>p-737</code> · answerable</summary>

Tagged pages: Conditional Probability Function, Poisson Distribution, Binomial Distribution, Probabilities for Linear Combinations

| Item | Kind | Status | Where |
|---|---|---|---|
| The sum of independent Poisson random variables is Poisson distributed with mean equal to the sum of their means. | fact | tagged | Poisson Distribution: “If $X_1$ and $X_2$ are independent Poisson counts with means $\lambda_1$ and $\lambda_2$, their sum…” |
| A Poisson random variable with mean λ has probability function P(N = n) = e^(-λ) λ^n / n! for n = 0, 1, 2, …. | formula | tagged | Poisson Distribution: “$$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}$$” |
| The conditional probability of A given B is P(A and B) divided by P(B). | definition | tagged | Conditional Probability Function: “$$P(X = x \mid E) = \frac{P(X = x \text{ and } E)}{P(E)}$$” |
| For independent random variables, the joint probability of their values is the product of the individual probabilities. | fact | tagged | Probabilities for Linear Combinations: “When $X$ and $Y$ are [[Independent Random Variables\\|independent]], each joint probability is a pro…” |
| A binomial random variable with parameters n and p has P(X = x) = C(n, x) p^x (1 − p)^(n − x) for x = 0, 1, …, n. | formula | tagged | Binomial Distribution: “$$P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}$$” |

</details>

Nothing here edits the vault. A gap is fixed from the syllabus reading, in general form — never by copying the question's own numbers onto the page — and the edited page is fact checked again (docs/verification.md).
