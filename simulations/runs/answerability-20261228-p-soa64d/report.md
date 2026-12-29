# Answerability: Exam P-1 (SOA)

Run `answerability-20261228-p-soa64d` · 2 questions checked of 2 attempted · cost $0.03

Each question's official solution was broken into the knowledge it uses (by a model that saw no study page), and each item was looked for on the pages the vault gives for the question. An item counts as taught only if a quote of the teaching passage is really on the page; the check is done in code. *Answerable* is necessary, not sufficient: a page can hold the formula and still not teach it well.

| Verdict | Questions | Share |
|---|---|---|
| **Answerable** — everything taught on a tagged page, one link away, on the exam's syllabus or on a prerequisite exam's page | 1 | 50% |
| **Untagged** — everything is in the vault, but some of it on a page neither tagged nor linked | 1 | 50% |
| **Gap** — something the solution uses is taught on no page | 0 | 0% |

Requirements: 6 — tagged 4 (67%), linked 1 (17%), syllabus 0 (0%), prerequisite 0 (0%), elsewhere 1 (17%), missing 0 (0%)
Not checked: 9 off syllabus.

## By sitting

A paper whose gaps far outrun the rest may test a reading the syllabus has since dropped.

| Sitting | Questions | Answerable | Untagged | Gap |
|---|---|---|---|---|
| Undated (samples and the vault's own) | 2 | 1 | 1 | 0 (0%) |

## Gaps, by the page that should teach them

Ranked by how many questions each page's gaps cost. The page is the one named for the item's concept; "no page" means the vault has no page by that name.

No gaps found.
## Tagging and linking gaps

The vault teaches what these questions need, but on a page the question isn't tagged with and its tagged pages don't link to. Adding the page to the question's `wiki_link` (or linking it from the tagged page) puts it in reach.

| Question | Pages that teach what it needs |
|---|---|
| `p-722` | Probability Rules |

## Taught only in a collapsed section

The passage that teaches these items sits inside a folded callout (a worked example, a table behind a toggle). A reader who skims never opens it.

None.

## Every question

<details><summary><code>p-722</code> · untagged</summary>

Tagged pages: Variance, Poisson Distribution, Expected Value

| Item | Kind | Status | Where |
|---|---|---|---|
| A Poisson random variable N with mean λ has probability mass function P(N = n) = e^(-λ) λ^n / n! for n = 0, 1, 2, …. | formula | tagged | Poisson Distribution: “$$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}$$” |
| The probability of an upper tail event such as N ≥ k is one minus the sum of the probabilities of all values below k (complement rule). | fact | elsewhere | Probability Rules: “For a count $N$, the event $N \ge k$ is the complement of $N \le k - 1$, so $P(N \ge k) = 1 - P(N \…” |
| The expected value of a function g of a discrete random variable is E[g(N)] = Σ g(n) P(N = n), which also gives raw moments such as the sec… | formula | tagged | Expected Value: “$$E[g(X)] = \sum_x g(x)\,f(x)$$” |
| The variance of a random variable can be computed as Var(Y) = E[Y²] − (E[Y])². | formula | tagged | Variance: “$$\text{Var}(X) = E[X^2] - (E[X])^2$$” |

</details>

<details><summary><code>p-723</code> · answerable</summary>

Tagged pages: The Law of Total Probability, Conditional Probability

| Item | Kind | Status | Where |
|---|---|---|---|
| The probabilities of mutually exclusive and exhaustive events sum to 1, so the probability of a remaining category is 1 minus the sum of th… | fact | linked | Mutually Exclusive Events: “Events that are mutually exclusive and together cover every outcome form a [[Set Theory#Partitions\…” |
| The law of total probability states that for a partition B_1, ..., B_n of the sample space, P(A) is the sum over i of P(A \| B_i) P(B_i). | formula | tagged | The Law of Total Probability: “If the events $F_1, F_2, \ldots, F_n$ partition the sample space, the probability of $E$ is … $$P(E…” |

</details>

Nothing here edits the vault. A gap is fixed from the syllabus reading, in general form — never by copying the question's own numbers onto the page — and the edited page is fact checked again (docs/verification.md).
