# Answerability: Exam P-1 (SOA)

Run `answerability-20261228-p-soa64b` · 5 questions checked of 5 attempted · cost $0.08

Each question's official solution was broken into the knowledge it uses (by a model that saw no study page), and each item was looked for on the pages the vault gives for the question. An item counts as taught only if a quote of the teaching passage is really on the page; the check is done in code. *Answerable* is necessary, not sufficient: a page can hold the formula and still not teach it well.

| Verdict | Questions | Share |
|---|---|---|
| **Answerable** — everything taught on a tagged page, one link away, on the exam's syllabus or on a prerequisite exam's page | 3 | 60% |
| **Untagged** — everything is in the vault, but some of it on a page neither tagged nor linked | 2 | 40% |
| **Gap** — something the solution uses is taught on no page | 0 | 0% |

Requirements: 18 — tagged 12 (67%), linked 2 (11%), syllabus 1 (6%), prerequisite 0 (0%), elsewhere 3 (17%), missing 0 (0%)
Not checked: 9 off syllabus.

## By sitting

A paper whose gaps far outrun the rest may test a reading the syllabus has since dropped.

| Sitting | Questions | Answerable | Untagged | Gap |
|---|---|---|---|---|
| Undated (samples and the vault's own) | 5 | 3 | 2 | 0 (0%) |

## Gaps, by the page that should teach them

Ranked by how many questions each page's gaps cost. The page is the one named for the item's concept; "no page" means the vault has no page by that name.

No gaps found.
## Tagging and linking gaps

The vault teaches what these questions need, but on a page the question isn't tagged with and its tagged pages don't link to. Adding the page to the question's `wiki_link` (or linking it from the tagged page) puts it in reach.

| Question | Pages that teach what it needs |
|---|---|
| `p-274` | Set Operations |
| `p-686` | Expected Loss, Underwriting Profit |

## Taught only in a collapsed section

The passage that teaches these items sits inside a folded callout (a worked example, a table behind a toggle). A reader who skims never opens it.

None.

## Every question

<details><summary><code>p-104</code> · answerable</summary>

Tagged pages: Percentile, Deductible, Exponential Distribution, Mixture Distribution, Payment Random Variable

| Item | Kind | Status | Where |
|---|---|---|---|
| With an ordinary deductible d, the insurer pays nothing if the loss X is at most d and pays X − d otherwise, that is, max(X − d, 0). | formula | tagged | Deductible: “If the loss is at most $d$, the insurer pays nothing, and above $d$ it pays the excess $X - d$.” |
| An exponential random variable with mean θ has cumulative distribution function F(x) = 1 − e^(−x/θ) for x > 0. | formula | tagged | Exponential Distribution: “So the cumulative distribution function is $F(x) = 1 - e^{-x/\theta}$, and $P(a < X < b) = e^{-a/\t…” |
| When a loss is zero with probability 1 − p and follows a continuous distribution F given that an accident occurs with probability p, its un… | formula | tagged | Payment Random Variable: “The payment has a [[Mixture Distribution\\|mixed distribution]]: a point mass $F_X(d)$ at 0 from the…” |
| The 100p-th percentile of a random variable is the smallest value x for which P(X ≤ x) is at least p, which for a continuous increasing par… | definition | tagged | Percentile: “The $100p$th percentile $x_p$ is the smallest value at which the [[Cumulative Distribution Function…” |
| Percentiles are preserved under nondecreasing transformations, so the percentile of a payment g(X) equals g applied to the same percentile … | fact | tagged | Percentile: “If $g$ is continuous and increasing, the $100p$th percentile of $g(X)$ is $g$ of the $100p$th perce…” |

</details>

<details><summary><code>p-274</code> · untagged</summary>

Tagged pages: Conditional Probability, Probability Multiplication Rule, Probability Addition Rule, Axioms of Probability

| Item | Kind | Status | Where |
|---|---|---|---|
| The multiplication rule gives the probability of an intersection as P(A ∩ B) = P(B \| A) P(A). | formula | tagged | Conditional Probability: “$$P(E \cap F) = P(E \mid F)\,P(F)$$” |
| The addition rule states that P(A ∪ B) = P(A) + P(B) − P(A ∩ B). | formula | tagged | Probability Addition Rule: “$$P(E \cup F) = P(E) + P(F) - P(E \cap F)$$” |
| The complement rule states that the probability an event does not occur is one minus the probability that it occurs. | formula | tagged | Axioms of Probability: “$$P(E^c) = 1 - P(E)$$” |
| By De Morgan's law, the event that neither A nor B occurs, Aᶜ ∩ Bᶜ, is the complement of A ∪ B. | fact | elsewhere | Set Operations: “The first law makes "neither $E$ nor $F$" the complement of "$E$ or $F$", so the probability that n…” |

</details>

<details><summary><code>p-686</code> · untagged</summary>

Tagged pages: Expected Value, Coinsurance Percentage, Insurance Policy

| Item | Kind | Status | Where |
|---|---|---|---|
| The expected value of a linear combination of random variables, plus or minus a constant, equals the same linear combination of their expec… | formula | tagged | Expected Value: “$$E[aX + bY + c] = aE[X] + bE[Y] + c$$” |
| An insurer's profit on a policy is the premium received minus the claim payments (reimbursed losses) and any expenses. | definition | elsewhere | Underwriting Profit: “$$\text{UW Profit} = \text{Earned Premium} - \text{Losses} - \text{LAE} - \text{UW Expenses}$$” |
| Expected aggregate loss from a type of event with a fixed loss amount per occurrence equals the expected number of occurrences times the lo… | formula | elsewhere | Expected Loss: “It is the expected number of claims times the expected amount each claim contributes.” |

</details>

<details><summary><code>p-690</code> · answerable</summary>

Tagged pages: Probabilities for Linear Combinations, Independent Random Variables, Combination

| Item | Kind | Status | Where |
|---|---|---|---|
| The probability that independent events all occur is the product of their individual probabilities. | fact | syllabus | Independent Events: “The rule applies to any mix of events and complements, so a sequence of independent trials has the …” |
| The probability of an event that can occur in several mutually exclusive ways is the sum of the probabilities of those ways. | fact | linked | Probability: “When the outcomes of a finite sample space $S$ are not equally likely, the probability of an event …” |
| The number of ways to choose which k of n distinct trials or individuals take a particular outcome is the binomial coefficient n!/(k!(n-k)!… | formula | tagged | Combination: “$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$$” |

</details>

<details><summary><code>p-701</code> · answerable</summary>

Tagged pages: Axioms of Probability, Mutually Exclusive Events, Geometric Progression

| Item | Kind | Status | Where |
|---|---|---|---|
| The probabilities of a sequence of mutually exclusive and exhaustive outcomes sum to 1. | fact | linked | Sample Space: “Then the probabilities of the outcomes add to 1:” |
| The probability of a union of mutually exclusive events, including a countably infinite collection, is the sum of their individual probabil… | fact | tagged | Axioms of Probability: “for any sequence of [[Mutually Exclusive Events\\|mutually exclusive]] events $E_1, E_2, \ldots$, th…” |
| An infinite geometric series with first term a and common ratio r, where \|r\| < 1, sums to a/(1 − r). | formula | tagged | Geometric Progression: “When $-1 < x < 1$, the sum of all the terms is … $$\frac{P}{1 - x}$$” |

</details>

Nothing here edits the vault. A gap is fixed from the syllabus reading, in general form — never by copying the question's own numbers onto the page — and the edited page is fact checked again (docs/verification.md).
