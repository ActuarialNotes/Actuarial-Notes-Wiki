# Answerability: Exam P-1 (SOA)

Run `answerability-20261228-p-soa64c` · 3 questions checked of 3 attempted · cost $0.05

Each question's official solution was broken into the knowledge it uses (by a model that saw no study page), and each item was looked for on the pages the vault gives for the question. An item counts as taught only if a quote of the teaching passage is really on the page; the check is done in code. *Answerable* is necessary, not sufficient: a page can hold the formula and still not teach it well.

| Verdict | Questions | Share |
|---|---|---|
| **Answerable** — everything taught on a tagged page, one link away, on the exam's syllabus or on a prerequisite exam's page | 3 | 100% |
| **Untagged** — everything is in the vault, but some of it on a page neither tagged nor linked | 0 | 0% |
| **Gap** — something the solution uses is taught on no page | 0 | 0% |

Requirements: 14 — tagged 13 (93%), linked 1 (7%), syllabus 0 (0%), prerequisite 0 (0%), elsewhere 0 (0%), missing 0 (0%)
Not checked: 9 off syllabus.

## By sitting

A paper whose gaps far outrun the rest may test a reading the syllabus has since dropped.

| Sitting | Questions | Answerable | Untagged | Gap |
|---|---|---|---|---|
| Undated (samples and the vault's own) | 3 | 3 | 0 | 0 (0%) |

## Gaps, by the page that should teach them

Ranked by how many questions each page's gaps cost. The page is the one named for the item's concept; "no page" means the vault has no page by that name.

No gaps found.
## Tagging and linking gaps

The vault teaches what these questions need, but on a page the question isn't tagged with and its tagged pages don't link to. Adding the page to the question's `wiki_link` (or linking it from the tagged page) puts it in reach.

None.

## Taught only in a collapsed section

The passage that teaches these items sits inside a folded callout (a worked example, a table behind a toggle). A reader who skims never opens it.

None.

## Every question

<details><summary><code>p-274</code> · answerable</summary>

Tagged pages: Conditional Probability, Probability Multiplication Rule, Probability Addition Rule, Set Operations

| Item | Kind | Status | Where |
|---|---|---|---|
| The multiplication rule states that the probability of both A and B equals P(B \| A) times P(A). | formula | tagged | Conditional Probability: “$$P(E \cap F) = P(E \mid F)\,P(F)$$” |
| The addition rule states that P(A or B) = P(A) + P(B) − P(A and B). | formula | tagged | Probability Addition Rule: “$$P(E \cup F) = P(E) + P(F) - P(E \cap F)$$” |
| The probability of the complement of an event is one minus the probability of the event. | formula | tagged | Set Operations: “The [[Axioms of Probability#The complement rule\\|complement rule]] gives the probability of "not $E…” |
| By De Morgan's law, the event that neither A nor B occurs is the complement of the union of A and B. | fact | tagged | Set Operations: “The first law makes "neither $E$ nor $F$" the complement of "$E$ or $F$", so the probability that n…” |

</details>

<details><summary><code>p-729</code> · answerable</summary>

Tagged pages: Discrete Univariate Distributions, Geometric Progression, Conditional Probability

| Item | Kind | Status | Where |
|---|---|---|---|
| The probabilities of a discrete random variable's probability function sum to 1 over all values in its support. | fact | tagged | Discrete Univariate Distributions: “It is given by the [[Probability Mass Function (PMF)\\|probability mass function]] $f(k) = P(X = k)$…” |
| An infinite geometric series with first term a and ratio r, where \|r\| < 1, sums to a/(1 − r). | formula | tagged | Geometric Progression: “When $-1 < x < 1$, the sum of all the terms is … $$\frac{P}{1 - x}$$” |
| The conditional probability of A given B is P(A \| B) = P(A and B) / P(B), for P(B) > 0. | formula | tagged | Conditional Probability: “If $P(F) > 0$, the conditional probability of $E$ given $F$ is … $$P(E \mid F) = \frac{P(E \cap F)}…” |
| The probability of an event equals one minus the probability of its complement. | fact | linked | Independent Events: “"At least one" is the complement of "neither", so its probability is $1 - 0.72 = 0.28$.” |

</details>

<details><summary><code>p-731</code> · answerable</summary>

Tagged pages: Normal Distribution, Percentile, Expected Value, Variance, Standard Deviation

| Item | Kind | Status | Where |
|---|---|---|---|
| The 100p-th percentile of a continuous random variable is the value x such that P(X ≤ x) = p. | definition | tagged | Normal Distribution: “The value $x$ with $P(X \le x) = p$, the $100p$th [[Percentile\\|percentile]], is” |
| The 100p-th percentile of a normal random variable is μ + z_p σ, where z_p is the 100p-th percentile of the standard normal distribution. | formula | tagged | Normal Distribution: “$$x = \mu + z_p\,\sigma$$” |
| A standard normal percentile z_p is found by reading the standard normal distribution table in reverse, from the cumulative probability to … | procedure | tagged | Normal Distribution: “$z_p$ is the standard normal value with $\Phi(z_p) = p$.” |
| The standard deviation of a random variable is the square root of its variance. | definition | tagged | Standard Deviation: “A **Standard Deviation** is the positive square root of the [[Variance\\|variance]] of a [[Random Va…” |
| The expected value of a linear transformation is E(aX + b) = aE(X) + b. | formula | tagged | Expected Value: “$$E[aX + bY + c] = aE[X] + bE[Y] + c$$” |
| The variance of a linear transformation is Var(aX + b) = a² Var(X), so an added constant does not change the variance. | formula | tagged | Variance: “$$\text{Var}(aX + b) = a^2\,\text{Var}(X)$$” |

</details>

Nothing here edits the vault. A gap is fixed from the syllabus reading, in general form — never by copying the question's own numbers onto the page — and the edited page is fact checked again (docs/verification.md).
